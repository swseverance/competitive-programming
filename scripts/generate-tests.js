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
  let n = randomNumber(1, 20);
  


  writeToInput(`${a} ${b} ${c}`);
  writeToOutput(s);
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
