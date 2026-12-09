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
import type { LathePartId } from "../content/lathe";
import { createChips, type Emitter } from "./chips";
import { type Look, looks } from "./looks";
import { createChuck, createLaser } from "./machine";
import { LENGTH, type Part, parts } from "./parts";
import { type Op, type OpKind, opsOf } from "./plan";
import { createProfile, createRevolved } from "./revolve";
import { createCut, cutAt, profileOf, profileSize, radiusAt } from "./shape";
import { createSurface } from "./surface";
import { buildTimeline, type Frame, type Shot, type ToolId } from "./timeline";
import { createDrill, createGroovingTool, createTurningTool } from "./tools";

const CENTER = 28;
const TOOL_ANGLE = -0.12;
const FOV = 16;
const NARROW = 861;
const VIEW = {
  wide: {
    x: 0.69,
    y: 0.36,
    closeX: 0.64,
    closeY: 0.4,
    width: 206,
    height: 128,
    yaw: 0.46,
    pitch: 0.2,
  },
  narrow: {
    x: 0.5,
    y: 0.4,
    closeX: 0.5,
    closeY: 0.4,
    width: 108,
    height: 150,
    yaw: 0.42,
    pitch: 0.22,
  },
};
type View = (typeof VIEW)["wide"];
type Lens = { zoom: number; yaw: number; pitch: number; follow: number };
const LENS: Record<Exclude<Shot, "measure">, Lens> = {
  rough: { zoom: 0.34, yaw: 0.92, pitch: 0.12, follow: 1 },
  groove: { zoom: 0.4, yaw: 0.58, pitch: 0.32, follow: 1 },
  drill: { zoom: 0.46, yaw: 1.18, pitch: 0.16, follow: 0 },
  finish: { zoom: 0.3, yaw: 0.26, pitch: 0.06, follow: 1 },
};
const OPENING: Lens = { zoom: 1.45, yaw: 0.18, pitch: -0.04, follow: 0 };
const CLOSEST = 0.3;
const REST = 0.86;
const SETTLE = { lens: 0.85, focus: 0.45 };
const ORBIT = { yaw: 0.07, pitch: 0.025, speed: 0.22 };
const PARALLAX = { yaw: 0.07, pitch: 0.045, follow: 3 };
const HOLD = 4.2;
const FADE = { out: 650, in: 1000 };
const CHIP_RATE: Record<OpKind, number> = { rough: 36, groove: 16, drill: 26, finish: 10 };
const SPIN = (Math.PI * 2 * 0.4) / 1000;
const HEAT = 900;

type Options = {
  reduced: boolean;
  delay: number;
  order: readonly LathePartId[];
  onPart: (id: LathePartId) => void;
};

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const toward = (from: number, to: number, rate: number) => from + (to - from) * rate;

