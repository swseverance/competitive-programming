"use strict";

console.log = (...args) => process.stdout.write(args.join(" ") + "\n");

const rl = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

const it = rl[Symbol.asyncIterator]();

const nextLine = () => it.next().then(({ value }) => value.trim() || nextLine());

const getStr = () => nextLine();

const getNum = () => nextLine().then(Number);

const getNums = () => nextLine().then((line) => line.split(/\s+/).map(Number));

const nonDecreasing = (a, b) => a - b;

const solve = async () => {
  const [n, m] = await getNums();
  const a = await getNums();
  const b = await getNums();
  a.sort(nonDecreasing);
  b.sort(nonDecreasing);
  const used = new Array(n).fill(false);
  let i = 0;
  let j = 0;
  while (j < m) {
    if (i === n) {
      console.log("NO");
      return;
    } else if (a[i] > b[j]) {
      ++i;
    } else {
      used[i] = true;
      ++i;
      ++j;
    }
  }
  i = 0;
  j = 0;
  while (j < m) {
    if (i === n) {
      console.log("NO");
      return;
    } else if (a[i] < b[j] || used[i]) {
      ++i;
    } else {
      used[i] = true;
      ++i;
      ++j;
    }
  }
  console.log("YES");
};

(async () => {
  const numTests = await getNum();

  for (let i = 0; i < numTests; ++i) await solve();

  rl.close();
})();
