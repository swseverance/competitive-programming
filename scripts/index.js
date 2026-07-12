"use strict";

class Queue {
  head = null;
  tail = null;
  length = 0;

  push(value) {
    const node = { value, next: null };
    if (this.tail) this.tail.next = node;
    else this.head = node;
    this.tail = node;
    ++this.length;
  }

  pop() {
    const node = this.head;
    this.head = node.next;
    if (!this.head) this.tail = null;
    --this.length;
    return node.value;
  }

  peek() {
    return this.head ? this.head.value : undefined;
  }

  get length() {
    return this.length;
  }
}

const rl = require("readline").createInterface({
  input: process.stdin,
  terminal: false
});

const callbacks = new Queue();
const lines = new Queue();

rl.on("line", (line) => {
  const trimmed = line.trim();

  if (!trimmed) {
    return;
  } else if (callbacks.length) {
    callbacks.pop()(trimmed);
  } else {
    lines.push(trimmed);
  }
});

const nextLine = () =>
  new Promise((resolve) => {
    if (lines.length) {
      resolve(lines.pop());
    } else {
      callbacks.push(resolve);
    }
  });

const getStr = () => nextLine();

const getNum = () => nextLine().then((line) => parseFloat(line));

const getNums = () =>
  nextLine().then((line) => line.split(/\s+/).map((token) => parseFloat(token)));

const solve = async () => {
  const [n, q] = await getNums();
  const s = await getStr();
  const t = await getStr();
  const counts = [
    new Array(n + 1).fill(0),
    new Array(n + 1).fill(0),
    new Array(n + 1).fill(0),
    new Array(n + 1).fill(0)
  ];
  for (let i = 1; i < counts[0].length; ++i) {
    if (s[i - 1] + t[i - 1] === "00") ++counts[0][i];
    if (s[i - 1] + t[i - 1] === "01") ++counts[1][i];
    if (s[i - 1] + t[i - 1] === "10") ++counts[2][i];
    if (s[i - 1] + t[i - 1] === "11") ++counts[3][i];
  }
  for (let i = 1; i < counts[0].length; ++i) {
    for (let j = 0; j < 4; ++j) {
      counts[j][i] += counts[j][i - 1];
    }
  }
  for (let i = 0; i < q; ++i) {
    const [lOrig, rOrig] = await getNums();
    const l = lOrig - 1;
    const r = rOrig - 1;
    let zeroZero = counts[0][r + 1] - counts[0][l];
    let zeroOne = counts[1][r + 1] - counts[1][l];
    let oneZero = counts[2][r + 1] - counts[2][l];
    let oneOne = counts[3][r + 1] - counts[3][l];
    const min = Math.min(zeroOne, oneZero);
    zeroOne -= min;
    oneZero -= min;
    if (zeroOne && zeroZero) {
      const min = Math.min(zeroOne, zeroZero);
      zeroOne -= min;
      zeroZero -= min;
    }
    if (zeroOne && oneOne) {
      const min = Math.min(zeroOne, oneOne);
      zeroOne -= min;
      oneOne -= min;
    }
    if (oneZero && zeroZero) {
      const min = Math.min(oneZero, zeroZero);
      oneZero -= min;
      zeroZero -= min;
    }
    if (oneZero && oneOne) {
      const min = Math.min(oneZero, oneOne);
      oneZero -= min;
      oneOne -= min;
    }
    process.stdout.write(zeroOne === 0 && oneZero === 0 ? "YES\n" : "NO\n");
  }
};

(async () => {
  const numTests = await getNum();

  for (let i = 0; i < numTests; ++i) await solve();

  rl.close();
})();
