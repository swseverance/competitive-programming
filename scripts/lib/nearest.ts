import type { Extreme } from "./extremes";

// The NEAREST element on one side that is strictly smaller (or greater) than a[i], as
// { value, index }. Each function is O(n) and returns one entry per position.
//
//   previousSmaller(a)[i]    nearest j < i with a[j] < a[i]
//   nextSmaller(a)[i]        nearest j > i with a[j] < a[i]
//   previousGreater(a)[i]    nearest j < i with a[j] > a[i]
//   nextGreater(a)[i]        nearest j > i with a[j] > a[i]
//
// When there is none, the index is -1 for previous and n for next, as if a wall stood just
// outside the array; the value is -Infinity for Smaller and Infinity for Greater.
// So a[i] is the smallest element of the range (previousSmaller[i].index, nextSmaller[i].index),
// ends excluded.
// Equal elements do not count as smaller or greater.

const nearest = (a: number[], direction: "LTR" | "RTL", kind: "SMALLER" | "GREATER"): Extreme[] => {
  const n = a.length;
  const result = new Array<Extreme>(n);
  const none: Extreme = {
    value: kind === "SMALLER" ? -Infinity : Infinity,
    index: direction === "LTR" ? -1 : n
  };
  // Indexes already passed that could still be the answer for a later position. Once an
  // element is passed by one that beats it, it can never be the nearest again, so it is dropped.
  const candidates: number[] = [];
  for (let step = 0; step < n; ++step) {
    const i = direction === "LTR" ? step : n - 1 - step;
    while (candidates.length) {
      const top = a[candidates[candidates.length - 1]];
      if (kind === "SMALLER" ? top < a[i] : top > a[i]) break;
      candidates.pop();
    }
    const j = candidates.length ? candidates[candidates.length - 1] : -1;
    result[i] = j === -1 ? { ...none } : { value: a[j], index: j };
    candidates.push(i);
  }
  return result;
};

export const previousSmaller = (a: number[]) => nearest(a, "LTR", "SMALLER");
export const nextSmaller = (a: number[]) => nearest(a, "RTL", "SMALLER");
export const previousGreater = (a: number[]) => nearest(a, "LTR", "GREATER");
export const nextGreater = (a: number[]) => nearest(a, "RTL", "GREATER");
