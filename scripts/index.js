"use strict";

let buffer = "";
let pos = 0;
let ended = false;
let pendingResolve = null;

process.stdin.setEncoding("utf8");

const wake = () => {
  if (pendingResolve) {
    const resolve = pendingResolve;
    pendingResolve = null;
    resolve();
  }
};

process.stdin.on("data", (chunk) => {
  buffer += chunk;
  wake();
});

process.stdin.on("end", () => {
  ended = true;
  wake();
});

process.stdin.on("error", () => {
  ended = true;
  wake();
});

const waitForData = () => new Promise((resolve) => (pendingResolve = resolve));

const nextToken = async () => {
  for (;;) {
    while (pos < buffer.length && buffer.charCodeAt(pos) <= 32) ++pos;
    if (pos < buffer.length) break;
    if (ended) return null;
    await waitForData();
  }
  const start = pos;
  for (;;) {
    while (pos < buffer.length && buffer.charCodeAt(pos) > 32) ++pos;
    if (pos < buffer.length || ended) break;
    await waitForData();
  }
  return buffer.slice(start, pos);
};

const getNum = async () => Number(await nextToken());

const getStr = async () => nextToken();

const getNums = async (k) => {
  const arr = new Array(k);
  for (let i = 0; i < k; ++i) arr[i] = await getNum();
  return arr;
};

const write = (s) => process.stdout.write(s);

const solve = async () => {
  const [n, q] = await getNums(2);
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
    const [lOrig, rOrig] = await getNums(2);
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
    write(zeroOne === 0 && oneZero === 0 ? "YES\n" : "NO\n");
  }
};

(async () => {
  const numTests = await getNum();

  for (let i = 0; i < numTests; ++i) await solve();
})();
