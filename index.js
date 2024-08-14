"use strict";

function solve() {
  let n = getNum();
  const a = new Array(32).fill(0);
  let index = 0;
  while (n) {
    if (n & 1) a[index] = 1;
    ++index;
    n >>= 1;
  }
  for (let i = 0; i < a.length - 1; ++i) {
    if (a[i] === 1) {
      let j = i + 1;
      while (j < a.length - 1 && a[j] === 1)
        ++j;
      if (j === i + 1)
        continue;
      a[i] = -1;
      a[j] = 1;
      for (let k = i + 1; k < j; ++k)
        a[k] = 0;
    }
  }
  while (a.length && a.at(-1) === 0)
    a.pop();
  console.log(a.length);
  a.print();
}

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let input = "";
let i = 0;

process.stdin.on("data", (data) => (input += data));

process.stdin.on("end", () => {
  input = input.trim().split(/\s+/);

  main();
});

function getNum() {
  return parseFloat(input[i++]);
}

function getStr() {
  return input[i++];
}

function getInt() {
  return BigInt(input[i++]);
}

function getNums(n) {
  return Array.from({ length: n }, getNum);
}

function getStrs(n) {
  return Array.from({ length: n }, getStr);
}

function getInts(n) {
  return Array.from({ length: n }, getInt);
}

function main() {
  let numTests = getNum();

  while (numTests--) solve();
}

function nonDecreasing(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

Array.prototype.at = function (index) {
  if (index >= 0) {
    return this[index];
  } else {
    return this[this.length + index];
  }
};

Array.prototype.print = function () {
  console.log(this.join(" "));
};

// index of first element greater than or equal to `value`
Array.prototype.lowerbound = function (value) {
  let index = this.length;

  for (let left = 0, right = this.length - 1; left <= right; ) {
    const mid = Math.floor((left + right) / 2);

    if (this[mid] >= value) {
      index = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return index;
};

// index of first element greater than `value`
Array.prototype.upperbound = function (value) {
  let index = this.length;

  for (let left = 0, right = this.length - 1; left <= right; ) {
    const mid = Math.floor((left + right) / 2);

    if (this[mid] > value) {
      index = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return index;
};

Array.prototype.count = function (e) {
  let count = 0;

  for (let i = 0; i < this.length; ++i) {
    if (this[i] === e) {
      ++count;
    }
  }

  return count;
};

Array.prototype.swap = function (i, j) {
  const value = this[i];
  this[i] = this[j];
  this[j] = value;
};

Array.prototype.sum = function () {
  let sum = 0;
  for (let i = 0; i < this.length; ++i) sum += this[i];
  return sum;
};

String.prototype.count = function (e) {
  let count = 0;

  for (let i = 0; i < this.length; ++i) {
    if (this[i] === e) {
      ++count;
    }
  }

  return count;
};
