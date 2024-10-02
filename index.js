"use strict";

const readline = require("readline");
const fs = require("fs");

const rl = readline.createInterface({
  input: process.argv.includes("DEBUG")
    ? fs.createReadStream("input.txt")
    : process.stdin,
});

let lines = [];
let input = [];
let i = 0;

rl.on("line", function (line) {
  lines.push(line);
});

var MOD = 1000000007n;
var MAX_BIG_INT = 9223372036854775807n;
var MIN_BIG_INT = -9223372036854775807n;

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
  while (b !== 0n) {
    const tmp = a % b;
    a = b;
    b = tmp;
  }
  return a;
}

function lcm(a, b) {
  return (a * b) / gcd(a, b);
}

function min(a, b) {
  return a < b ? a : b;
}

function max(a, b) {
  return a > b ? a : b;
}

function ceil(a, b) {
  return (a + b - 1n) / b;
}

function abs(a) {
  if (a === 0n || a === -0n) return 0n;
  return a > 0n ? a : -a;
}

function sumRange(from, to) {
  return (to * (to + 1n)) / 2n - (from * (from - 1n)) / 2n;
}

// a ^ b
function binPow(a, b) {
  if (b === 0n) return 1n;
  let res = binPow(a, b / 2n);
  if (b % 2n === 1n) return res * res * a;
  else return res * res;
}

// a ^ b % MOD
function binPowMod(a, b) {
  let r = 1n;

  while (b > 0n) {
    if (b & 1n) r = (r * a) % MOD;
    b /= 2n;
    a = (a * a) % MOD;
  }

  return r;
}

function sqrt(a) {
  if (a < 0n) {
    throw new RangeError(
      "Square root of negative numbers is not defined for BigInt."
    );
  }

  if (a < 2n) {
    return a;
  }

  let x = a / 2n;
  let lastX = 0n;

  while (x !== lastX) {
    lastX = x;
    x = (x + a / x) / 2n;
  }

  if (x * x > a) {
    return x - 1n;
  }

  return x;
}

function divisors(n) {
  const res = [];

  for (let i = 1n; i * i <= n; ++i) {
    if (n % i === 0n) {
      const j = n / i;
      res.push(i);
      if (j !== i) res.push(j);
    }
  }

  res.sort(nonDecreasing);

  return res;
}

// n choose k
function binomialCoefficient(n, k) {
  if (k > n) return 0n;

  if (k === 0n || k === n) return 1n;

  let result = 1n;

  for (let i = 1n; i <= k; i++) {
    result *= n - i + 1n;
    result /= i;
  }

  return result;
}

/**
 * the array is strictly increasing up to the
 * maximum and then strictly decreasing
 */
