import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { join } from "node:path";
import { describe, it } from "node:test";

// io reads the process's real stdin, so each test runs the compiled fixture as a child process
const runFixture = (input: string) => {
  const result = spawnSync(process.execPath, [join(__dirname, "io.fixture.js")], {
    input,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024
  });
  assert.equal(result.stderr, "");
  assert.equal(result.status, 0);
  return result.stdout.split("\n").slice(0, -1);
};

describe("io", () => {
  it("reads a number", () => {
    assert.deepEqual(runFixture("1\nnum\n42\n"), ["42"]);
    assert.deepEqual(runFixture("1\nnum\n-7\n"), ["-7"]);
    assert.deepEqual(runFixture("1\nnum\n2.5\n"), ["2.5"]);
  });

  it("reads a line of numbers", () => {
    assert.deepEqual(runFixture("1\nnums\n3 1 2\n"), ["[3,1,2]"]);
    assert.deepEqual(runFixture("1\nnums\n-5\n"), ["[-5]"]);
  });

  it("splits numbers on any run of whitespace", () => {
    assert.deepEqual(runFixture("1\nnums\n3   1\t2\n"), ["[3,1,2]"]);
  });

  it("reads a string", () => {
    assert.deepEqual(runFixture("1\nstr\nhello world\n"), ['"hello world"']);
  });

  it("reads a bigint beyond the safe integer range", () => {
    assert.deepEqual(runFixture("1\nint\n123456789012345678901234567890\n"), ["123456789012345678901234567890n"]);
  });

  it("reads a line of bigints", () => {
    assert.deepEqual(runFixture("1\nints\n9007199254740993 -2\n"), ["9007199254740993n -2n"]);
  });

  it("trims spaces around a line", () => {
    assert.deepEqual(runFixture("1\nstr\n   padded   \n"), ['"padded"']);
    assert.deepEqual(runFixture("1\nnums\n  4 5  \n"), ["[4,5]"]);
  });

  it("skips blank lines", () => {
    assert.deepEqual(runFixture("\n1\n\n\nnum\n\n42\n"), ["42"]);
  });

  it("handles Windows line endings", () => {
    assert.deepEqual(runFixture("1\r\nnums\r\n1 2 3\r\n"), ["[1,2,3]"]);
  });

  it("handles a last line with no newline", () => {
    assert.deepEqual(runFixture("1\nnum\n42"), ["42"]);
  });

  it("runs the solve function once per test case, in order, then exits", () => {
    const input = "4\nnum\n1\nstr\ntwo\nnums\n3 3 3\nint\n4\n";
    assert.deepEqual(runFixture(input), ["1", '"two"', "[3,3,3]", "4n"]);
  });

  it("does not read past the stated number of test cases", () => {
    assert.deepEqual(runFixture("1\nnum\n1\nnum\n2\n"), ["1"]);
  });

  it("reads a large input", () => {
    const values = Array.from({ length: 200_000 }, (_, i) => i);
    const [line] = runFixture(`1\nnums\n${values.join(" ")}\n`);
    assert.deepEqual(JSON.parse(line), values);
  });

  it("prints one line per call", () => {
    assert.deepEqual(runFixture("2\nstr\na\nstr\nb\n"), ['"a"', '"b"']);
  });
});