export const createLathe = (canvas: HTMLCanvasElement, options: Options) => {
  const { reduced, order, onPart } = options;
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

  const segments = window.matchMedia(`(max-width: ${NARROW - 1}px)`).matches ? 96 : 160;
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

  const camera = new PerspectiveCamera(FOV, 1, 4, 4000);
  const cut = createCut();
  const profile = createProfile(profileSize);
  const aim = new Vector3();
  const focus = new Vector3();
  const lens: Lens = { ...OPENING };

  let id: LathePartId = order[0];
  let part: Part = parts[id];
  let ops: Op[] = opsOf(part);
  let look: Look = looks[id];
  let timeline = buildTimeline(ops, look.pace);
  let width = 0;
  let height = 0;
  let distance = 300;
  let t = -options.delay;
  let angle = 0;
  let clock = 0;
  let shownCut = "";
  let pointer = { x: 0, y: 0 };
  let follow = { x: 0, y: 0 };
  let active = false;
  let disposed = false;
  let switching = false;
  let fade: Animation | null = null;
  let frameId = 0;
  let last = 0;

  const viewOf = (): View => (width < NARROW ? VIEW.narrow : VIEW.wide);

  const lensOf = (shot: Shot | null): Lens => {
    if (shot === null || shot === "measure") {
      const view = viewOf();
      return { zoom: REST, yaw: view.yaw, pitch: view.pitch, follow: 0 };
    }
    return LENS[shot];
  };

  const aimAt = (frame: Frame, target: Lens) => {
    const anchor = frame.shot === "drill" ? LENGTH - CENTER : 0;
    aim.set(anchor, 0, 0);
    if (target.follow === 0 || frame.tool === null) return aim;
    const z = Math.min(LENGTH, Math.max(2, frame.at.z));
    const r = frame.tool === "drill" ? 0 : Math.min(part.stock, Math.max(0, frame.at.r)) * 0.55;
    return aim.set(z - CENTER, 0, 0).addScaledVector(radial, r);
  };

  const fit = () => {
    const view = viewOf();
    const aspect = width / height;
    const tan = Math.tan(((FOV / 2) * Math.PI) / 180);
    distance = Math.max(view.width / 2 / (tan * aspect), view.height / 2 / tan);
    camera.aspect = aspect;
  };

  const placeCamera = () => {
    const view = viewOf();
    const close = clamp((REST - lens.zoom) / (REST - CLOSEST));
    const orbit = Math.sin(clock * ORBIT.speed);
    const yaw = lens.yaw + follow.x * PARALLAX.yaw + orbit * ORBIT.yaw * (1 - close);
    const pitch = lens.pitch + follow.y * PARALLAX.pitch + orbit * ORBIT.pitch * (1 - close);
    const reach = distance * lens.zoom;
    camera.position.set(
      focus.x + Math.sin(yaw) * Math.cos(pitch) * reach,
      focus.y + Math.sin(pitch) * reach,
      focus.z + Math.cos(yaw) * Math.cos(pitch) * reach,
    );
    camera.lookAt(focus);
    const x = toward(view.x, view.closeX, close);
    const y = toward(view.y, view.closeY, close);
    camera.setViewOffset(width, height, (0.5 - x) * width, (0.5 - y) * height, width, height);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  };

  const steer = (frame: Frame, dt: number) => {
    const target = lensOf(frame.shot);
    const rate = 1 - Math.exp(-dt / SETTLE.lens);
    lens.zoom = toward(lens.zoom, target.zoom, rate);
    lens.yaw = toward(lens.yaw, target.yaw, rate);
    lens.pitch = toward(lens.pitch, target.pitch, rate);
    focus.lerp(aimAt(frame, target), 1 - Math.exp(-dt / SETTLE.focus));
  };

  const snap = (frame: Frame, shot: Shot | null) => {
    const target = lensOf(shot);
    Object.assign(lens, target);
    focus.copy(aimAt(frame, target));
  };

  const placeTools = (frame: Frame) => {
    for (const tool of Object.keys(tools) as ToolId[]) tools[tool].visible = tool === frame.tool;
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
      laser.place(0, 0, 0);
      return;
    }
    const z = LENGTH + 1 - frame.sweep * (LENGTH + 2);
    laser.place(z, radiusAt(cut, z), Math.sin(Math.PI * frame.sweep) ** 0.5);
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

  const load = (next: LathePartId) => {
    id = next;
    part = parts[next];
    ops = opsOf(part);
    look = looks[next];
    surface.setLook(look);
    chips.setLook(look);
    chuck.setGrip(part.stock);
    drill.setSize(part.bore.radius, part.bore.depth);
    timeline = buildTimeline(ops, look.pace);
    shownCut = "";
    chips.clear();
  };

  const still = () => {
    t = timeline.total + 1;
    const frame = timeline.frameAt(t);
    heat.intensity = 0;
    apply(frame);
    snap(frame, null);
    placeCamera();
    renderer.render(scene, camera);
  };

  const advance = () => {
    if (switching) return;
    switching = true;
    fade?.cancel();
    const out = canvas.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: FADE.out,
      easing: "ease-in",
      fill: "forwards",
    });
    out.finished
      .then(() => {
        if (disposed) return;
        load(order[(order.indexOf(id) + 1) % order.length]);
        t = 0;
        const frame = timeline.frameAt(t);
        apply(frame);
        snap(frame, "rough");
        onPart(id);
        fade = canvas.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: FADE.in,
          easing: "ease-out",
          fill: "forwards",
        });
        out.cancel();
        switching = false;
      })
      .catch(() => {
        switching = false;
      });
  };

  const tick = (now: number) => {
    frameId = requestAnimationFrame(tick);
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0);
    last = now;
    t += dt;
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
    steer(frame, dt);
    placeCamera();
    renderer.render(scene, camera);
    if (t > timeline.total + HOLD && order.length > 1) advance();
  };

  const resize = () => {
    const box = canvas.getBoundingClientRect();
    width = Math.round(box.width);
    height = Math.round(box.height);
    if (width === 0 || height === 0) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    fit();
    if (reduced) {
      still();
      return;
    }
    last = 0;
    if (!active) {
      const frame = timeline.frameAt(t);
      apply(frame);
      placeCamera();
      renderer.render(scene, camera);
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
    disposed = true;
    cancelAnimationFrame(frameId);
    observer.disconnect();
    window.removeEventListener("pointermove", onPointer);
    fade?.cancel();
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

  load(id);
  focus.copy(aimAt(timeline.frameAt(0), LENS.rough));
  resize();

  return { setActive, dispose };
};

export type Lathe = NonNullable<ReturnType<typeof createLathe>>;
