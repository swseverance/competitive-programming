"use strict";

function solve() {
  const n = getNum();
  const k = getNums(n);

  let leastCommonMultiple = 1;

  for (const el of k) {
    leastCommonMultiple = lcm(leastCommonMultiple, el);
  }

  const amounts = new Array(n);

  for (let i = 0; i < n; ++i)
    amounts[i] = leastCommonMultiple / k[i];
  
  if (amounts.sum() >= leastCommonMultiple)
    console.log(-1);
  else
    amounts.print()
}

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let input = "";
let i = 0;

process.stdin.on("data", (data) => (input += data));

process.stdin.on("end", () => {
  input = input.trim().split(/\s+/);

  let numTests = getNum();

  while (numTests--) solve();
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

function nonDecreasing(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

function gcd(a, b) {
  while (b != 0) {
    const tmp = a % b;
    a = b;
    b = tmp;
  }
  return a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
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
