let fs = require("fs");
let path = require("path");

clearInput();
clearOutput();

let NUM_TESTS = 20;

writeToInput(NUM_TESTS);

for (let testCase = 0; testCase < NUM_TESTS; ++testCase) {
  createTest();
}

function createTest() {
  let s = '';
  let n = randomNumber(2, 20);
  for (let i = 0; i < n; ++i) {
    s += `${randomNumber(0, 1)}`;
  }
  let a = 0;
  let b = 0;
  let c = 0;
  for (let i = 1; i < n; ++i) {
    let prev = s[i - 1];
    let curr = s[i];
    if (prev === '0' && curr === '0')
      ++a;
    else if (prev === '1' && curr === '1')
      ++c;
    else
      ++b;
  }

  writeToInput(a, b, c);
  writeToOutput()
}

function solve(a) {
  return Math.max(...a);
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
