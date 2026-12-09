import { BufferAttribute, BufferGeometry } from "three";

export type Profile = { z: Float32Array; r: Float32Array; cut: Float32Array; count: number };

export const createProfile = (count: number): Profile => ({
  z: new Float32Array(count),
  r: new Float32Array(count),
  cut: new Float32Array(count),
  count,
});

export const createRevolved = (points: number, segments: number) => {
  const ring = segments + 1;
  const rows = (points - 1) * 2;
  const size = rows * ring;
  const positions = new Float32Array(size * 3);
  const normals = new Float32Array(size * 3);
  const tangents = new Float32Array(size * 4);
  const cuts = new Float32Array(size);
  const cos = Float32Array.from({ length: ring }, (_, j) => Math.cos((j / segments) * Math.PI * 2));
  const sin = Float32Array.from({ length: ring }, (_, j) => Math.sin((j / segments) * Math.PI * 2));

  const index = new Uint32Array((points - 1) * segments * 6);
  let cursor = 0;
  for (let s = 0; s < points - 1; s += 1) {
    for (let j = 0; j < segments; j += 1) {
      const a = s * 2 * ring + j;
      const b = a + ring;
      index.set([a, b, a + 1, b, b + 1, a + 1], cursor);
      cursor += 6;
    }
  }
  for (let row = 0; row < rows; row += 1) {
    for (let j = 0; j < ring; j += 1) {
      const k = (row * ring + j) * 4;
      tangents[k] = -sin[j];
      tangents[k + 2] = cos[j];
      tangents[k + 3] = 1;
    }
  }

  const geometry = new BufferGeometry();
  geometry.setIndex(new BufferAttribute(index, 1));
  const position = new BufferAttribute(positions, 3);
  const normal = new BufferAttribute(normals, 3);
  const cut = new BufferAttribute(cuts, 1);
  geometry.setAttribute("position", position);
  geometry.setAttribute("normal", normal);
  geometry.setAttribute("tangent", new BufferAttribute(tangents, 4));
  geometry.setAttribute("cut", cut);

  const writeRow = (row: number, z: number, r: number, nr: number, nz: number, value: number) => {
    for (let j = 0; j < ring; j += 1) {
      const k = row * ring + j;
      positions[k * 3] = r * cos[j];
      positions[k * 3 + 1] = z;
      positions[k * 3 + 2] = r * sin[j];
      normals[k * 3] = nr * cos[j];
      normals[k * 3 + 1] = nz;
      normals[k * 3 + 2] = nr * sin[j];
      cuts[k] = value;
    }
  };

  const shown = createProfile(points);
  let primed = false;

  const changed = (profile: Profile, k: number) =>
    shown.z[k] !== profile.z[k] || shown.r[k] !== profile.r[k] || shown.cut[k] !== profile.cut[k];

  const update = (profile: Profile) => {
    const { z, r, cut: finish } = profile;
    let first = -1;
    let last = -1;
    for (let s = 0; s < points - 1; s += 1) {
      if (primed && !changed(profile, s) && !changed(profile, s + 1)) continue;
      const dz = z[s + 1] - z[s];
      const dr = r[s + 1] - r[s];
      const length = Math.hypot(dz, dr) || 1;
      const nr = dz / length;
      const nz = -dr / length;
      const value = Math.max(finish[s], finish[s + 1]);
      writeRow(s * 2, z[s], r[s], nr, nz, value);
      writeRow(s * 2 + 1, z[s + 1], r[s + 1], nr, nz, value);
      if (first < 0) first = s;
      last = s;
    }
    shown.z.set(z);
    shown.r.set(r);
    shown.cut.set(finish);
    primed = true;
    if (first < 0) return;
    const start = first * 2 * ring;
    const count = (last - first + 1) * 2 * ring;
    for (const [attribute, size] of [
      [position, 3],
      [normal, 3],
      [cut, 1],
    ] as const) {
      attribute.addUpdateRange(start * size, count * size);
      attribute.needsUpdate = true;
    }
  };

  return { geometry, update };
};
