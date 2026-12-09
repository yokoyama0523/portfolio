import {
  AdditiveBlending,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Path,
  PlaneGeometry,
  ShaderMaterial,
  Shape,
  TorusGeometry,
  Vector2,
} from "three";
import { PART } from "./part";

const JAW = { inner: PART.stock, outer: PART.stock + 12, from: -9, to: -1, width: 9 };
const INSERT = { side: 9.7, nose: (80 * Math.PI) / 180, thickness: 2.4 };
const SKY = new Color("#8fb2ff");

const profile = (points: ReadonlyArray<readonly [number, number]>) =>
  points.map(([r, z]) => new Vector2(r, z));

const axial = <T extends Mesh>(mesh: T) => {
  mesh.rotation.z = -Math.PI / 2;
  return mesh;
};

export const createChuck = () => {
  const body = new MeshStandardMaterial({ color: "#3b3f45", metalness: 1, roughness: 0.38 });
  const steel = new MeshStandardMaterial({ color: "#9aa0a8", metalness: 1, roughness: 0.26 });
  const group = new Group();
  const shell = axial(
    new Mesh(
      new LatheGeometry(
        profile([
          [0, -52],
          [22, -52],
          [22, -36],
          [32, -36],
          [34, -34],
          [34, -12],
          [33, -10],
          [31, -9],
          [17, -9],
          [16.5, -9.5],
          [16.5, -20],
          [0, -20],
        ]),
        96,
      ),
      body,
    ),
  );
  group.add(shell);
  const jaws = new Group();
  const base = new BoxGeometry(JAW.to - JAW.from - 2, JAW.outer - JAW.inner, JAW.width);
  const tip = new BoxGeometry(JAW.to - JAW.from, 4.5, JAW.width);
  for (let k = 0; k < 3; k += 1) {
    const jaw = new Group();
    const block = new Mesh(base, steel);
    block.position.set((JAW.from + JAW.to - 2) / 2, (JAW.inner + JAW.outer) / 2 + 0.6, 0);
    const grip = new Mesh(tip, steel);
    grip.position.set((JAW.from + JAW.to) / 2, JAW.inner + 2.25, 0);
    jaw.add(block, grip);
    jaw.rotation.x = (k * Math.PI * 2) / 3;
    jaws.add(jaw);
  }
  group.add(jaws);
  const boltGeometry = new CylinderGeometry(2.2, 2.2, 1.6, 20);
  for (let k = 0; k < 3; k += 1) {
    const bolt = new Mesh(boltGeometry, steel);
    const turn = ((k + 0.5) * Math.PI * 2) / 3;
    bolt.rotation.z = -Math.PI / 2;
    bolt.position.set(-8.6, Math.cos(turn) * 25, Math.sin(turn) * 25);
    group.add(bolt);
  }

  const dispose = () => {
    shell.geometry.dispose();
    boltGeometry.dispose();
    base.dispose();
    tip.dispose();
    body.dispose();
    steel.dispose();
  };

  return { group, dispose };
};

export const createTool = () => {
  const carbide = new MeshStandardMaterial({ color: "#6d7178", metalness: 1, roughness: 0.22 });
  const holderMaterial = new MeshStandardMaterial({
    color: "#7c838d",
    metalness: 1,
    roughness: 0.34,
  });
  const shape = new Shape();
  const side = INSERT.side;
  const along = new Vector2(Math.cos(Math.PI / 18), Math.sin(Math.PI / 18)).multiplyScalar(side);
  const up = new Vector2(
    Math.cos(Math.PI / 18 + INSERT.nose),
    Math.sin(Math.PI / 18 + INSERT.nose),
  ).multiplyScalar(side);
  shape.moveTo(0, 0);
  shape.lineTo(along.x, along.y);
  shape.lineTo(along.x + up.x, along.y + up.y);
  shape.lineTo(up.x, up.y);
  shape.closePath();
  const center = along.clone().add(up).multiplyScalar(0.5);
  const hole = new Path();
  hole.absarc(center.x, center.y, 1.9, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const insertGeometry = new ExtrudeGeometry(shape, {
    depth: INSERT.thickness,
    bevelEnabled: true,
    bevelThickness: 0.18,
    bevelSize: 0.18,
    bevelSegments: 1,
  });
  insertGeometry.translate(0, 0, -INSERT.thickness / 2);
  const insert = new Mesh(insertGeometry, carbide);
  const holderGeometry = new BoxGeometry(14, 60, 12);
  const holder = new Mesh(holderGeometry, holderMaterial);
  holder.position.set(6.5, 33, -INSERT.thickness / 2 - 5.6);
  const group = new Group();
  group.add(insert, holder);

  const dispose = () => {
    insertGeometry.dispose();
    holderGeometry.dispose();
    carbide.dispose();
    holderMaterial.dispose();
  };

  return { group, dispose };
};

export const createLaser = () => {
  const sheetMaterial = new ShaderMaterial({
    uniforms: { tint: { value: SKY.clone() }, strength: { value: 0 } },
    vertexShader:
      "varying vec2 vUv;\nvoid main() {\n  vUv = uv;\n  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\n}",
    fragmentShader:
      "uniform vec3 tint;\nuniform float strength;\nvarying vec2 vUv;\nvoid main() {\n  float d = length((vUv - 0.5) * 2.0);\n  float a = pow(1.0 - smoothstep(0.0, 1.0, d), 2.0) * strength;\n  gl_FragColor = vec4(tint, a);\n}",
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    side: DoubleSide,
    toneMapped: false,
  });
  const sheetGeometry = new PlaneGeometry(72, 72);
  const sheet = new Mesh(sheetGeometry, sheetMaterial);
  sheet.rotation.y = Math.PI / 2;
  const ringMaterial = new MeshBasicMaterial({
    color: SKY.clone().multiplyScalar(2.4),
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const ringGeometry = new TorusGeometry(1, 0.028, 6, 160);
  const ring = new Mesh(ringGeometry, ringMaterial);
  ring.rotation.y = Math.PI / 2;
  const group = new Group();
  group.add(sheet, ring);
  group.visible = false;

  const place = (x: number, radius: number, strength: number) => {
    group.visible = strength > 0.001;
    group.position.x = x;
    ring.scale.setScalar(radius + 0.04);
    sheetMaterial.uniforms.strength.value = 0.42 * strength;
    ringMaterial.opacity = strength;
  };

  const dispose = () => {
    sheetGeometry.dispose();
    ringGeometry.dispose();
    sheetMaterial.dispose();
    ringMaterial.dispose();
  };

  return { group, place, dispose };
};
