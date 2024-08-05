"use strict";

function solve() {
  const [n, m] = getNums(2);
  const a = getNums(n);
  const leftToRight = [0];
  for (let i = 1; i < n; ++i) {
    if (a[i] < a[i - 1]) {
      leftToRight.push(leftToRight.at(-1) + a[i - 1] - a[i]);
    } else {
      leftToRight.push(leftToRight.at(-1));
    }
  }
  const rightToLeft = [0];
  for (let i = n - 2; i >= 0; --i) {
    if (a[i] < a[i + 1]) {
      rightToLeft.push(rightToLeft.at(-1) + a[i + 1] - a[i]);
    } else {
      rightToLeft.push(rightToLeft.at(-1));
    }
  }
  rightToLeft.reverse();
  for (let i = 0; i < m; ++i) {
    let [s, t] = getNums(2);
    --s;
    --t;
    if (s < t) {
      console.log(leftToRight[t] - leftToRight[s]);
    } else {
      console.log(rightToLeft[t] - rightToLeft[s]);
    }
  }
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
  let numTests = 1; // getNum();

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

String.prototype.count = function (e) {
  let count = 0;

  for (let i = 0; i < this.length; ++i) {
    if (this[i] === e) {
      ++count;
    }
  }

  return count;
};
