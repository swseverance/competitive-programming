const fs = require("fs");
const path = require("path");

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const NUM_TESTS = 5;

const inputLines = [NUM_TESTS];
const outputLines = [];

for (let i = 0; i < NUM_TESTS; ++i) {
  const arr = Array.from(
    {
      length: randInt(1, 5)
    },
    () => randInt(1, 10)
  );

  inputLines.push(arr.length);
  inputLines.push(arr.join(' '));

  let ans = 0;

  while (arr.some(e => e > 0)) {
    ++ans;

    for (let i = 0; i < arr.length; ++i) {
      if (i === arr.length - 1)
        arr[i] = Math.max(0, arr[i] - 1);
      else if (arr[i] > arr[i + 1])
        arr[i] = Math.max(0, arr[i] - 1);
    }
  }

  outputLines.push(ans);
}

fs.writeFileSync(
  path.join(path.join(__dirname, ".."), "data/input.txt"),
  inputLines.join("\n") + "\n"
);

fs.writeFileSync(
  path.join(path.join(__dirname, ".."), "data/output.txt"),
  outputLines.join("\n") + "\n"
);
