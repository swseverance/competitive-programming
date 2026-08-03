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

const nonDecreasing = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const solve = async () => {
  const [n, h, l] = await getNums();
  const a = await getNums();
  a.sort(nonDecreasing);
  const max = Math.max(h, l);
  const min = Math.min(h, l);
  let ans = 0;
  let i = 0;
  let j = n - 1;
  while (i < j) {
    if (a[j] > max) {
      --j;
      continue;
    }
    if (a[i] > min) {
      break;
    }
    ++ans;
    ++i;
    --j;
  }
  console.log(ans);
};

(async () => {
  const numTests = await getNum();

  for (let i = 0; i < numTests; ++i) await solve();

  rl.close();
})();
