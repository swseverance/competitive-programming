// Seeded random numbers for tests, so a failing run can be reproduced exactly.
export const makeRandom = (seed = 1) => {
  let state = seed >>> 0;

  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  // integer in [lo, hi], both ends included
  const int = (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1));

  const array = (length: number, lo: number, hi: number) => Array.from({ length }, () => int(lo, hi));

  return { int, array };
};
