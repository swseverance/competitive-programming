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

rl.on("line", (line) => lines.push(line));

let MOD = 1000000007n;
let MAX_BIG_INT = 9223372036854775807n;
let MIN_BIG_INT = -9223372036854775807n;

const getNum = () => parseFloat(input[i++]);

const getStr = () => input[i++];

const getInt = () => BigInt(input[i++]);

const getNums = (n) => Array.from({ length: n }, getNum);

const getStrs = (n) => Array.from({ length: n }, getStr);

const getInts = (n) => Array.from({ length: n }, getInt);

const nonDecreasing = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

const gcd = (a, b) => {
  while (b !== 0n) {
    const tmp = a % b;
    a = b;
    b = tmp;
  }
  return a;
};

const lcm = (a, b) => (a * b) / gcd(a, b);

const min = (a, b) => (a < b ? a : b);

const max = (a, b) => (a > b ? a : b);

const ceil = (a, b) => (a + b - 1n) / b;

const abs = (a) => {
  if (a === 0n || a === -0n) return 0n;
  return a > 0n ? a : -a;
};

const sumRange = (from, to) =>
  (to * (to + 1n)) / 2n - (from * (from - 1n)) / 2n;

// a ^ b
const binPow = (a, b) => {
  if (b === 0n) return 1n;
  let res = binPow(a, b / 2n);
  if (b % 2n === 1n) return res * res * a;
  else return res * res;
};

// a ^ b % MOD
const binPowMod = (a, b) => {
  let r = 1n;

  while (b > 0n) {
    if (b & 1n) r = (r * a) % MOD;
    b /= 2n;
    a = (a * a) % MOD;
  }

  return r;
};

const sqrt = (a) => {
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
};

const divisors = (n) => {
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
};

// n choose k
const binomialCoefficient = (n, k) => {
  if (k > n) return 0n;

  if (k === 0n || k === n) return 1n;

  let result = 1n;

  for (let i = 1n; i <= k; i++) {
    result *= n - i + 1n;
    result /= i;
  }

  return result;
};

/**
 * the array is strictly increasing up to the
 * maximum and then strictly decreasing
 */
const findMaximumInUnimodalArray = (array) => {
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
};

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

class Heap {
  constructor(compare, _values, _leaf) {
    if (typeof compare !== "function") {
      throw new Error("Heap constructor expects a compare function");
    }
    this._compare = compare;
    this._nodes = Array.isArray(_values) ? _values : [];
    this._leaf = _leaf || null;
  }

  toArray() {
    return Array.from(this._nodes);
  }

  _hasLeftChild(parentIndex) {
    const leftChildIndex = parentIndex * 2 + 1;
    return leftChildIndex < this.size();
  }

  _hasRightChild(parentIndex) {
    const rightChildIndex = parentIndex * 2 + 2;
    return rightChildIndex < this.size();
  }

  _compareAt(i, j) {
    return this._compare(this._nodes[i], this._nodes[j]);
  }

  _swap(i, j) {
    const temp = this._nodes[i];
    this._nodes[i] = this._nodes[j];
    this._nodes[j] = temp;
  }

  _shouldSwap(parentIndex, childIndex) {
    if (parentIndex < 0 || parentIndex >= this.size()) {
      return false;
    }

    if (childIndex < 0 || childIndex >= this.size()) {
      return false;
    }

    return this._compareAt(parentIndex, childIndex) > 0;
  }

  _compareChildrenOf(parentIndex) {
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
  }

  _compareChildrenBefore(index, leftChildIndex, rightChildIndex) {
    const compare = this._compareAt(rightChildIndex, leftChildIndex);

    if (compare <= 0 && rightChildIndex < index) {
      return rightChildIndex;
    }

    return leftChildIndex;
  }

  _heapifyUp(startIndex) {
    let childIndex = startIndex;
    let parentIndex = Math.floor((childIndex - 1) / 2);

    while (this._shouldSwap(parentIndex, childIndex)) {
      this._swap(parentIndex, childIndex);
      childIndex = parentIndex;
      parentIndex = Math.floor((childIndex - 1) / 2);
    }
  }

  _heapifyDown(startIndex) {
    let parentIndex = startIndex;
    let childIndex = this._compareChildrenOf(parentIndex);

    while (this._shouldSwap(parentIndex, childIndex)) {
      this._swap(parentIndex, childIndex);
      parentIndex = childIndex;
      childIndex = this._compareChildrenOf(parentIndex);
    }
  }

  _heapifyDownUntil(index) {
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
  }

  insert(value) {
    this._nodes.push(value);
    this._heapifyUp(this.size() - 1);
    if (this._leaf === null || this._compare(value, this._leaf) > 0) {
      this._leaf = value;
    }
    return this;
  }

  push(value) {
    return this.insert(value);
  }

  extractRoot() {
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
  }

  pop() {
    return this.extractRoot();
  }

  sort() {
    for (let i = this.size() - 1; i > 0; i -= 1) {
      this._swap(0, i);
      this._heapifyDownUntil(i);
    }
    return this._nodes;
  }

  fix() {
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
  }

  isValid() {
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
  }

  clone() {
    return new Heap(this._compare, this._nodes.slice(), this._leaf);
  }

  root() {
    if (this.isEmpty()) {
      return null;
    }

    return this._nodes[0];
  }

  top() {
    return this.root();
  }

  leaf() {
    return this._leaf;
  }

  size() {
    return this._nodes.length;
  }

  isEmpty() {
    return this.size() === 0;
  }

  clear() {
    this._nodes = [];
    this._leaf = null;
  }

  [Symbol.iterator]() {
    let size = this.size();
    return {
      next: () => {
        size -= 1;
        return {
          value: this.pop(),
          done: size === -1,
        };
      },
    };
  }

