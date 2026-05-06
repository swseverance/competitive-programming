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
  const n = getNum();
  const k = Math.abs(getNum());
  const p = getNum();

  if (k === 0) {
    console.log(0);
  } else if (n * p < k) {
    console.log(-1);
  } else if (k <= p) {
    console.log(1);
  } else {
    console.log(Math.ceil(k / p));
  }
}
