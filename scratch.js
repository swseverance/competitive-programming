const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
});

let lines = [];

console.log('hello');

const solve = (a) => {
  a.sort((p, q) => p[0] - q[0]);
  
  const b = a
    .map((val, i) => [i, val[1]])
    .sort((p, q) => p[1] - q[1])
    .map((v) => v[0]);

  const len = 2 ** (b.length - 1).toString(2).length;
  const segTree = Array(2 * len - 1).fill(0);
  const setV = (i, x, lx, rx) => {
    if (rx === lx + 1) {
      segTree[x] = 1;
      return;
    }
    const mid = Math.floor((lx + rx) / 2);
    if (i < mid) {
      setV(i, 2 * x + 1, lx, mid);
    } else {
      setV(i, 2 * x + 2, mid, rx);
    }
    segTree[x] = segTree[2 * x + 1] + segTree[2 * x + 2];
  };
  const getSum = (l, x, lx, rx) => {
    if (l <= lx) {
      return segTree[x];
    }
    if (l >= rx) {
      return 0;
    }
    const mid = Math.floor((lx + rx) / 2);
    const sum1 = getSum(l, 2 * x + 1, lx, mid);
    const sum2 = getSum(l, 2 * x + 2, mid, rx);
    return sum1 + sum2;
  };
  let res = 0;
  for (let i = 0; i < b.length; i += 1) {
    const idx = b[i];
    res += getSum(idx, 0, 0, len);
    setV(idx, 0, 0, len);
  }
  return res;
};

rl.on("line", (line) => {
  lines.push(line);
}).on("close", () => {
  let idx = 1;

  while (idx < lines.length) {
    const n = +lines[idx];

    const arr = [];

    for (let i = 1; i <= n; i += 1) {
      arr.push(lines[idx + i].split(" ").map(Number));
    }

    console.log(solve(arr));

    idx += n + 1;
  }
});
