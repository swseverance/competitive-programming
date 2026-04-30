"use strict";

const rl = require("readline").createInterface({
  input: process.stdin
});

const input = [];

let i = 0;

const getNum = () => parseFloat(input[i++]);

const getNums = (n) => Array.from({ length: n }, getNum);

const getStr = () => input[i++];

const getStrs = (n) => Array.from({ length: n }, getStr);

const solve = () => {
  const n = getNum();
  const nums = getNums(n);
  let sum = 0;
  for (const num of nums) sum += num;
  console.log(sum);
};

rl.on("line", (line) => {
  for (const token of line.trim().split(/\s+/)) {
    input.push(token);
  }
});

rl.on("close", () => {
  let numTests = getNum();

  while (numTests--) solve();
});
