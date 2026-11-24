import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { defaultCompare, nonDecreasing, nonIncreasing } from "./compare";

describe("defaultCompare", () => {
  it("returns -1, 0 or 1", () => {
    assert.equal(defaultCompare(1, 2), -1);
    assert.equal(defaultCompare(2, 2), 0);
    assert.equal(defaultCompare(3, 2), 1);
  });

  it("orders strings and bigints", () => {
    assert.equal(defaultCompare("a", "b"), -1);
    assert.equal(defaultCompare(10n, 9n), 1);
  });
});

describe("nonDecreasing", () => {
  it("sorts numbers numerically, unlike the default sort", () => {
    assert.deepEqual([10, 9, 1, 100, -5].sort(nonDecreasing), [-5, 1, 9, 10, 100]);
  });

  it("sorts bigints and strings", () => {
    assert.deepEqual([3n, 1n, 2n].sort(nonDecreasing), [1n, 2n, 3n]);
    assert.deepEqual(["pear", "apple", "fig"].sort(nonDecreasing), ["apple", "fig", "pear"]);
  });

  it("compares arrays element by element", () => {
    const pairs = [
      [2, 1],
      [1, 5],
      [1, 2],
      [2, 0]
    ];
    assert.deepEqual(pairs.sort(nonDecreasing), [
      [1, 2],
      [1, 5],
      [2, 0],
      [2, 1]
    ]);
  });

  it("treats equal arrays as equal", () => {
    assert.equal(nonDecreasing([1, 2, 3], [1, 2, 3]), 0);
  });

  it("handles nested arrays", () => {
    assert.equal(nonDecreasing([1, [2, 3]], [1, [2, 4]]), -1);
    assert.equal(nonDecreasing([1, [2, 5]], [1, [2, 4]]), 1);
  });
});

describe("nonIncreasing", () => {
  it("sorts numbers from largest to smallest", () => {
    assert.deepEqual([10, 9, 1, 100, -5].sort(nonIncreasing), [100, 10, 9, 1, -5]);
  });

  it("compares arrays element by element, largest first", () => {
    const pairs = [
      [2, 1],
      [1, 5],
      [1, 2],
      [2, 0]
    ];
    assert.deepEqual(pairs.sort(nonIncreasing), [
      [2, 1],
      [2, 0],
      [1, 5],
      [1, 2]
    ]);
  });

  it("is the mirror image of nonDecreasing", () => {
    assert.equal(nonIncreasing(1, 2), 1);
    assert.equal(nonIncreasing(2, 1), -1);
    assert.equal(nonIncreasing(2, 2), 0);
  });
});
