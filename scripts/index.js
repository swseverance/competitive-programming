"use strict";

// console.log = (...args) => process.stdout.write(args.join(" ") + "\n");

const rl = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

const it = rl[Symbol.asyncIterator]();

const nextLine = () => it.next().then(({ value }) => value.trim() || nextLine());

const getStr = () => nextLine();

const getNum = () => nextLine().then(Number);

const getNums = () => nextLine().then((line) => line.split(/\s+/).map(Number));

const nonDecreasing = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

class Pattern {
  constructor(values) {
    this.values = values;
    this.index = 0;
  }

  next() {
    const value = this.values[this.index];
    this.index = (this.index + 1) % this.values.length;
    return value;
  }
}

const solve = async () => {
  let [n, l, r] = await getNums();
  --l;
  --r;
  
  const larger = new Pattern([8, 16, 32, 16]);
  const smaller = new Pattern([1, 2, 4, 2]);
  const arr = new Array(n).fill('X');
  
  for (let i = 0; i < n; ++i) {
    if (i < l || i > r) {
      arr[i] = larger.next();
    } else {
      // arr[i] = smaller.next();
    }
  }
  
  console.log(arr.join(' '));
};

(async () => {
  const numTests = await getNum();

  for (let i = 0; i < numTests; ++i) await solve();

  rl.close();
})();
