export type Extreme = { value: number; index: number };

// The smallest or largest element on one side of every index, as { value, index }. Each is O(n).
//
//   prefixMin(a)[i]             strictly left of i     a[0..i-1]
//   prefixMinInclusive(a)[i]    at or left of i        a[0..i]
//   suffixMin(a)[i]             strictly right of i    a[i+1..n-1]
//   suffixMinInclusive(a)[i]    at or right of i       a[i..n-1]
//
// and the same four with Max.
//
// When the side is empty (prefixMin at i = 0, suffixMin at i = n - 1) the index is -1 and the
// value is Infinity for Min, -Infinity for Max.
// This is the smallest or largest of the WHOLE side, not the nearest smaller or larger one.
// With equal values, the one farthest from i wins.

const extremes = (
  a: number[],
  direction: "LTR" | "RTL",
  kind: "MIN" | "MAX",
  range: "INCLUSIVE" | "STRICT"
): Extreme[] => {
  const n = a.length;
  const result = new Array<Extreme>(n);
  const nothing = kind === "MIN" ? Infinity : -Infinity;
  let best = -1;
  const consider = (i: number) => {
    if (best === -1 || (kind === "MIN" ? a[i] < a[best] : a[i] > a[best])) best = i;
  };
  for (let step = 0; step < n; ++step) {
    const i = direction === "LTR" ? step : n - 1 - step;
    if (range === "INCLUSIVE") consider(i);
    result[i] = best === -1 ? { value: nothing, index: -1 } : { value: a[best], index: best };
    if (range === "STRICT") consider(i);
  }
  return result;
};

export const prefixMin = (a: number[]) => extremes(a, "LTR", "MIN", "STRICT");
export const prefixMinInclusive = (a: number[]) => extremes(a, "LTR", "MIN", "INCLUSIVE");
export const prefixMax = (a: number[]) => extremes(a, "LTR", "MAX", "STRICT");
export const prefixMaxInclusive = (a: number[]) => extremes(a, "LTR", "MAX", "INCLUSIVE");
export const suffixMin = (a: number[]) => extremes(a, "RTL", "MIN", "STRICT");
export const suffixMinInclusive = (a: number[]) => extremes(a, "RTL", "MIN", "INCLUSIVE");
export const suffixMax = (a: number[]) => extremes(a, "RTL", "MAX", "STRICT");
export const suffixMaxInclusive = (a: number[]) => extremes(a, "RTL", "MAX", "INCLUSIVE");
