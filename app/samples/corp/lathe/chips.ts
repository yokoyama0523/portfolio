import {
  CatmullRomCurve3,
  Color,
  DynamicDrawUsage,
  InstancedMesh,
  MeshStandardMaterial,
  Object3D,
  TubeGeometry,
  Vector3,
} from "three";
import type { Look } from "./looks";

const LIMIT = 160;
const GRAVITY = 380;
const DRAG = 0.9;

const helix = (turns: number, radius: number, pitch: number, flare: number) => {
  const steps = Math.ceil(turns * 14);
  const points = Array.from({ length: steps + 1 }, (_, i) => {
    const k = i / steps;
    const angle = k * turns * Math.PI * 2;
    const spread = radius * (1 + flare * k);
    return new Vector3(Math.cos(angle) * spread, k * pitch * turns, Math.sin(angle) * spread);
  });
  const curve = new CatmullRomCurve3(points);
  const geometry = new TubeGeometry(curve, Math.ceil(turns * 18), 0.16, 4, false);
  geometry.center();
  return geometry;
};

const shapes = {
  curl: () => helix(1.8, 0.8, 1.3, 0.25),
  ribbon: () => helix(2.6, 1.2, 1.1, 0.15),
  needle: () => helix(0.35, 1.6, 0.4, 0),
};

type Chip = {
  position: Vector3;
  velocity: Vector3;
  spin: Vector3;
  turn: Vector3;
  age: number;
  life: number;
  size: number;
  tint: number;
};

export type Emitter = { origin: Vector3; radial: Vector3; tangent: Vector3; axial: Vector3 };

export const createChips = () => {
  const geometries = {
    curl: shapes.curl(),
    ribbon: shapes.ribbon(),
    needle: shapes.needle(),
  };
  const material = new MeshStandardMaterial({ metalness: 0.9, roughness: 0.3 });
  const mesh = new InstancedMesh(geometries.curl, material, LIMIT);
  mesh.instanceMatrix.setUsage(DynamicDrawUsage);
  mesh.frustumCulled = false;
  const dummy = new Object3D();
  const base = new Color();
  mesh.setColorAt(0, base);
  mesh.count = 0;
  const color = new Color();
  const chips: Chip[] = [];
  let debt = 0;
  let metal = true;

  const random = (spread: number) => (Math.random() * 2 - 1) * spread;

  const spawn = (emitter: Emitter, speed: number) => {
    if (chips.length >= LIMIT) chips.shift();
    const velocity = new Vector3()
      .addScaledVector(emitter.radial, 50 + Math.random() * 90)
      .addScaledVector(emitter.tangent, (20 + Math.random() * 70) * speed)
      .addScaledVector(emitter.axial, random(20) + 24)
      .add(new Vector3(random(34), random(30), random(34)));
    chips.push({
      position: emitter.origin.clone(),
      velocity,
      spin: new Vector3(random(1), random(1), random(1))
        .normalize()
        .multiplyScalar(6 + Math.random() * 14),
      turn: new Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
      age: 0,
      life: 1.1 + Math.random() * 0.8,
      size: 0.55 + Math.random() * 0.75,
      tint: metal ? 0.6 + Math.random() * 0.55 : 0.85 + Math.random() * 0.2,
    });
  };

  const update = (dt: number, emitter: Emitter | null, rate: number, speed: number) => {
    if (emitter) {
      debt += dt * rate;
      while (debt >= 1) {
        spawn(emitter, speed);
        debt -= 1;
      }
    } else {
      debt = 0;
    }
    const drag = DRAG ** (dt * 60);
    for (let i = chips.length - 1; i >= 0; i -= 1) {
      const chip = chips[i];
      chip.age += dt;
      if (chip.age >= chip.life) {
        chips.splice(i, 1);
        continue;
      }
      chip.velocity.multiplyScalar(drag);
      chip.velocity.y -= GRAVITY * dt;
      chip.position.addScaledVector(chip.velocity, dt);
      chip.turn.addScaledVector(chip.spin, dt);
    }
    chips.forEach((chip, i) => {
      const fade = Math.min(1, (chip.life - chip.age) / 0.25, chip.age / 0.06);
      dummy.position.copy(chip.position);
      dummy.rotation.set(chip.turn.x, chip.turn.y, chip.turn.z);
      dummy.scale.setScalar(chip.size * fade);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, color.copy(base).multiplyScalar(chip.tint));
    });
    mesh.count = chips.length;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  };

  const setLook = (look: Look) => {
    base.set(look.chip);
    metal = look.metalness > 0.5;
    material.metalness = metal ? 0.9 : 0;
    material.roughness = metal ? 0.3 : 0.5;
    mesh.geometry = geometries[look.chipShape];
  };

  const clear = () => {
    chips.length = 0;
    debt = 0;
    mesh.count = 0;
  };

  const dispose = () => {
    Object.values(geometries).forEach((geometry) => {
      geometry.dispose();
    });
    material.dispose();
    mesh.dispose();
  };

  return {
    mesh,
    update,
    setLook,
    clear,
    dispose,
    get alive() {
      return chips.length;
    },
  };
};
