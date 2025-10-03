"use strict";

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const it = rl[Symbol.asyncIterator]();

const getNum = async () => {
  let { value } = await it.next();
  return Number(value);
};

const getInt = async () => {
  let { value } = await it.next();
  return BigInt(value);
};

const getStr = async () => {
  let { value } = await it.next();
  return value;
};

const getNums = async () => {
  let { value } = await it.next();
  return value.split(/\s+/).map((s) => Number(s));
};

const getInts = async () => {
  let { value } = await it.next();
  return value.split(/\s+/).map((s) => BigInt(s));
};

const getStrs = async () => {
  let { value } = await it.next();
  return value.split(/\s+/);
};

const solve = async () => {
  await getStr();
  console.log('NO');
};

(async () => {
  let numTests = await getNum();

  while (numTests--) await solve();
})();