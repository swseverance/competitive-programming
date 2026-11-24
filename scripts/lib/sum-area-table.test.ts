import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SumAreaTable } from "./sum-area-table";
import { makeRandom } from "./test-utils";

describe("SumAreaTable", () => {
  const grid = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];

  it("returns a single cell", () => {
    const table = new SumAreaTable(grid);
    assert.equal(table.query(0, 0, 0, 0), 1);
    assert.equal(table.query(1, 1, 1, 1), 5);
    assert.equal(table.query(2, 2, 2, 2), 9);
  });

  it("sums the whole grid", () => {
    assert.equal(new SumAreaTable(grid).query(0, 0, 2, 2), 45);
  });

  it("sums rows, columns and inner rectangles", () => {
    const table = new SumAreaTable(grid);
    assert.equal(table.query(1, 0, 1, 2), 15);
    assert.equal(table.query(0, 2, 2, 2), 18);
    assert.equal(table.query(1, 1, 2, 2), 28);
    assert.equal(table.query(0, 0, 1, 1), 12);
  });

  it("handles a single row and a single column", () => {
    assert.equal(new SumAreaTable([[4, -1, 7, 2]]).query(0, 1, 0, 3), 8);
    assert.equal(new SumAreaTable([[4], [-1], [7], [2]]).query(1, 0, 3, 0), 8);
  });

  it("handles negative values", () => {
    const table = new SumAreaTable([
      [-1, -2],
      [-3, 10]
    ]);
    assert.equal(table.query(0, 0, 1, 1), 4);
    assert.equal(table.query(0, 0, 1, 0), -4);
  });

  it("does not change the grid it was built from", () => {
    const copy = grid.map((row) => [...row]);
    new SumAreaTable(grid);
    assert.deepEqual(grid, copy);
  });

  it("agrees with adding the cells one by one on random grids", () => {
    const random = makeRandom(17);

    for (let round = 0; round < 200; ++round) {
      const rows = random.int(1, 6);
      const cols = random.int(1, 6);
      const g = Array.from({ length: rows }, () => random.array(cols, -9, 9));
      const table = new SumAreaTable(g);

      for (let q = 0; q < 20; ++q) {
        const r1 = random.int(0, rows - 1);
        const r2 = random.int(r1, rows - 1);
        const c1 = random.int(0, cols - 1);
        const c2 = random.int(c1, cols - 1);

        let expected = 0;
        for (let r = r1; r <= r2; ++r) for (let c = c1; c <= c2; ++c) expected += g[r][c];

        assert.equal(table.query(r1, c1, r2, c2), expected);
      }
    }
  });
});
