/**
 * Mulberry32 seeded PRNG.
 * Deterministic — same seed always produces same sequence.
 * Used for procedural track generation on both client and server.
 */
export function mulberry32(seed: number): () => number {
  return function (): number {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Seeded random integer in [min, max] inclusive. */
export function seededInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

/** Seeded random float in [min, max). */
export function seededFloat(rng: () => number, min: number, max: number): number {
  return rng() * (max - min) + min;
}

/** Seeded pick from an array. */
export function seededPick<T>(rng: () => number, array: readonly T[]): T {
  return array[Math.floor(rng() * array.length)];
}

/** Seeded shuffle (Fisher-Yates). Mutates array in-place and returns it. */
export function seededShuffle<T>(rng: () => number, array: T[]): T[] {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
