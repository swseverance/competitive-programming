"use strict";

const input = require("fs").readFileSync(0, "utf-8").trim().split(/\s+/);

let i = 0;

const getNum = () => parseFloat(input[i++]);

const getNums = (n) => Array.from({ length: n }, getNum);

const getStr = () => input[i++];

const getStrs = (n) => Array.from({ length: n }, getStr);

const nonDecreasing = (a, b) => a - b;

const solve = () => {
  const [n, d] = getNums(2);
  const a = getNums(n).sort(nonDecreasing);
  let ans = 0;
  for (let left = 0, right = 0; right < n; ++right) {
    while (left < right && a[right] - a[left] > d) ++left;
    if (left < right) ans += 2 * (right - left);
  }
  console.log(ans);
};

let numTests = getNum();

while (numTests--) solve();