function findMaximumInUnimodalArray(array) {
  let left = 0;
  let right = array.length - 1;

  while (left < right) {
    let mid = Math.floor((left + right) / 2);

    if (array[mid] < array[mid + 1]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  return array[left];
}

Array.prototype.min = function () {
  let minimum = this[0];

  for (let i = 1; i < this.length; ++i) minimum = min(minimum, this[i]);

  return minimum;
};

Array.prototype.max = function () {
  let maximum = this[0];

  for (let i = 1; i < this.length; ++i) maximum = max(maximum, this[i]);

  return maximum;
};

Array.prototype.isSorted = function () {
  for (let i = 1; i < this.length; ++i) {
    if (this[i] < this[i - 1]) return false;
  }
  return true;
};

Array.prototype.back = function () {
  return this[this.length - 1];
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
  let count = 0n;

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
  return this;
};

Array.prototype.sum = function () {
  let sum = 0n;
  for (let i = 0; i < this.length; ++i) sum += this[i];
  return sum;
};

// use when working with negatives
Number.prototype.mod = function (n) {
  return ((this % n) + n) % n;
};

// use when working with negatives
BigInt.prototype.mod = function (n) {
  return ((this % n) + n) % n;
};

String.prototype.count = function (e) {
  let count = 0n;

  for (let i = 0; i < this.length; ++i) {
    if (this[i] === e) {
      ++count;
    }
  }

  return count;
};

function Heap(compare, _values, _leaf) {
  if (typeof compare !== "function") {
    throw new Error("Heap constructor expects a compare function");
  }
  this._compare = compare;
  this._nodes = Array.isArray(_values) ? _values : [];
  this._leaf = _leaf || null;
}

Heap.prototype.toArray = function () {
  return Array.from(this._nodes);
};

Heap.prototype._hasLeftChild = function (parentIndex) {
  const leftChildIndex = parentIndex * 2 + 1;
  return leftChildIndex < this.size();
};

Heap.prototype._hasRightChild = function (parentIndex) {
  const rightChildIndex = parentIndex * 2 + 2;
  return rightChildIndex < this.size();
};

Heap.prototype._compareAt = function (i, j) {
  return this._compare(this._nodes[i], this._nodes[j]);
};

Heap.prototype._swap = function (i, j) {
  const temp = this._nodes[i];
  this._nodes[i] = this._nodes[j];
  this._nodes[j] = temp;
};

Heap.prototype._shouldSwap = function (parentIndex, childIndex) {
  if (parentIndex < 0 || parentIndex >= this.size()) {
    return false;
  }

  if (childIndex < 0 || childIndex >= this.size()) {
    return false;
  }

  return this._compareAt(parentIndex, childIndex) > 0;
};

Heap.prototype._compareChildrenOf = function (parentIndex) {
  if (!this._hasLeftChild(parentIndex) && !this._hasRightChild(parentIndex)) {
    return -1;
  }

  const leftChildIndex = parentIndex * 2 + 1;
  const rightChildIndex = parentIndex * 2 + 2;

  if (!this._hasLeftChild(parentIndex)) {
    return rightChildIndex;
  }

  if (!this._hasRightChild(parentIndex)) {
    return leftChildIndex;
  }

  const compare = this._compareAt(leftChildIndex, rightChildIndex);
  return compare > 0 ? rightChildIndex : leftChildIndex;
};

Heap.prototype._compareChildrenBefore = function (
  index,
  leftChildIndex,
  rightChildIndex
) {
  const compare = this._compareAt(rightChildIndex, leftChildIndex);

  if (compare <= 0 && rightChildIndex < index) {
    return rightChildIndex;
  }

  return leftChildIndex;
};

Heap.prototype._heapifyUp = function (startIndex) {
  let childIndex = startIndex;
  let parentIndex = Math.floor((childIndex - 1) / 2);

  while (this._shouldSwap(parentIndex, childIndex)) {
    this._swap(parentIndex, childIndex);
    childIndex = parentIndex;
    parentIndex = Math.floor((childIndex - 1) / 2);
  }
};

Heap.prototype._heapifyDown = function (startIndex) {
  let parentIndex = startIndex;
  let childIndex = this._compareChildrenOf(parentIndex);

  while (this._shouldSwap(parentIndex, childIndex)) {
    this._swap(parentIndex, childIndex);
    parentIndex = childIndex;
    childIndex = this._compareChildrenOf(parentIndex);
  }
};

Heap.prototype._heapifyDownUntil = function (index) {
  let parentIndex = 0;
  let leftChildIndex = 1;
  let rightChildIndex = 2;
  let childIndex;

  while (leftChildIndex < index) {
    childIndex = this._compareChildrenBefore(
      index,
      leftChildIndex,
      rightChildIndex
    );

    if (this._shouldSwap(parentIndex, childIndex)) {
      this._swap(parentIndex, childIndex);
    }

    parentIndex = childIndex;
    leftChildIndex = parentIndex * 2 + 1;
    rightChildIndex = parentIndex * 2 + 2;
  }
};

Heap.prototype.insert = function (value) {
  this._nodes.push(value);
  this._heapifyUp(this.size() - 1);
  if (this._leaf === null || this._compare(value, this._leaf) > 0) {
    this._leaf = value;
  }
  return this;
};

Heap.prototype.push = function (value) {
  return this.insert(value);
};

Heap.prototype.extractRoot = function () {
  if (this.isEmpty()) {
    return null;
  }

  const root = this.root();
  this._nodes[0] = this._nodes[this.size() - 1];
  this._nodes.pop();
  this._heapifyDown(0);

  if (root === this._leaf) {
    this._leaf = this.root();
  }

  return root;
};

Heap.prototype.pop = function () {
  return this.extractRoot();
};

Heap.prototype.sort = function () {
  for (let i = this.size() - 1; i > 0; i -= 1) {
    this._swap(0, i);
    this._heapifyDownUntil(i);
  }
  return this._nodes;
};

Heap.prototype.fix = function () {
  for (let i = Math.floor(this.size() / 2) - 1; i >= 0; i -= 1) {
    this._heapifyDown(i);
  }

  for (let i = Math.floor(this.size() / 2); i < this.size(); i += 1) {
    const value = this._nodes[i];
    if (this._leaf === null || this._compare(value, this._leaf) > 0) {
      this._leaf = value;
    }
  }

  return this;
};

Heap.prototype.isValid = function () {
  const isValidRecursive = (parentIndex) => {
    let isValidLeft = true;
    let isValidRight = true;

    if (this._hasLeftChild(parentIndex)) {
      const leftChildIndex = parentIndex * 2 + 1;
      if (this._compareAt(parentIndex, leftChildIndex) > 0) {
        return false;
      }
      isValidLeft = isValidRecursive(leftChildIndex);
    }

    if (this._hasRightChild(parentIndex)) {
      const rightChildIndex = parentIndex * 2 + 2;
      if (this._compareAt(parentIndex, rightChildIndex) > 0) {
        return false;
      }
      isValidRight = isValidRecursive(rightChildIndex);
    }

    return isValidLeft && isValidRight;
  };

  return isValidRecursive(0);
};

Heap.prototype.clone = function () {
  return new Heap(this._compare, this._nodes.slice(), this._leaf);
};

Heap.prototype.root = function () {
  if (this.isEmpty()) {
    return null;
  }

  return this._nodes[0];
};

Heap.prototype.top = function () {
  return this.root();
};

Heap.prototype.leaf = function () {
  return this._leaf;
};

Heap.prototype.size = function () {
  return this._nodes.length;
};

Heap.prototype.isEmpty = function () {
  return this.size() === 0;
};

Heap.prototype.clear = function () {
  this._nodes = [];
  this._leaf = null;
};

Heap.heapify = function (values, compare) {
  if (!Array.isArray(values)) {
    throw new Error("Heap.heapify expects an array of values");
  }

  if (typeof compare !== "function") {
    throw new Error("Heap.heapify expects a compare function");
  }

  return new Heap(compare, values).fix();
};

Heap.isHeapified = function (values, compare) {
  return new Heap(compare, values).isValid();
};

function PriorityQueue(compare, _values) {
  if (typeof compare !== "function") {
    throw new Error("PriorityQueue constructor expects a compare function");
  }

  this._heap = new Heap(compare, _values);

  if (_values) {
    this._heap.fix();
  }
}

PriorityQueue.fromArray = function (values, compare) {
  return new PriorityQueue(compare, values);
};

PriorityQueue.prototype.front = function () {
  return this._heap.root();
};

PriorityQueue.prototype.push = function (value) {
  return this._heap.insert(value);
};

PriorityQueue.prototype.pop = function () {
  return this._heap.extractRoot();
};

PriorityQueue.prototype.remove = function (cb) {
  if (typeof cb !== "function") {
    throw new Error("PriorityQueue remove expects a callback");
  }

  const removed = [];
  const dequeued = [];
  while (!this.isEmpty()) {
    const popped = this.pop();
    if (cb(popped)) {
      removed.push(popped);
    } else {
      dequeued.push(popped);
    }
  }

  dequeued.forEach((val) => this.push(val));
  return removed;
};

PriorityQueue.prototype.size = function () {
  return this._heap.size();
};

PriorityQueue.prototype.isEmpty = function () {
  return this._heap.isEmpty();
};

PriorityQueue.prototype.clear = function () {
  this._heap.clear();
};

PriorityQueue.prototype.toArray = function () {
  return this._heap.clone().sort().reverse();
};

function Queue(elements) {
  this._elements = Array.isArray(elements) ? elements : [];
  this._offset = 0;
}

Queue.prototype.push = function (element) {
  this._elements.push(element);
  return this;
};

Queue.prototype.pop = function () {
  if (this.size() === 0) return null;

  const first = this.front();
  this._offset += 1;

  if (this._offset * 2 < this._elements.length) return first;

  this._elements = this._elements.slice(this._offset);
  this._offset = 0;
  return first;
};

Queue.prototype.front = function () {
  return this.size() > 0 ? this._elements[this._offset] : null;
};

Queue.prototype.back = function () {
  return this.size() > 0 ? this._elements[this._elements.length - 1] : null;
};

Queue.prototype.size = function () {
  return this._elements.length - this._offset;
};

Queue.prototype.isEmpty = function () {
  return this.size() === 0;
};

Queue.prototype.toArray = function () {
  return this._elements.slice(this._offset);
};

Queue.prototype.clear = function () {
  this._elements = [];
  this._offset = 0;
};

Queue.prototype.clone = function () {
  return new Queue(this._elements.slice(this._offset));
};

Queue.fromArray = function (elements) {
  return new Queue(elements);
};

// use when you need to repeatedly query n choose k modulo MOD
function BinomialCoefficientCalculator(n) {
  let fact = new Array(n + 1).fill(1n);

  for (let i = 2; i < fact.length; ++i) {
    fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  }

  let invFact = new Array(n + 1).fill(1n);

  invFact[invFact.length - 1] = binPowMod(fact[fact.length - 1], MOD - 2n);

  for (let i = invFact.length - 2; i >= 0; --i)
    invFact[i] = (invFact[i + 1] * BigInt(i + 1)) % MOD;

  this._fact = fact;
  this._invFact = invFact;
}

BinomialCoefficientCalculator.prototype.query = function (n, k) {
  if (k > n) return 0n;

  n = Number(n);
  k = Number(k);

  return (
    ((((this._fact[n] * this._invFact[k]) % MOD) * this._invFact[n - k]) %
      MOD) %
    MOD
  );
};

function solve() {
  let n = getNum();
  let k = getNum();
  let m = getNum();
  let s = getStr();
  let found = 0;
  let counts = new Array(26).fill(false);
  let ans = [];
  for (let i = 0; i < m; ++i) {
    let ch = s.charCodeAt(i) - 97;
 
    counts[ch] = true;
 
    let count = 0;
 
    for (let j = 0; j < 26; ++j) {
      if (counts[j]) {
        ++count;
      }
    }
 
    if (count === k) {
      ans.push(String.fromCharCode(97 + ch));
 
      ++found;
 
      for (let j = 0; j < 26; ++j) {
        counts[j] = false;
      }
    }
 
    if (found === n) {
      return console.log("YES");
    }
  }
 
  for (let i = 0; i < k; ++i) {
    if (!counts[i]) {
      while (ans.length < n)
        ans.push(String.fromCharCode(97 + i));
      break;
    }
  }
 
  console.log("NO");
  console.log(ans.join(''));
}

rl.on("close", function () {
  for (let line of lines) {
    let tokens = line.split(/\s+/);

    for (let token of tokens) {
      input.push(token);
    }
  }
  
  let numTests = getNum();

  while (numTests--) solve();
});
