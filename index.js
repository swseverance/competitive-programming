"use strict";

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

  /**
   * Implements an iterable on the priority queue
   * @public
   */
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

function solve() {
  const n = getNum();
  const s = getStr();
  const counts = new Array(26).fill(0);
  for (let i = 0; i < n; ++i) {
    ++counts[s.charCodeAt(i) - 97];
  }
  const pq = new PriorityQueue((a, b) => b - a);
  for (const count of counts) {
    if (count) {
      pq.enqueue(count);
    }
  }
  while (pq.size() > 1) {
    let first = pq.dequeue();
    let second = pq.dequeue();
    --first;
    --second;
    if (first) pq.enqueue(first);
    if (second) pq.enqueue(second);
  }
  console.log(pq.isEmpty() ? 0 : pq.front());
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
  while (b) {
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
  return this;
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
