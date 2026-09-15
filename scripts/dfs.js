const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "../data/input.txt");
const outputPath = path.join(__dirname, "../data/output.txt");

const lines = fs
  .readFileSync(inputPath, "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l.length > 0);

let ptr = 0;
const nextLine = () => lines[ptr++];
const getNum = () => Number(nextLine());
const getNums = () => nextLine().split(/\s+/).map(Number);
const getStr = () => nextLine();

const out = [];
const print = (s) => out.push(s);

const solve = () => {
  const n = getNum();
  const a = getNums();
  const pairs = Array.from(
    {
      length: 5001
    },
    () => []
  );
  for (let i = 0; i < 2 * n; ++i) pairs[a[i]].push(i + 1);
  for (let i = 0; i < 5001; ++i) {
    if (pairs[i].length > 0 && pairs[i].length !== 2) return print(-1);
  }
  for (let i = 0; i < 5001; ++i) {
    if (pairs[i].length) print(`${pairs[i][0]} ${pairs[i][1]}`);
  }
};

solve();

fs.writeFileSync(outputPath, out.join("\n") + "\n");
