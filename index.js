const rl = require("readline").createInterface({
  input: process.argv.includes("DEBUG")
    ? require("fs").createReadStream("input.txt")
    : process.stdin
});

const input = [];

let i = 0;

const getNum = () => parseFloat(input[i++]);

const getNums = () => input[i++].split(/\s+/).map((s) => parseFloat(s));

const getInt = () => BigInt(input[i++]);

const getInts = () => input[i++].split(/\s+/).map((s) => BigInt(s));

const getStr = () => input[i++];

const getStrs = () => input[i++].split(/\s+/);

const nonDecreasing = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const gcdNumbers = (a, b) => (b === 0 ? a : gcdNumbers(b, a % b));

const gcdBigInts = (a, b) => (b === 0n ? a : gcdBigInts(b, a % b));

const lcmNumbers = (a, b) => (a * b) / gcdNumbers(a, b);

const lcmBigInts = (a, b) => (a * b) / gcdBigInts(a, b);

const minBigInts = (a, b) => (a < b ? a : b);

const maxBigInts = (a, b) => (a < b ? b : a);

const ceilBigInts = (a, b) => (a + b - 1n) / b;

const absBigInt = (a) => {
  if (a === 0n || a === -0n) return 0n;
  return a > 0n ? a : -a;
};

const sumRangeNums = (from, to) =>
  from > to ? sumRangeNums(to, from) : (to * (to + 1)) / 2 - (from * (from - 1)) / 2;

const isPrime = (n) => {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 == 0 || n % 3 == 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i == 0 || n % (i + 2) == 0) return false;
  }
  return true;
};

const solve = () => {};

rl.on("line", (line) => input.push(line));

rl.on("close", () => {
  let numTests = getNum();

  while (numTests--) solve();
});
