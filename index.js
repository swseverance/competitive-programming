const input = require("fs").readFileSync(0, "utf8").trim().split("\n");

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

const solve = () => {};

let numTests = getNum();

while (numTests--) {
  solve();
}
