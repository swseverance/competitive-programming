import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { leftMost, rightMost } from "./search";
import { makeRandom } from "./test-utils";

describe("leftMost", () => {
  const a = [1, 3, 3, 5, 8, 8, 9];

  it("finds the first index where the condition holds", () => {
    assert.equal(leftMost(a, 0, a.length - 1, (x) => x >= 3), 1);
    assert.equal(leftMost(a, 0, a.length - 1, (x) => x >= 8), 4);
    assert.equal(leftMost(a, 0, a.length - 1, (x) => x >= 4), 3);
  });

  it("returns the left end when everything matches", () => {
    assert.equal(leftMost(a, 0, a.length - 1, (x) => x >= 0), 0);
  });

  it("returns right + 1 when nothing matches", () => {
    assert.equal(leftMost(a, 0, a.length - 1, (x) => x >= 100), a.length);
  });

  it("only looks inside [left, right]", () => {
    assert.equal(leftMost(a, 2, 4, (x) => x >= 3), 2);
    assert.equal(leftMost(a, 2, 4, (x) => x >= 9), 5);
  });

  it("returns right + 1 for an empty range", () => {
    assert.equal(leftMost(a, 0, -1, () => true), 0);
    assert.equal(leftMost([], 0, -1, () => true), 0);
  });
});

describe("rightMost", () => {
  const a = [1, 3, 3, 5, 8, 8, 9];

  it("finds the last index where the condition holds", () => {
    assert.equal(rightMost(a, 0, a.length - 1, (x) => x <= 3), 2);
    assert.equal(rightMost(a, 0, a.length - 1, (x) => x <= 8), 5);
    assert.equal(rightMost(a, 0, a.length - 1, (x) => x <= 4), 2);
  });

  it("returns the right end when everything matches", () => {
    assert.equal(rightMost(a, 0, a.length - 1, (x) => x <= 100), a.length - 1);
  });

  it("returns left - 1 when nothing matches", () => {
    assert.equal(rightMost(a, 0, a.length - 1, (x) => x <= 0), -1);
  });

  it("only looks inside [left, right]", () => {
    assert.equal(rightMost(a, 2, 4, (x) => x <= 8), 4);
    assert.equal(rightMost(a, 2, 4, (x) => x <= 1), 1);
  });

  it("returns left - 1 for an empty range", () => {
    assert.equal(rightMost(a, 0, -1, () => true), -1);
  });
});

describe("leftMost and rightMost", () => {
  it("agree with a linear scan on random sorted arrays", () => {
    const random = makeRandom(7);

    for (let round = 0; round < 500; ++round) {
      const a = random.array(random.int(0, 12), -5, 5).sort((x, y) => x - y);
      const target = random.int(-6, 6);

      let first = a.length;
      for (let i = a.length - 1; i >= 0; --i) if (a[i] >= target) first = i;
      let last = -1;
      for (let i = 0; i < a.length; ++i) if (a[i] <= target) last = i;

      assert.equal(leftMost(a, 0, a.length - 1, (x) => x >= target), first, `leftMost ${a} >= ${target}`);
      assert.equal(rightMost(a, 0, a.length - 1, (x) => x <= target), last, `rightMost ${a} <= ${target}`);
    }
  });

  it("work on things other than numbers", () => {
    const words = ["ant", "bee", "cat", "dog"];
    assert.equal(leftMost(words, 0, words.length - 1, (w) => w >= "c"), 2);
    assert.equal(rightMost(words, 0, words.length - 1, (w) => w <= "c"), 1);
  });
});
