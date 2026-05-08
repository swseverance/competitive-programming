"use strict";

const input = require("fs").readFileSync(0, "utf-8").trim().split(/\s+/);

let i = 0;

const getNum = () => parseFloat(input[i++]);

const getNums = (n) => Array.from({ length: n }, getNum);

const getStr = () => input[i++];

const getStrs = (n) => Array.from({ length: n }, getStr);

const nonDecreasing = (a, b) => a - b;

let numTests = getNum();

while (numTests--) solve();

function solve() {
  const [n, m, a] = getNums(3);
  console.log(Math.ceil(n / a) * Math.ceil(m / a));
}
