const fs = require("fs");

const readFile = (filename) =>
  fs
    .readFileSync(filename, "utf8")
    .trim()
    .split("\n")
    .map((line) => line.trim());

const actual = readFile("./actual.txt");
const expected = readFile("./expected.txt");

for (let i = 0; i < Math.max(actual.length, expected.length); ++i) {
  test(`Line ${i + 1}`, () => {
    expect(actual[i]).toEqual(expected[i]);
  });
}
