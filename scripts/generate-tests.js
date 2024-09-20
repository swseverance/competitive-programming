let fs = require("fs");
let path = require("path");

clearInput();
clearOutput();

let NUM_TESTS = 10;

writeToInput(NUM_TESTS);

for (let testCase = 0; testCase < NUM_TESTS; ++testCase) {
  createTest();
}

function createTest() {
  let n = randomNumber(1, 10);
  let a = arrayOfRandomNumbers(n, 1, 10);
  let b = arrayOfRandomNumbers(n + 1, 1, 10);
  let solution = solve(a, b);

  writeToInput(n);
  writeToInput(a.join(" "));
  writeToInput(b.join(" "));
  
  writeToOutput(solution);
}

function solve(a, b) {
  let aSum = 0;
  let bSum = 0;
  for (let el of a) aSum += el;
  for (let el of b) bSum += el;
  return aSum + bSum;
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