  static heapify(values, compare) {
    if (!Array.isArray(values)) {
      throw new Error("Heap.heapify expects an array of values");
    }

    if (typeof compare !== "function") {
      throw new Error("Heap.heapify expects a compare function");
    }

    return new Heap(compare, values).fix();
  }

  static isHeapified(values, compare) {
    return new Heap(compare, values).isValid();
  }
}

class PriorityQueue {
  constructor(compare, _values) {
    if (typeof compare !== "function") {
      throw new Error("PriorityQueue constructor expects a compare function");
    }
    this._heap = new Heap(compare, _values);
    if (_values) {
      this._heap.fix();
    }
  }

  front() {
    return this._heap.root();
  }

  back() {
    return this._heap.leaf();
  }

  enqueue(value) {
    return this._heap.insert(value);
  }

  push(value) {
    return this.enqueue(value);
  }

  dequeue() {
    return this._heap.extractRoot();
  }

  pop() {
    return this.dequeue();
  }

  remove(cb) {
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
  }

  size() {
    return this._heap.size();
  }

  isEmpty() {
    return this._heap.isEmpty();
  }

  clear() {
    this._heap.clear();
  }

  toArray() {
    return this._heap.clone().sort().reverse();
  }

  [Symbol.iterator]() {
    let size = this.size();
    return {
      next: () => {
        size -= 1;
        return {
          value: this.pop(),
          done: size === -1,
        };
      },
    };
  }

  static fromArray(values, compare) {
    return new PriorityQueue(compare, values);
  }
}

class Queue {
  constructor(elements) {
    this._elements = Array.isArray(elements) ? elements : [];
    this._offset = 0;
  }

  enqueue(element) {
    this._elements.push(element);
    return this;
  }

  push(element) {
    return this.enqueue(element);
  }

  dequeue() {
    if (this.size() === 0) return null;

    const first = this.front();
    this._offset += 1;

    if (this._offset * 2 < this._elements.length) return first;

    this._elements = this._elements.slice(this._offset);
    this._offset = 0;
    return first;
  }

  pop() {
    return this.dequeue();
  }

  front() {
    return this.size() > 0 ? this._elements[this._offset] : null;
  }

  back() {
    return this.size() > 0 ? this._elements[this._elements.length - 1] : null;
  }

  size() {
    return this._elements.length - this._offset;
  }

  isEmpty() {
    return this.size() === 0;
  }

  toArray() {
    return this._elements.slice(this._offset);
  }

  clear() {
    this._elements = [];
    this._offset = 0;
  }

  clone() {
    return new Queue(this._elements.slice(this._offset));
  }

  static fromArray(elements) {
    return new Queue(elements);
  }
}

// use when you need to repeatedly query n choose k modulo MOD
class BinomialCoefficientCalculator {
  constructor(n) {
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

  query(n, k) {
    if (k > n) return 0n;

    n = Number(n);
    k = Number(k);

    return (
      ((((this._fact[n] * this._invFact[k]) % MOD) * this._invFact[n - k]) %
        MOD) %
      MOD
    );
  }
}

class SegmentTree {
  constructor(n) {
    this.n = n;
    this.tree = new Array(4 * n).fill(0);
  }

  update(index, value) {
    return this._update(1, 0, this.n - 1, index, value);
  }

  _update(v, tl, tr, pos, new_val) {
    if (tl == tr) {
      this.tree[v] = new_val;
    } else {
      let tm = Math.floor((tl + tr) / 2);

      if (pos <= tm) {
        this._update(v * 2, tl, tm, pos, new_val);
      } else {
        this._update(v * 2 + 1, tm + 1, tr, pos, new_val);
      }

      this.tree[v] = this.tree[v * 2] + this.tree[v * 2 + 1];
    }
  }

  sum(l, r) {
    return this._sum(1, 0, this.n - 1, l, r);
  }

  _sum(v, tl, tr, l, r) {
    if (l > r) return 0;

    if (l == tl && r == tr) {
      return this.tree[v];
    }

    let tm = Math.floor((tl + tr) / 2);

    return (
      this._sum(v * 2, tl, tm, l, min(r, tm)) +
      this._sum(v * 2 + 1, tm + 1, tr, max(l, tm + 1), r)
    );
  }
}

const solve = () => {
  let n = getNum();
  let a = getInts(n);
  let map = {};
  let set = new Set();
  for (let i = 0; i < n; ++i) {
    if (map[a[i]] === undefined) map[a[i]] = 0n;
    ++map[a[i]];
    set.add(a[i]);
  }
  let ans = 0n;
  for (let el of set) {
    ans += binomialCoefficient(map[el], 3n);
    if (map[el + 1n]) {
      ans +=
        binomialCoefficient(map[el], 1n) *
        binomialCoefficient(map[el + 1n], 2n);
      ans +=
        binomialCoefficient(map[el], 2n) *
        binomialCoefficient(map[el + 1n], 1n);
    }
    if (map[el + 2n]) {
      ans +=
        binomialCoefficient(map[el], 1n) *
        binomialCoefficient(map[el + 2n], 2n);
      ans +=
        binomialCoefficient(map[el], 2n) *
        binomialCoefficient(map[el + 2n], 1n);
    }
    if (map[el + 1n] && map[el + 2n]) {
      ans +=
        binomialCoefficient(map[el], 1n) *
        binomialCoefficient(map[el + 1n], 1n) *
        binomialCoefficient(map[el + 2n], 1n);
    }
  }
  console.log(ans.toString());
};

rl.on("close", () => {
  for (let line of lines) {
    let tokens = line.split(/\s+/).filter(Boolean);

    for (let token of tokens) {
      input.push(token);
    }
  }

  let numTests = getNum();

  while (numTests--) solve();
});
