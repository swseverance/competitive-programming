"use strict";

class Queue {
  #head = null;
  #tail = null;
  #length = 0;

  push(value) {
    const node = { value, next: null };
    if (this.#tail) this.#tail.next = node;
    else this.#head = node;
    this.#tail = node;
    ++this.#length;
  }

  pop() {
    const node = this.#head;
    this.#head = node.next;
    if (!this.#head) this.#tail = null;
    --this.#length;
    return node.value;
  }

  peek() {
    return this.#head ? this.#head.value : undefined;
  }

  get length() {
    return this.#length;
  }
}

const rl = require("readline").createInterface({
  input: process.stdin,
  terminal: false
});

const lineWaiters = [];
const lineQueue = new Queue();
let ended = false;

const finish = () => {
  ended = true;
  while (lineWaiters.length) lineWaiters.shift()(null);
};

rl.on("line", (line) => {
  if (lineWaiters.length) lineWaiters.shift()(line);
  else lineQueue.push(line);
});

rl.on("close", finish);
rl.on("error", finish);

const nextLine = () =>
  new Promise((resolve) => {
    if (lineQueue.length) resolve(lineQueue.pop());
    else if (ended) resolve(null);
    else lineWaiters.push(resolve);
  });

let tokens = [];
let tokenPos = 0;

const nextToken = async () => {
  while (tokenPos >= tokens.length) {
    const line = await nextLine();
    if (line === null) return null;
    tokens = line.split(/\s+/).filter((tok) => tok.length > 0);
    tokenPos = 0;
  }
  return tokens[tokenPos++];
};

const getNum = async () => Number(await nextToken());

const getStr = async () => nextToken();

const getNums = async (k) => {
  const arr = new Array(k);
  for (let i = 0; i < k; ++i) arr[i] = await getNum();
  return arr;
};

(async () => {
  const numTests = await getNum();

  for (let i = 0; i < numTests; ++i) await solve();
})();

async function solve() {
  const n = await getNum();
 
  let index = -1;
 
  for (let left = 1, right = n; left <= right; ) {
    let mid = Math.floor((left + right) / 2);
 
    process.stdout.write(`1 1 ${mid}\n`);
 
    const pVal = await getNum();
 
    process.stdout.write(`2 1 ${mid}\n`);
 
    const aVal = await getNum();
 
    if (aVal != pVal) {
      index = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
 
  process.stdout.write(`1 ${index} ${n} \n`);
 
  const pSum = await getNum();
 
  process.stdout.write(`2 ${index} ${n}\n`);
 
  const aSum = await getNum();
 
  process.stdout.write(`! ${index} ${index + aSum - pSum - 1}\n`);
}
