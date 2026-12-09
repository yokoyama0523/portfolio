import {
  BoxGeometry,
  type BufferGeometry,
  ConeGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  Path,
  Shape,
  Vector2,
} from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { DRILL_POINT } from "./plan";

const INSERT = { thickness: 2.4, bevel: 0.18 };
const HOLDER = { width: 14, height: 60, depth: 12 };
const BLADE = { width: 2, height: 18, depth: 3, tip: 3 };
const DRILL = { margin: 12, shank: 46, sides: 40, helix: Math.tan(Math.PI / 6), flute: 0.42 };

type Insert = { nose: number; start: number; side: number; hole: number; color: string };

const INSERTS: Record<"rough" | "finish", Insert> = {
  rough: { nose: 80, start: 10, side: 9.7, hole: 1.9, color: "#53575e" },
  finish: { nose: 35, start: 55, side: 11, hole: 1.3, color: "#d9dce0" },
};

const degrees = (value: number) => (value * Math.PI) / 180;

const holderOf = () => {
  const material = new MeshStandardMaterial({ color: "#7c838d", metalness: 1, roughness: 0.34 });
  const geometry = new BoxGeometry(HOLDER.width, HOLDER.height, HOLDER.depth);
  const mesh = new Mesh(geometry, material);
  return { mesh, geometry, material };
};

export const createTurningTool = (kind: keyof typeof INSERTS) => {
  const insert = INSERTS[kind];
  const carbide = new MeshStandardMaterial({ color: insert.color, metalness: 1, roughness: 0.22 });
  const start = degrees(insert.start);
  const along = new Vector2(Math.cos(start), Math.sin(start)).multiplyScalar(insert.side);
  const up = new Vector2(
    Math.cos(start + degrees(insert.nose)),
    Math.sin(start + degrees(insert.nose)),
  ).multiplyScalar(insert.side);
  const shape = new Shape();
  shape.moveTo(0, 0);
  shape.lineTo(along.x, along.y);
  shape.lineTo(along.x + up.x, along.y + up.y);
  shape.lineTo(up.x, up.y);
  shape.closePath();
  const center = along.clone().add(up).multiplyScalar(0.5);
  const hole = new Path();
  hole.absarc(center.x, center.y, insert.hole, 0, Math.PI * 2, true);
  shape.holes.push(hole);
  const insertGeometry = new ExtrudeGeometry(shape, {
    depth: INSERT.thickness,
    bevelEnabled: true,
    bevelThickness: INSERT.bevel,
    bevelSize: INSERT.bevel,
    bevelSegments: 1,
  });
  insertGeometry.translate(0, 0, -INSERT.thickness / 2);
  const holder = holderOf();
  holder.mesh.position.set(
    Math.max(6.5, center.x),
    HOLDER.height / 2 + 3,
    -INSERT.thickness / 2 - 5.6,
  );
  const group = new Group();
  group.add(new Mesh(insertGeometry, carbide), holder.mesh);
  group.visible = false;

  const dispose = () => {
    insertGeometry.dispose();
    carbide.dispose();
    holder.geometry.dispose();
    holder.material.dispose();
  };

  return { group, dispose };
};

export const createGroovingTool = () => {
  const steel = new MeshStandardMaterial({ color: "#a3a9b1", metalness: 1, roughness: 0.3 });
  const carbide = new MeshStandardMaterial({ color: "#45494f", metalness: 1, roughness: 0.24 });
  const bladeGeometry = new BoxGeometry(BLADE.width * 0.9, BLADE.height, BLADE.depth);
  const blade = new Mesh(bladeGeometry, steel);
  blade.position.set(0, BLADE.height / 2 + BLADE.tip, 0);
  const tipGeometry = new BoxGeometry(BLADE.width, BLADE.tip, BLADE.depth + 0.3);
  const tip = new Mesh(tipGeometry, carbide);
  tip.position.set(0, BLADE.tip / 2, 0);
  const holder = holderOf();
  holder.mesh.position.set(0, BLADE.height + HOLDER.height / 2, -BLADE.depth / 2 - 4.5);
  const group = new Group();
  group.add(blade, tip, holder.mesh);
  group.visible = false;

  const dispose = () => {
    bladeGeometry.dispose();
    tipGeometry.dispose();
    steel.dispose();
    carbide.dispose();
    holder.geometry.dispose();
    holder.material.dispose();
  };

  return { group, dispose };
};

const flutedBody = (radius: number, length: number) => {
  const shape = new Shape();
  for (let i = 0; i < DRILL.sides; i += 1) {
    const angle = (i / DRILL.sides) * Math.PI * 2;
    const notch = Math.max(0, Math.cos(angle * 2)) ** 3;
    const reach = radius * (1 - DRILL.flute * notch);
    const x = Math.cos(angle) * reach;
    const y = Math.sin(angle) * reach;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  const raw = new ExtrudeGeometry(shape, {
    depth: length,
    steps: Math.ceil(length / 0.8),
    bevelEnabled: false,
  });
  raw.deleteAttribute("normal");
  raw.deleteAttribute("uv");
  const geometry = mergeVertices(raw);
  raw.dispose();
  const position = geometry.getAttribute("position");
  const turn = DRILL.helix / radius;
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i);
    const y = position.getY(i);
    const angle = position.getZ(i) * turn;
    position.setXY(
      i,
      x * Math.cos(angle) - y * Math.sin(angle),
      x * Math.sin(angle) + y * Math.cos(angle),
    );
  }
  geometry.computeVertexNormals();
  return geometry;
};

export const createDrill = () => {
  const coating = new MeshStandardMaterial({ color: "#c9a24a", metalness: 1, roughness: 0.28 });
  const shankMaterial = new MeshStandardMaterial({
    color: "#b9bec5",
    metalness: 1,
    roughness: 0.32,
  });
  const group = new Group();
  group.visible = false;
  let geometries: BufferGeometry[] = [];

  const setSize = (radius: number, depth: number) => {
    group.clear();
    geometries.forEach((geometry) => {
      geometry.dispose();
    });
    const point = DRILL_POINT * radius;
    const bodyLength = depth + DRILL.margin;
    const cone = new ConeGeometry(radius, point, DRILL.sides, 1);
    cone.rotateZ(Math.PI / 2);
    cone.translate(point / 2, 0, 0);
    const body = flutedBody(radius, bodyLength);
    body.rotateY(Math.PI / 2);
    body.translate(point, 0, 0);
    const shank = new CylinderGeometry(radius, radius, DRILL.shank, DRILL.sides);
    shank.rotateZ(Math.PI / 2);
    shank.translate(point + bodyLength + DRILL.shank / 2, 0, 0);
    geometries = [cone, body, shank];
    group.add(new Mesh(cone, coating), new Mesh(body, coating), new Mesh(shank, shankMaterial));
  };

  const dispose = () => {
    geometries.forEach((geometry) => {
      geometry.dispose();
    });
    coating.dispose();
    shankMaterial.dispose();
  };

  return { group, setSize, dispose };
};
