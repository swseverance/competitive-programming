"use strict";

console.log = (...args) => process.stdout.write(args.join(" ") + "\n");

const rl = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

const it = rl[Symbol.asyncIterator]();

const nextLine = () => it.next().then(({ value }) => value.trim() || nextLine());

const getStr = () => nextLine();

const getNum = () => nextLine().then(BigInt);

const getNums = () => nextLine().then((line) => line.split(/\s+/).map(BigInt));

const nonDecreasing = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const solve = async () => {
  let [n, h, k] = await getNums();
  const a = await getNums();
  const pre = [0n];
  for (let i = 0n; i < n; ++i) pre.push(pre[pre.length - 1] + a[i]);
  if (h % pre[pre.length - 1] === 0n) {
    const times = h / pre[pre.length - 1];
    console.log(times * n + (times - 1n) * k);
    return;
  }
  const maximums = new Array(Number(n)).fill(null);
  for (let i = n - 2n; i >= 0n; --i) {
    const prevMax = maximums[i + 1n];
    const candidate = a[i + 1n];
    maximums[i] = prevMax === null || candidate > prevMax ? candidate : prevMax;
  }
  const times = h / pre[pre.length - 1];
  let time = times * (n + k);
  h -= times * pre[pre.length - 1];
  let minimum = a[0n];
  for (let i = 0n; i < n - 1n; ++i) {
    minimum = minimum < a[i] ? minimum : a[i];
    if (maximums[i] !== null && maximums[i] >= minimum) {
      let sum = pre[i + 1n];
      sum -= minimum;
      sum += maximums[i];
      if (sum >= h) {
        console.log(time + i + 1n);
        return;
      }
    } else {
      let sum = pre[i + 1n];
      if (sum >= h) {
        console.log(time + i + 1n);
        return;
      }
    }
  }
  console.log(time + n);
};

(async () => {
  const numTests = await getNum();

  for (let i = 0n; i < numTests; ++i) await solve();

  rl.close();
})();
