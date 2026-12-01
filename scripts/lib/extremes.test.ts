import assert from "node:assert/strict";
import { describe, it } from "node:test";
import * as x from "./extremes";
import { makeRandom } from "./test-utils";

describe("extremes", () => {
  const a = [5, 3, 8, 1, 9, 2];
  const indexes = (r: { index: number }[]) => r.map((e) => e.index);
  const values = (r: { value: number }[]) => r.map((e) => e.value);

  it("covers at or left of i", () => {
    assert.deepEqual(indexes(x.prefixMinInclusive(a)), [0, 1, 1, 3, 3, 3]);
    assert.deepEqual(values(x.prefixMinInclusive(a)), [5, 3, 3, 1, 1, 1]);
    assert.deepEqual(indexes(x.prefixMaxInclusive(a)), [0, 0, 2, 2, 4, 4]);
    assert.deepEqual(values(x.prefixMaxInclusive(a)), [5, 5, 8, 8, 9, 9]);
  });

  it("covers strictly left of i", () => {
    assert.deepEqual(indexes(x.prefixMin(a)), [-1, 0, 1, 1, 3, 3]);
    assert.deepEqual(values(x.prefixMin(a)), [Infinity, 5, 3, 3, 1, 1]);
    assert.deepEqual(indexes(x.prefixMax(a)), [-1, 0, 0, 2, 2, 4]);
    assert.deepEqual(values(x.prefixMax(a)), [-Infinity, 5, 5, 8, 8, 9]);
  });

  it("covers at or right of i", () => {
    assert.deepEqual(indexes(x.suffixMinInclusive(a)), [3, 3, 3, 3, 5, 5]);
    assert.deepEqual(values(x.suffixMinInclusive(a)), [1, 1, 1, 1, 2, 2]);
    assert.deepEqual(indexes(x.suffixMaxInclusive(a)), [4, 4, 4, 4, 4, 5]);
    assert.deepEqual(values(x.suffixMaxInclusive(a)), [9, 9, 9, 9, 9, 2]);
  });

  it("covers strictly right of i", () => {
    assert.deepEqual(indexes(x.suffixMin(a)), [3, 3, 3, 5, 5, -1]);
    assert.deepEqual(values(x.suffixMin(a)), [1, 1, 1, 2, 2, Infinity]);
    assert.deepEqual(indexes(x.suffixMax(a)), [4, 4, 4, 4, 5, -1]);
    assert.deepEqual(values(x.suffixMax(a)), [9, 9, 9, 9, 2, -Infinity]);
  });

  it("picks the equal value farthest from i", () => {
    assert.deepEqual(indexes(x.prefixMinInclusive([2, 2, 2])), [0, 0, 0]);
    assert.deepEqual(indexes(x.suffixMax([2, 2, 2])), [2, 2, -1]);
  });

  it("handles empty and single-element arrays", () => {
    assert.deepEqual(x.prefixMinInclusive([]), []);
    assert.deepEqual(x.suffixMaxInclusive([7]), [{ value: 7, index: 0 }]);
    assert.deepEqual(x.prefixMin([7]), [{ value: Infinity, index: -1 }]);
  });

  it("agrees with a direct scan on random arrays", () => {
    const random = makeRandom(7);
    // Math.min() of nothing is Infinity and Math.max() of nothing is -Infinity
    const scan = (side: number[], offset: number, pick: (...xs: number[]) => number, farthest: "first" | "last") => {
      const value = pick(...side);
      if (!side.length) return { value, index: -1 };
      return { value, index: offset + (farthest === "first" ? side.indexOf(value) : side.lastIndexOf(value)) };
    };
    for (let round = 0; round < 300; ++round) {
      const b = random.array(random.int(1, 12), 1, 6);
      const cases = [
        [Math.min, x.prefixMinInclusive, x.prefixMin, x.suffixMinInclusive, x.suffixMin],
        [Math.max, x.prefixMaxInclusive, x.prefixMax, x.suffixMaxInclusive, x.suffixMax]
      ] as const;
      for (const [pick, prefixInclusive, prefix, suffixInclusive, suffix] of cases) {
        const ltr = prefixInclusive(b);
        const ltrStrict = prefix(b);
        const rtl = suffixInclusive(b);
        const rtlStrict = suffix(b);
        for (let i = 0; i < b.length; ++i) {
          assert.deepEqual(ltr[i], scan(b.slice(0, i + 1), 0, pick, "first"));
          assert.deepEqual(ltrStrict[i], scan(b.slice(0, i), 0, pick, "first"));
          assert.deepEqual(rtl[i], scan(b.slice(i), i, pick, "last"));
          assert.deepEqual(rtlStrict[i], scan(b.slice(i + 1), i + 1, pick, "last"));
        }
      }
    }
  });
});
