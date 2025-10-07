let fs = require("fs");
let path = require("path");

clearInput();
clearOutput();

let NUM_TESTS = 50;

writeToInput(NUM_TESTS);

for (let testCase = 0; testCase < NUM_TESTS; ++testCase) {
  createTest();
}

function createTest() {
  let n = randomNumber(1, 100);
  let s = Array.from({ length: n }, () => ["a", "b"][randomNumber(0, 1)]).join("");

  writeToInput(n);
  writeToInput(s);
  writeToOutput(solve(n, s));
}

function count(s) {
  let a = 0;
  let b = 0;
  for (const ch of s) {
    if (ch === "a") ++a;
    else ++b;
  }
  return a === b;
}

function solve(n, s) {
  let arr = [];

  for (let len = 1; len < n; ++len) {
    for (let i = 0; i <= n - len; ++i) {
      arr.push(s.slice(0, i) + s.slice(i + len));
    }
  }

  arr.push(s);

  let ans = n;

  for (const e of arr) {
    if (count(e)) {
      ans = Math.min(ans, n - e.length);
    }
  }

  return ans === n ? -1 : ans;
}

function arrayOfRandomNumbers(length, min, max) {
  return Array.from(
    {
      length
    },
    () => randomNumber(min, max)
  );
}

function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function clearInput() {
  fs.writeFileSync(path.join(process.cwd(), "input.txt"), "");
}

function clearOutput() {
  fs.writeFileSync(path.join(process.cwd(), "output.txt"), "");
}

function writeToInput(data) {
  fs.appendFileSync(path.join(process.cwd(), "input.txt"), data.toString() + "\n");
}

function writeToOutput(data) {
  fs.appendFileSync(path.join(process.cwd(), "output.txt"), data.toString() + "\n");
}
