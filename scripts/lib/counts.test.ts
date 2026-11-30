import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { counts } from "./counts";

describe("counts", () => {
  it("counts numbers", () => {
    const c = counts([2, 3, 2, 1000000000, 2]);
    assert.equal(c.get(2), 3);
    assert.equal(c.get(3), 1);
    assert.equal(c.get(1000000000), 1);
    assert.equal(c.size, 3);
  });

  it("leaves out values that never occur", () => {
    const c = counts([1, 1]);
    assert.equal(c.get(5), undefined);
    assert.equal(c.get(5) ?? 0, 0);
  });

  it("counts the characters of a string", () => {
    const c = counts("hello");
    assert.equal(c.get("l"), 2);
    assert.equal(c.get("h"), 1);
  });

  it("counts bigints", () => {
    assert.equal(counts([5n, 5n, 7n]).get(5n), 2);
  });

  it("returns an empty map for no items", () => {
    assert.equal(counts([]).size, 0);
  });
});
