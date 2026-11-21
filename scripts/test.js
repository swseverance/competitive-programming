const fs = require("fs");
const path = require("path");
const { Table } = require("console-table-printer");

const readFile = (filename) =>
  fs
    .readFileSync(filename, "utf8")
    .trim()
    .split("\n")
    .map((line) => line.trim());

const actual = readFile(path.join(__dirname, "../data/actual.txt"));
const expected = readFile(path.join(__dirname, "../data/output.txt"));

const p = new Table({
  columns: [
    { name: "line", alignment: "right" },
    { name: "expected", maxLen: 60, minLen: 20 },
    { name: "actual", maxLen: 60, minLen: 20 }
  ]
});

for (let i = 0; i < Math.max(actual.length, expected.length); ++i) {
  p.addRow(
    {
      line: i + 1,
      expected: expected[i],
      actual: actual[i]
    },
    {
      color: actual[i] === expected[i] ? "green" : "red"
    }
  );
}

p.printTable();
