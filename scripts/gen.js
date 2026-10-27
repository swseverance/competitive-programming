const fs = require("fs");
const path = require("path");

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const NUM_TESTS = 50;

const inputLines = [NUM_TESTS];
const outputLines = [];

for (let i = 0; i < NUM_TESTS; ++i) {
  const arr = Array.from(
    {
      length: 4
    },
    () => randInt(1, 10)
  );

  const counts = [];
  for (let j = 0; j < arr.length; ++j) {
    let count = 0;
    for (let k = 0; k < j; ++k) {
      if (arr[k] > arr[j])
        ++count;
    }
    counts.push(count);
  }

  inputLines.push(4);
  inputLines.push(`a ${counts[0]}`);
  inputLines.push(`b ${counts[1]}`);
  inputLines.push(`c ${counts[2]}`);
  inputLines.push(`d ${counts[3]}`);

  outputLines.push('something');
}

fs.writeFileSync(
  path.join(path.join(__dirname, ".."), "data/input.txt"),
  inputLines.join("\n") + "\n"
);

fs.writeFileSync(
  path.join(path.join(__dirname, ".."), "data/output.txt"),
  outputLines.join("\n") + "\n"
);
