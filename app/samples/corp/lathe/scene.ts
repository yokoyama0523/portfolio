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
import type { LatheMaterialId, LatheText } from "../content/lathe";
import { createChips, type Emitter } from "./chips";
import { createHud, type Point } from "./hud";
import { type Look, looks } from "./looks";
import { createChuck, createLaser, createTool } from "./machine";
import { createCut, cutAt, PART, profileOf, profileSize, radiusAt } from "./part";
import { createProfile, createRevolved } from "./revolve";
import { createSurface } from "./surface";
import { buildTimeline, type Frame } from "./timeline";

const CENTER = 28;
const TOOL_ANGLE = -0.12;
const FOV = 16;
const NARROW = 861;
const VIEW = {
  wide: { x: 0.7, y: 0.37, width: 212, height: 128, yaw: 0.46, pitch: 0.2 },
  narrow: { x: 0.54, y: 0.38, width: 112, height: 150, yaw: 0.42, pitch: 0.22 },
};
const INTRO = { length: 2.8, yaw: 0.5, pitch: -0.14, distance: 0.32 };
const PARALLAX = { yaw: 0.07, pitch: 0.045, follow: 3 };
const CHIP_RATE = 34;
const SPIN = (Math.PI * 2 * 0.4) / 1000;

type Options = { reduced: boolean; text: LatheText; material: LatheMaterialId };

const ease = (x: number) => 1 - (1 - x) ** 3;
const clamp = (x: number) => Math.min(1, Math.max(0, x));

export const createLathe = (
  canvas: HTMLCanvasElement,
  overlay: HTMLCanvasElement,
  options: Options,
) => {
  const { reduced, text } = options;
  const hud = createHud(overlay, text);
  if (!hud) return null;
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
  const part = new Mesh(revolved.geometry, surface.material);
  part.rotation.z = -Math.PI / 2;
  part.frustumCulled = false;
  spindle.add(part);
  const chuck = createChuck();
  spindle.add(chuck.group);
  const tool = createTool();
  tool.group.rotation.x = -TOOL_ANGLE;
  rig.add(tool.group);
  const laser = createLaser();
  rig.add(laser.group);
  const chips = createChips();
  rig.add(chips.mesh);
  const heat = new PointLight("#ffb46b", 0, 80, 2);
  rig.add(heat);

  const radial = new Vector3(0, Math.cos(TOOL_ANGLE), -Math.sin(TOOL_ANGLE));
  const tangent = new Vector3(0, Math.sin(TOOL_ANGLE), Math.cos(TOOL_ANGLE));
  const emitter: Emitter = {
    origin: new Vector3(),
    radial,
    tangent,
    axial: new Vector3(1, 0, 0),
  };

  const camera = new PerspectiveCamera(FOV, 1, 10, 4000);
  const cut = createCut();
  const profile = createProfile(profileSize);
  const point = new Vector3();
  const view = new Vector3();
  const across = new Vector3();
  const axis = new Vector3(1, 0, 0);

  let look: Look = looks[options.material];
  let materialLabel = "";
  let timeline = buildTimeline(look.pace);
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

  const project = (z: number, lift: number): Point => {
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

  const apply = (frame: Frame) => {
    const shape = frame.reached.join(",");
    if (shape !== shownCut) {
      cutAt(frame.reached, cut);
      profileOf(cut, frame.reached, profile);
      revolved.update(profile);
      shownCut = shape;
    }
    tool.group.position.set(frame.tool.z, 0, 0).addScaledVector(radial, frame.tool.r);
    if (frame.measure === null) {
      laserState = null;
      laser.place(0, 0, 0);
    } else {
      const z = PART.length + 1 - frame.measure * (PART.length + 2);
      const radius = radiusAt(cut, z);
      const strength = Math.sin(Math.PI * frame.measure) ** 0.5;
      laser.place(z, radius, strength);
      laserState = { z, diameter: radius * 2, strength };
    }
  };

  const draw = (frame: Frame) => {
    renderer.render(scene, camera);
    hud.draw({
      frame,
      look,
      material: materialLabel,
      laser: laserState,
      verdict: clamp((t - timeline.total) / 0.6),
      clock,
      project,
    });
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
    emitter.origin.copy(tool.group.position);
    chips.update(dt, frame.cutting ? emitter : null, CHIP_RATE * look.pace, frame.spindle);
    heat.position
      .copy(tool.group.position)
      .addScaledVector(radial, 2.5)
      .addScaledVector(tangent, 3);
    heat.intensity = frame.cutting
      ? 900 * (0.85 + 0.15 * Math.sin(clock * 47))
      : heat.intensity * 0.85;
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
    hud.resize(width, height, ratio);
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

  const setMaterial = (id: LatheMaterialId) => {
    look = looks[id];
    materialLabel = text.materials.find((material) => material.id === id)?.label ?? "";
    surface.setLook(look);
    chips.setLook(look);
    timeline = buildTimeline(look.pace);
    shownCut = "";
    if (reduced) {
      still();
      return;
    }
    t = 0;
    chips.clear();
  };

  const replay = () => {
    shownCut = "";
    if (reduced) {
      still();
      return;
    }
    t = 0;
    chips.clear();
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
    tool.dispose();
    laser.dispose();
    chips.dispose();
    environment.dispose();
    renderer.dispose();
  };

  setMaterial(options.material);
  resize();

  return { setMaterial, replay, setActive, dispose };
};

export type Lathe = NonNullable<ReturnType<typeof createLathe>>;
