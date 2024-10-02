const fs = require("fs");
const { Table } = require("console-table-printer");

const readFile = (filename) =>
  fs
    .readFileSync(filename, "utf8")
    .trim()
    .split("\n")
    .map((line) => line.trim());

const actual = readFile("./actual.txt");
const expected = readFile("./output.txt");

const p = new Table();

for (let i = 0; i < Math.max(actual.length, expected.length); ++i) {
  p.addRow(
    {
      line: i + 1,
      expected: expected[i],
      actual: actual[i],
    },
    {
      color: actual[i] === expected[i] ? "green" : "red",
    }
  );
}

p.printTable();
