import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { chr, ord } from "./string";

describe("ord and chr", () => {
  it("converts between characters and codes", () => {
    assert.equal(ord("a"), 97);
    assert.equal(chr(97), "a");
  });

  it("does character arithmetic", () => {
    assert.equal(chr(ord("a") + 1), "b");
    assert.equal(ord("z") - ord("a"), 25);
    assert.equal(chr(ord("A") + 25), "Z");
  });
});
