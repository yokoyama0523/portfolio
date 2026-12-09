import {
  DirectionalLight,
  Group,
  Mesh,
  NeutralToneMapping,
  PerspectiveCamera,
  PMREMGenerator,
  PointLight,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { LathePartId, LatheStepId } from "../content/lathe";
import { createChips, type Emitter } from "./chips";
import { createDrawing, type Screen } from "./drawing";
import { type Look, looks } from "./looks";
import { createChuck, createLaser } from "./machine";
import { LENGTH, type Part, parts } from "./parts";
import { type Op, type OpKind, opsOf } from "./plan";
import { createProfile, createRevolved } from "./revolve";
import { createCut, cutAt, profileOf, profileSize, radiusAt } from "./shape";
import { createSurface } from "./surface";
import { buildTimeline, type Frame, type ToolId } from "./timeline";
import { createDrill, createGroovingTool, createTurningTool } from "./tools";

const CENTER = 28;
const TOOL_ANGLE = -0.12;
const FOV = 16;
const NARROW = 861;
const VIEW = {
  wide: { x: 0.69, y: 0.36, width: 206, height: 128, yaw: 0.46, pitch: 0.2 },
  narrow: { x: 0.53, y: 0.47, width: 108, height: 150, yaw: 0.42, pitch: 0.22 },
};
const INTRO = { length: 2.4, yaw: 0.5, pitch: -0.14, distance: 0.32 };
const PARALLAX = { yaw: 0.07, pitch: 0.045, follow: 3 };
const CHIP_RATE: Record<OpKind, number> = { rough: 36, groove: 16, drill: 26, finish: 10 };
const SPIN = (Math.PI * 2 * 0.4) / 1000;
const HEAT = 900;

export type LatheReport = (step: number, progress: number) => void;

type Options = {
  reduced: boolean;
  part: LathePartId;
  steps: readonly LatheStepId[];
  report: LatheReport;
};

const ease = (x: number) => 1 - (1 - x) ** 3;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

export const createLathe = (
  canvas: HTMLCanvasElement,
  overlay: HTMLCanvasElement,
  options: Options,
) => {
  const { reduced, steps, report } = options;
  const drawing = createDrawing(overlay);
  if (!drawing) return null;
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NeutralToneMapping;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04).texture;
  room.dispose();
  pmrem.dispose();
  scene.environment = environment;

  const key = new DirectionalLight("#ffffff", 1.6);
  key.position.set(-80, 140, 160);
  const rim = new DirectionalLight("#8fb2ff", 2.6);
  rim.position.set(60, 70, -180);
  scene.add(key, rim);

  const rig = new Group();
  rig.position.x = -CENTER;
  scene.add(rig);
  const spindle = new Group();
  rig.add(spindle);

  const segments = window.matchMedia(`(max-width: ${NARROW - 1}px)`).matches ? 72 : 128;
  const revolved = createRevolved(profileSize, segments);
  const surface = createSurface();
  const work = new Mesh(revolved.geometry, surface.material);
  work.rotation.z = -Math.PI / 2;
  work.frustumCulled = false;
  spindle.add(work);
  const chuck = createChuck();
  spindle.add(chuck.group);

  const turning = createTurningTool("rough");
  const finishing = createTurningTool("finish");
  const grooving = createGroovingTool();
  const drill = createDrill();
  const tools: Record<ToolId, Group> = {
    turn: turning.group,
    finish: finishing.group,
    groove: grooving.group,
    drill: drill.group,
  };
  for (const id of ["turn", "finish", "groove"] as const) tools[id].rotation.x = -TOOL_ANGLE;
  rig.add(turning.group, finishing.group, grooving.group, drill.group);

  const laser = createLaser();
  rig.add(laser.group);
  const chips = createChips();
  rig.add(chips.mesh);
  const heat = new PointLight("#ffb46b", 0, 80, 2);
  rig.add(heat);

  const radial = new Vector3(0, Math.cos(TOOL_ANGLE), -Math.sin(TOOL_ANGLE));
  const tangent = new Vector3(0, Math.sin(TOOL_ANGLE), Math.cos(TOOL_ANGLE));
  const outward = new Vector3(1, 0, 0);
  const side = new Vector3(0, 0, 1);
  const emitter: Emitter = { origin: new Vector3(), radial, tangent, axial: outward };

  const camera = new PerspectiveCamera(FOV, 1, 10, 4000);
  const cut = createCut();
  const profile = createProfile(profileSize);
  const point = new Vector3();
  const view = new Vector3();
  const across = new Vector3();
  const axis = new Vector3(1, 0, 0);

  let part: Part = parts[options.part];
  let ops: Op[] = opsOf(part);
  let look: Look = looks[options.part];
  let timeline = buildTimeline(ops, look.pace);
  let width = 0;
  let height = 0;
  let distance = 300;
  let t = 0;
  let intro = 0;
  let angle = 0;
  let clock = 0;
  let shownCut = "";
  let pointer = { x: 0, y: 0 };
  let follow = { x: 0, y: 0 };
  let active = false;
  let frameId = 0;
  let last = 0;
  let laserState: { z: number; diameter: number; strength: number } | null = null;

  const narrow = () => width < NARROW;
  const viewOf = () => (narrow() ? VIEW.narrow : VIEW.wide);

  const project = (z: number, lift: number): Screen => {
    point.set(z - CENTER, 0, 0);
    view.copy(point).sub(camera.position).normalize();
    across.crossVectors(axis, view).normalize();
    point.addScaledVector(across, lift).project(camera);
    return { x: (point.x * 0.5 + 0.5) * width, y: (-point.y * 0.5 + 0.5) * height };
  };

  const frameCamera = () => {
    const target = viewOf();
    const k = reduced ? 1 : ease(clamp(intro / INTRO.length));
    const yaw = target.yaw + INTRO.yaw * (1 - k) + follow.x * PARALLAX.yaw;
    const pitch = target.pitch + INTRO.pitch * (1 - k) + follow.y * PARALLAX.pitch;
    const reach = distance * (1 + INTRO.distance * (1 - k));
    camera.position.set(
      Math.sin(yaw) * Math.cos(pitch) * reach,
      Math.sin(pitch) * reach,
      Math.cos(yaw) * Math.cos(pitch) * reach,
    );
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
  };

  const fit = () => {
    const target = viewOf();
    const aspect = width / height;
    const tan = Math.tan(((FOV / 2) * Math.PI) / 180);
    distance = Math.max(target.width / 2 / (tan * aspect), target.height / 2 / tan);
    camera.aspect = aspect;
    camera.setViewOffset(
      width,
      height,
      (0.5 - target.x) * width,
      (0.5 - target.y) * height,
      width,
      height,
    );
    camera.updateProjectionMatrix();
  };

  const placeTools = (frame: Frame) => {
    for (const id of Object.keys(tools) as ToolId[]) tools[id].visible = id === frame.tool;
    if (!frame.tool) return;
    const group = tools[frame.tool];
    group.position.set(frame.at.z, 0, 0);
    if (frame.tool !== "drill") group.position.addScaledVector(radial, frame.at.r);
  };

  const apply = (frame: Frame) => {
    const shape = frame.progress.join(",");
    if (shape !== shownCut) {
      cutAt(part, ops, frame.progress, cut);
      profileOf(part, ops, cut, frame.progress, profile);
      revolved.update(profile);
      shownCut = shape;
    }
    placeTools(frame);
    if (frame.sweep === null || frame.sweep >= 1) {
      laserState = null;
      laser.place(0, 0, 0);
    } else {
      const z = LENGTH + 1 - frame.sweep * (LENGTH + 2);
      const radius = radiusAt(cut, z);
      const strength = Math.sin(Math.PI * frame.sweep) ** 0.5;
      laser.place(z, radius, strength);
      laserState = { z, diameter: radius * 2, strength };
    }
  };

  const stepIndex = (frame: Frame) =>
    frame.step === null ? steps.length : steps.indexOf(frame.step);

  const draw = (frame: Frame) => {
    renderer.render(scene, camera);
    drawing.draw({ frame, laser: laserState, clock, project });
    report(stepIndex(frame), frame.stepProgress);
  };

  const emit = (frame: Frame) => {
    if (!frame.contact) return null;
    if (frame.contact === "drill") {
      emitter.origin.set(LENGTH + 0.6, 0, 0);
      emitter.radial = outward;
      emitter.tangent = radial;
      emitter.axial = side;
      return emitter;
    }
    emitter.origin.copy(tools[frame.tool ?? "turn"].position);
    emitter.radial = radial;
    emitter.tangent = tangent;
    emitter.axial = outward;
    return emitter;
  };

  const still = () => {
    t = timeline.total + 1;
    const frame = timeline.frameAt(t);
    chips.clear();
    heat.intensity = 0;
    apply(frame);
    frameCamera();
    draw(frame);
  };

  const tick = (now: number) => {
    frameId = requestAnimationFrame(tick);
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    const settled =
      t > timeline.total + 1 &&
      chips.alive === 0 &&
      intro >= INTRO.length &&
      Math.abs(pointer.x - follow.x) + Math.abs(pointer.y - follow.y) < 0.002;
    if (settled) return;
    t += dt;
    intro += dt;
    clock += dt;
    const blend = 1 - Math.exp(-dt * PARALLAX.follow);
    follow = {
      x: follow.x + (pointer.x - follow.x) * blend,
      y: follow.y + (pointer.y - follow.y) * blend,
    };
    const frame = timeline.frameAt(t);
    angle += frame.spindle * look.spindle * SPIN * dt;
    spindle.rotation.x = angle;
    apply(frame);
    const source = emit(frame);
    const rate = frame.contact ? CHIP_RATE[frame.contact] * look.pace : 0;
    chips.update(dt, source, rate, frame.spindle);
    if (source) {
      heat.position.copy(source.origin).addScaledVector(radial, 2.5).addScaledVector(tangent, 3);
    }
    heat.intensity = source ? HEAT * (0.85 + 0.15 * Math.sin(clock * 47)) : heat.intensity * 0.85;
    frameCamera();
    draw(frame);
  };

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    width = Math.round(box.width);
    height = Math.round(box.height);
    if (width === 0 || height === 0) return;
    const ratio = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    drawing.resize(width, height, ratio);
    fit();
    if (reduced) still();
    else last = 0;
    if (!reduced && !active) {
      const frame = timeline.frameAt(t);
      apply(frame);
      frameCamera();
      draw(frame);
    }
  };

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  const fine = window.matchMedia("(pointer: fine)").matches;
  const onPointer = (event: PointerEvent) => {
    pointer = {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: (event.clientY / window.innerHeight) * 2 - 1,
    };
  };
  if (fine && !reduced) window.addEventListener("pointermove", onPointer, { passive: true });

  const restart = () => {
    shownCut = "";
    if (reduced) {
      still();
      return;
    }
    t = 0;
    chips.clear();
  };

  const setPart = (id: LathePartId) => {
    part = parts[id];
    ops = opsOf(part);
    look = looks[id];
    surface.setLook(look);
    chips.setLook(look);
    chuck.setGrip(part.stock);
    drill.setSize(part.bore.radius, part.bore.depth);
    drawing.setPart(part);
    timeline = buildTimeline(ops, look.pace);
    restart();
  };

  const setActive = (next: boolean) => {
    if (reduced || next === active) return;
    active = next;
    if (active) {
      last = 0;
      frameId = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frameId);
    }
  };

  const dispose = () => {
    cancelAnimationFrame(frameId);
    observer.disconnect();
    window.removeEventListener("pointermove", onPointer);
    revolved.geometry.dispose();
    surface.material.dispose();
    chuck.dispose();
    turning.dispose();
    finishing.dispose();
    grooving.dispose();
    drill.dispose();
    laser.dispose();
    chips.dispose();
    environment.dispose();
    renderer.dispose();
  };

  setPart(options.part);
  resize();

  return { setPart, replay: restart, setActive, dispose };
};

export type Lathe = NonNullable<ReturnType<typeof createLathe>>;
