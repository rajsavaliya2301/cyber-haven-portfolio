// Seeded network layout shared by the 3D scene and the static fallback, so both look the same on every load.
export type Graph = { pos: Float32Array; threat: boolean[]; edges: [number, number][] };

const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

export function buildGraph(count = 120, seed = 2301, neighbours = 3): Graph {
  const rand = mulberry32(seed);
  const spread = [11, 6.5, 4];
  const pos = Float32Array.from({ length: count * 3 }, (_, i) => (rand() * 2 - 1) * spread[i % 3]);
  const dist = (a: number, b: number) =>
    (pos[a * 3] - pos[b * 3]) ** 2 + (pos[a * 3 + 1] - pos[b * 3 + 1]) ** 2 + (pos[a * 3 + 2] - pos[b * 3 + 2]) ** 2;

  const seen = new Set<number>();
  const edges: [number, number][] = [];
  const ids = [...Array(count).keys()];
  for (const i of ids) {
    const nearest = ids.filter((j) => j !== i).sort((a, b) => dist(i, a) - dist(i, b)).slice(0, neighbours);
    for (const j of nearest) {
      const [a, b] = i < j ? [i, j] : [j, i];
      if (seen.has(a * count + b)) continue;
      seen.add(a * count + b);
      edges.push([a, b]);
    }
  }
  // positions are random, so flagging the first ~8% picks a scattered set
  const threat = ids.map((i) => i < Math.round(count * 0.08));
  return { pos, threat, edges };
}
