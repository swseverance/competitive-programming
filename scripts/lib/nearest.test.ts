import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nextGreater, nextSmaller, previousGreater, previousSmaller } from "./nearest";
import { makeRandom } from "./test-utils";

describe("nearest", () => {
  const a = [2, 1, 4, 3, 9];
  const indexes = (r: { index: number }[]) => r.map((e) => e.index);
  const values = (r: { value: number }[]) => r.map((e) => e.value);

  it("finds the nearest smaller element on each side", () => {
    assert.deepEqual(indexes(previousSmaller(a)), [-1, -1, 1, 1, 3]);
    assert.deepEqual(indexes(nextSmaller(a)), [1, 5, 3, 5, 5]);
  });

  it("gives the values, with an infinity where there is none", () => {
    assert.deepEqual(values(previousSmaller(a)), [-Infinity, -Infinity, 1, 1, 3]);
    assert.deepEqual(values(nextSmaller(a)), [1, -Infinity, 3, -Infinity, -Infinity]);
    assert.deepEqual(values(previousGreater(a)), [Infinity, 2, Infinity, 4, Infinity]);
    assert.deepEqual(values(nextGreater(a)), [4, 4, 9, 9, Infinity]);
  });

  it("finds the nearest greater element on each side", () => {
    assert.deepEqual(indexes(previousGreater(a)), [-1, 0, -1, 2, -1]);
    assert.deepEqual(indexes(nextGreater(a)), [2, 2, 4, 4, 5]);
  });

  it("does not count equal elements", () => {
    assert.deepEqual(indexes(previousSmaller([3, 3, 3])), [-1, -1, -1]);
    assert.deepEqual(indexes(nextGreater([3, 3, 3])), [3, 3, 3]);
    assert.deepEqual(indexes(previousSmaller([1, 3, 3])), [-1, 0, 0]);
  });

  it("handles empty and single-element arrays", () => {
    assert.deepEqual(previousSmaller([]), []);
    assert.deepEqual(nextSmaller([7]), [{ value: -Infinity, index: 1 }]);
  });

  it("agrees with a direct scan on random arrays", () => {
    const random = makeRandom(11);
    for (let round = 0; round < 500; ++round) {
      const b = random.array(random.int(1, 14), 1, 6);
      const n = b.length;
      const ps = previousSmaller(b);
      const ns = nextSmaller(b);
      const pg = previousGreater(b);
      const ng = nextGreater(b);
      for (let i = 0; i < n; ++i) {
        let j = i - 1;
        while (j >= 0 && !(b[j] < b[i])) --j;
        assert.deepEqual(ps[i], { value: j < 0 || j >= n ? -Infinity : b[j], index: j });
        j = i + 1;
        while (j < n && !(b[j] < b[i])) ++j;
        assert.deepEqual(ns[i], { value: j < 0 || j >= n ? -Infinity : b[j], index: j });
        j = i - 1;
        while (j >= 0 && !(b[j] > b[i])) --j;
        assert.deepEqual(pg[i], { value: j < 0 || j >= n ? Infinity : b[j], index: j });
        j = i + 1;
        while (j < n && !(b[j] > b[i])) ++j;
        assert.deepEqual(ng[i], { value: j < 0 || j >= n ? Infinity : b[j], index: j });
      }
    }
  });
});
