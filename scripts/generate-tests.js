let fs = require("fs");
let path = require("path");

clearInput();
clearOutput();

let NUM_TESTS = 30;

writeToInput(NUM_TESTS);

for (let testCase = 0; testCase < NUM_TESTS; ++testCase) {
  createTest();
}

function createTest() {
  let l = randomNumber(1, 100);
  let r = l + randomNumber(0, 100);
  writeToInput(l + ' ' + r);
  writeToOutput(solve(l, r));
}

function solve(l, r) {
  for (let a = 1; a <= 2 * r; ++a) {
    let every = true;

    for (let x = l; x <= r; ++x) {
      if (2 * (x % a) >= a) {
        // noop
      } else {
        every = false;
      }
    }

    if (every)
      return "YES";
  }

  return "NO";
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
