let fs = require("fs");
let path = require("path");

clearInput();
clearOutput();

let NUM_TESTS = 1;

writeToInput(NUM_TESTS);

for (let testCase = 0; testCase < NUM_TESTS; ++testCase) {
  createTest();
}

function createTest() {
  let n = 100;
  let arr = [];
  for (let i = 0; i < n; ++i) arr.push(randomNumber(-10, 10));
  let q = 7;
  let queries = [];
  for (let i = 0; i < q; ++i) {
    let leftIndex = randomNumber(0, n - 1);
    let rightIndex = Math.min(n - 1, leftIndex + randomNumber(0, 4));
    queries.push([leftIndex, rightIndex]);
  }

  writeToInput(n);
  writeToInput(arr.join(" "));
  writeToInput(q);
  for (let query of queries) {
    writeToInput(query.join(' '));
  }

  for (let ans of solve(arr, queries)) {
    writeToOutput(ans);
  }
}

function solve(arr, queries) {
  let ans = [];

  for (let [l, r] of queries) {
    let sum = 0;

    for (let i = l; i <= r; ++i)
      sum += arr[i];

    ans.push(sum);
  }

  return ans;
}

function arrayOfRandomNumbers(length, min, max) {
  return Array.from(
    {
      length,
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
  fs.appendFileSync(
    path.join(process.cwd(), "input.txt"),
    data.toString() + "\n"
  );
}

function writeToOutput(data) {
  fs.appendFileSync(
    path.join(process.cwd(), "output.txt"),
    data.toString() + "\n"
  );
}
