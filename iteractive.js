"use strict";

const readline = require("readline");
 
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});
 
const it = rl[Symbol.asyncIterator]();

async function solve() {
  
}

(async function() {
  let numTests = await getNum();

  while (numTests--) await solve();
})();

async function getNum() {
  let { value } = await it.next();
  return Number(value);
}

async function getInt() {
  let { value } = await it.next();
  return BigInt(value);
}

async function getStr() {
  let { value } = await it.next();
  return value;
}

async function getNums() {
  let { value } = await it.next();
  return value.split(/\s+/).map((s) => Number(s));
}

async function getInts() {
  let { value } = await it.next();
  return value.split(/\s+/).map((s) => BigInt(s));
}

async function getStrs() {
  let { value } = await it.next();
  return value.split(/\s+/);
}