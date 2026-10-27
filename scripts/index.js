function Person(name, count, height) {
  this.name = name;
  this.count = count;
  this.height = height;
}

const solve = async () => {
  const n = await getNum();
  const people = [];
  for (let i = 0; i < n; ++i) {
    const [name, count] = await getStr().then((s) => s.split(" "));
    people.push(new Person(name, count));
  }
  people.sort((a, b) => nonDecreasing(a.count, b.count));
  people[0].height = 1000000000;
  for (let i = 1; i < n; ++i) {
    if (people[i].count === people[i - 1].count) people[i].height = people[i - 1].height;
    else people[i].height = people[i - 1].height - 1;
  }
  const queue = [];
  for (const person of people) {
    if (queue.length < person.count) return print(-1);
    const extra = [];
    while (queue.length > person.count) extra.push(queue.pop());
    queue.push(person);
    while (extra.length) queue.push(extra.pop());
  }
  for (const { name, height } of queue) {
    print(`${name} ${height}`);
  }
};

class RedBlackNode {
  static RED = 0;
  static BLACK = 1;

  constructor(key, value = key) {
    this.key = key;
    this.value = value;
    this.color = RedBlackNode.RED;
    this.parent = null;
    this.left = null;
    this.right = null;
  }
}

class RedBlackTree {
  constructor(compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)) {
    this.NIL = new RedBlackNode(null, null);
    this.NIL.color = RedBlackNode.BLACK;
    this.NIL.left = this.NIL.right = this.NIL.parent = this.NIL;

    this.root = this.NIL;
    this.size = 0;
    this.compare = compare;
  }

  isEmpty() {
    return this.root === this.NIL;
  }

  search(key) {
    let node = this._searchNode(key);
    return node === this.NIL ? undefined : node.value;
  }

  has(key) {
    return this._searchNode(key) !== this.NIL;
  }

  _searchNode(key) {
    let node = this.root;
    while (node !== this.NIL) {
      const cmp = this.compare(key, node.key);
      if (cmp === 0) return node;
      node = cmp < 0 ? node.left : node.right;
    }
    return this.NIL;
  }

  minimum(node = this.root) {
    if (node === this.NIL) return undefined;
    while (node.left !== this.NIL) node = node.left;
    return node.key;
  }

  maximum(node = this.root) {
    if (node === this.NIL) return undefined;
    while (node.right !== this.NIL) node = node.right;
    return node.key;
  }

  _leftRotate(x) {
    const y = x.right;
    x.right = y.left;
    if (y.left !== this.NIL) y.left.parent = x;

    y.parent = x.parent;
    if (x.parent === this.NIL) {
      this.root = y;
    } else if (x === x.parent.left) {
      x.parent.left = y;
    } else {
      x.parent.right = y;
    }

    y.left = x;
    x.parent = y;
  }

  _rightRotate(x) {
    const y = x.left;
    x.left = y.right;
    if (y.right !== this.NIL) y.right.parent = x;

    y.parent = x.parent;
    if (x.parent === this.NIL) {
      this.root = y;
    } else if (x === x.parent.right) {
      x.parent.right = y;
    } else {
      x.parent.left = y;
    }

    y.right = x;
    x.parent = y;
  }

  insert(key, value = key) {
    let y = this.NIL;
    let x = this.root;

    while (x !== this.NIL) {
      y = x;
      const cmp = this.compare(key, x.key);
      if (cmp === 0) {
        x.value = value;
        return this;
      }
      x = cmp < 0 ? x.left : x.right;
    }

    const z = new RedBlackNode(key, value);
    z.left = z.right = this.NIL;
    z.parent = y;

    if (y === this.NIL) {
      this.root = z;
    } else if (this.compare(z.key, y.key) < 0) {
      y.left = z;
    } else {
      y.right = z;
    }

    this.size++;
    this._insertFixup(z);
    return this;
  }

  _insertFixup(z) {
    while (z.parent.color === RedBlackNode.RED) {
      if (z.parent === z.parent.parent.left) {
        const uncle = z.parent.parent.right;
        if (uncle.color === RedBlackNode.RED) {
          z.parent.color = RedBlackNode.BLACK;
          uncle.color = RedBlackNode.BLACK;
          z.parent.parent.color = RedBlackNode.RED;
          z = z.parent.parent;
        } else {
          if (z === z.parent.right) {
            z = z.parent;
            this._leftRotate(z);
          }
          z.parent.color = RedBlackNode.BLACK;
          z.parent.parent.color = RedBlackNode.RED;
          this._rightRotate(z.parent.parent);
        }
      } else {
        const uncle = z.parent.parent.left;
        if (uncle.color === RedBlackNode.RED) {
          z.parent.color = RedBlackNode.BLACK;
          uncle.color = RedBlackNode.BLACK;
          z.parent.parent.color = RedBlackNode.RED;
          z = z.parent.parent;
        } else {
          if (z === z.parent.left) {
            z = z.parent;
            this._rightRotate(z);
          }
          z.parent.color = RedBlackNode.BLACK;
          z.parent.parent.color = RedBlackNode.RED;
          this._leftRotate(z.parent.parent);
        }
      }
    }
    this.root.color = RedBlackNode.BLACK;
  }

  delete(key) {
    const z = this._searchNode(key);
    if (z === this.NIL) return false;

    let y = z;
    let yOriginalColor = y.color;
    let x;

    if (z.left === this.NIL) {
      x = z.right;
      this._transplant(z, z.right);
    } else if (z.right === this.NIL) {
      x = z.left;
      this._transplant(z, z.left);
    } else {
      y = this._treeMinimum(z.right);
      yOriginalColor = y.color;
      x = y.right;

      if (y.parent === z) {
        x.parent = y;
      } else {
        this._transplant(y, y.right);
        y.right = z.right;
        y.right.parent = y;
      }

      this._transplant(z, y);
      y.left = z.left;
      y.left.parent = y;
      y.color = z.color;
    }

    if (yOriginalColor === RedBlackNode.BLACK) {
      this._deleteFixup(x);
    }

    this.size--;
    return true;
  }

  _transplant(u, v) {
    if (u.parent === this.NIL) {
      this.root = v;
    } else if (u === u.parent.left) {
      u.parent.left = v;
    } else {
      u.parent.right = v;
    }
    v.parent = u.parent;
  }

  _treeMinimum(node) {
    while (node.left !== this.NIL) node = node.left;
    return node;
  }

  _deleteFixup(x) {
    while (x !== this.root && x.color === RedBlackNode.BLACK) {
      if (x === x.parent.left) {
        let w = x.parent.right;

        if (w.color === RedBlackNode.RED) {
          w.color = RedBlackNode.BLACK;
          x.parent.color = RedBlackNode.RED;
          this._leftRotate(x.parent);
          w = x.parent.right;
        }

        if (w.left.color === RedBlackNode.BLACK && w.right.color === RedBlackNode.BLACK) {
          w.color = RedBlackNode.RED;
          x = x.parent;
        } else {
          if (w.right.color === RedBlackNode.BLACK) {
            w.left.color = RedBlackNode.BLACK;
            w.color = RedBlackNode.RED;
            this._rightRotate(w);
            w = x.parent.right;
          }
          w.color = x.parent.color;
          x.parent.color = RedBlackNode.BLACK;
          w.right.color = RedBlackNode.BLACK;
          this._leftRotate(x.parent);
          x = this.root;
        }
      } else {
        let w = x.parent.left;

        if (w.color === RedBlackNode.RED) {
          w.color = RedBlackNode.BLACK;
          x.parent.color = RedBlackNode.RED;
          this._rightRotate(x.parent);
          w = x.parent.left;
        }

        if (w.right.color === RedBlackNode.BLACK && w.left.color === RedBlackNode.BLACK) {
          w.color = RedBlackNode.RED;
          x = x.parent;
        } else {
          if (w.left.color === RedBlackNode.BLACK) {
            w.right.color = RedBlackNode.BLACK;
            w.color = RedBlackNode.RED;
            this._leftRotate(w);
            w = x.parent.left;
          }
          w.color = x.parent.color;
          x.parent.color = RedBlackNode.BLACK;
          w.left.color = RedBlackNode.BLACK;
          this._rightRotate(x.parent);
          x = this.root;
        }
      }
    }
    x.color = RedBlackNode.BLACK;
  }

  inorder() {
    const result = [];
    const walk = (node) => {
      if (node === this.NIL) return;
      walk(node.left);
      result.push({ key: node.key, value: node.value });
      walk(node.right);
    };
    walk(this.root);
    return result;
  }

  isValid() {
    if (this.root.color !== RedBlackNode.BLACK) return false;

    const check = (node) => {
      if (node === this.NIL) return 1;

      if (node.color === RedBlackNode.RED) {
        if (node.left.color === RedBlackNode.RED || node.right.color === RedBlackNode.RED) {
          throw new Error(`Red-red violation at key ${node.key}`);
        }
      }

      const leftHeight = check(node.left);
      const rightHeight = check(node.right);

      if (leftHeight !== rightHeight) {
        throw new Error(`Black-height mismatch at key ${node.key}`);
      }

      return leftHeight + (node.color === RedBlackNode.BLACK ? 1 : 0);
    };

    try {
      check(this.root);
      return true;
    } catch (e) {
      console.error(e.message);
      return false;
    }
  }
}

class OrderedMap {
  constructor(entries, compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)) {
    this._compare = compare;
    this._tree = new RedBlackTree(compare);

    if (entries) {
      for (const [key, value] of entries) {
        this.set(key, value);
      }
    }
  }

  get size() {
    return this._tree.size;
  }

  set(key, value) {
    this._tree.insert(key, value);
    return this;
  }

  get(key) {
    return this._tree.search(key);
  }

  has(key) {
    return this._tree.has(key);
  }

  delete(key) {
    return this._tree.delete(key);
  }

  clear() {
    this._tree = new RedBlackTree(this._compare);
  }

  firstKey() {
    return this._tree.minimum();
  }

  lastKey() {
    return this._tree.maximum();
  }

  *_inorder() {
    const NIL = this._tree.NIL;
    const stack = [];
    let node = this._tree.root;

    while (stack.length > 0 || node !== NIL) {
      while (node !== NIL) {
        stack.push(node);
        node = node.left;
      }
      node = stack.pop();
      yield node;
      node = node.right;
    }
  }

  *keys() {
    for (const node of this._inorder()) yield node.key;
  }

  *values() {
    for (const node of this._inorder()) yield node.value;
  }

  *entries() {
    for (const node of this._inorder()) yield [node.key, node.value];
  }

  forEach(callback, thisArg) {
    for (const node of this._inorder()) {
      callback.call(thisArg, node.value, node.key, this);
    }
  }

  [Symbol.iterator]() {
    return this.entries();
  }

  get [Symbol.toStringTag]() {
    return "OrderedMap";
  }
}

class OrderedSet {
  constructor(items, compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)) {
    this._map = new OrderedMap(undefined, compare);

    if (items) {
      for (const item of items) {
        this.add(item);
      }
    }
  }

  get size() {
    return this._map.size;
  }

  add(item) {
    this._map.set(item, item);
    return this;
  }

  has(item) {
    return this._map.has(item);
  }

  delete(item) {
    return this._map.delete(item);
  }

  clear() {
    this._map.clear();
  }

  first() {
    return this._map.firstKey();
  }

  last() {
    return this._map.lastKey();
  }

  *values() {
    yield* this._map.keys();
  }

  keys() {
    return this.values();
  }

  *entries() {
    for (const item of this.values()) yield [item, item];
  }

  forEach(callback, thisArg) {
    for (const item of this.values()) {
      callback.call(thisArg, item, item, this);
    }
  }

  [Symbol.iterator]() {
    return this.values();
  }

  get [Symbol.toStringTag]() {
    return "OrderedSet";
  }
}

class Queue {
  constructor(items) {
    this._items = items ? [...items] : [];
    this._head = 0;
  }

  get size() {
    return this._items.length - this._head;
  }

  isEmpty() {
    return this.size === 0;
  }

  peek() {
    return this.isEmpty() ? undefined : this._items[this._head];
  }

  enqueue(item) {
    this._items.push(item);
    return this;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const item = this._items[this._head++];

    if (this._head > 1024 && this._head * 2 > this._items.length) {
      this._items = this._items.slice(this._head);
      this._head = 0;
    }

    return item;
  }

  push(item) {
    return this.enqueue(item);
  }

  pop() {
    return this.dequeue();
  }

  clear() {
    this._items = [];
    this._head = 0;
  }

  *[Symbol.iterator]() {
    for (let i = this._head; i < this._items.length; ++i) yield this._items[i];
  }

  get [Symbol.toStringTag]() {
    return "Queue";
  }
}

class PriorityQueue {
  constructor(items, compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)) {
    this._compare = compare;
    this._heap = [];

    if (items) {
      for (const item of items) {
        this.push(item);
      }
    }
  }

  get size() {
    return this._heap.length;
  }

  isEmpty() {
    return this._heap.length === 0;
  }

  peek() {
    return this._heap.length === 0 ? undefined : this._heap[0];
  }

  push(item) {
    this._heap.push(item);
    this._siftUp(this._heap.length - 1);
    return this;
  }

  pop() {
    const heap = this._heap;
    if (heap.length === 0) return undefined;

    const top = heap[0];
    const last = heap.pop();
    if (heap.length > 0) {
      heap[0] = last;
      this._siftDown(0);
    }
    return top;
  }

  clear() {
    this._heap.length = 0;
  }

  _siftUp(i) {
    const heap = this._heap;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this._compare(heap[i], heap[parent]) < 0) {
        [heap[i], heap[parent]] = [heap[parent], heap[i]];
        i = parent;
      } else {
        break;
      }
    }
  }

  _siftDown(i) {
    const heap = this._heap;
    const n = heap.length;
    while (true) {
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      let smallest = i;

      if (left < n && this._compare(heap[left], heap[smallest]) < 0) smallest = left;
      if (right < n && this._compare(heap[right], heap[smallest]) < 0) smallest = right;
      if (smallest === i) break;

      [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
      i = smallest;
    }
  }

  toSortedArray() {
    const clone = new PriorityQueue(this._heap, this._compare);
    const result = [];
    while (!clone.isEmpty()) result.push(clone.pop());
    return result;
  }

  [Symbol.iterator]() {
    return this.toSortedArray()[Symbol.iterator]();
  }

  get [Symbol.toStringTag]() {
    return "PriorityQueue";
  }
}

class SumAreaTable {
  constructor(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    this.prefix = Array.from({ length: rows + 1 }, () => Array(cols + 1).fill(0));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        this.prefix[r + 1][c + 1] =
          grid[r][c] + this.prefix[r][c + 1] + this.prefix[r + 1][c] - this.prefix[r][c];
      }
    }
  }

  /**
   * (r1, c1) is top left corner
   * (r2, c2) is bottom right corner
   *
   * to determine the sum of a rectangle that is a rows by b columns I actually want the following:
   *
   * if (i - a + 1 >= 0 && j - b + 1 >= 0) // calculate that (r1, c1) is a valid coordinate
   *   ans = table.query(i - a + 1, j - b + 1, i, j);
   */
  query(r1, c1, r2, c2) {
    r1++;
    c1++;
    r2++;
    c2++;

    return (
      this.prefix[r2][c2] -
      this.prefix[r1 - 1][c2] -
      this.prefix[r2][c1 - 1] +
      this.prefix[r1 - 1][c1 - 1]
    );
  }
}

const nonDecreasing = (a, b) => {
  if (Array.isArray(a) && Array.isArray(b)) {
    for (let i = 0; i < a.length; ++i) {
      const cmp = nonDecreasing(a[i], b[i]);
      if (cmp !== 0) return cmp;
    }
    return 0;
  }
  return a < b ? -1 : a > b ? 1 : 0;
};

const nonIncreasing = (a, b) => {
  if (Array.isArray(a) && Array.isArray(b)) {
    for (let i = 0; i < a.length; ++i) {
      const cmp = nonIncreasing(a[i], b[i]);
      if (cmp !== 0) return cmp;
    }
    return 0;
  }
  return a < b ? 1 : a > b ? -1 : 0;
};

const isBigInt = (n) => typeof n === "bigint";

const getFactors = (n) => {
  const zero = isBigInt(n) ? 0n : 0;
  const one = isBigInt(n) ? 1n : 1;
  const factors = [];
  for (let i = one; i * i <= n; ++i) {
    if (n % i === zero) {
      factors.push(i);
      if (i !== n / i) factors.push(n / i);
    }
  }
  return factors.sort(nonDecreasing);
};

const isPrime = (n) => {
  const zero = isBigInt(n) ? 0n : 0;
  const two = isBigInt(n) ? 2n : 2;
  const three = isBigInt(n) ? 3n : 3;

  if (n < two) return false;
  if (n === two) return true;
  if (n % two === zero) return false;

  for (let i = three; i * i <= n; i += two) {
    if (n % i === zero) return false;
  }
  return true;
};

// primes up to and including n
const primesUpTo = (n) => {
  const limit = isBigInt(n) ? Number(n) : n;
  const isComposite = new Uint8Array(limit + 1);
  const primes = [];

  for (let i = 2; i <= limit; ++i) {
    if (isComposite[i]) continue;
    primes.push(i);
    for (let j = i * i; j <= limit; j += i) isComposite[j] = 1;
  }

  return isBigInt(n) ? primes.map(BigInt) : primes;
};

const gcd = (a, b) => {
  const zero = isBigInt(a) ? 0n : 0;
  if (a < zero) a = -a;
  if (b < zero) b = -b;
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
};

const lcm = (a, b) => (a / gcd(a, b)) * b;

const floor = (a, b) => (isBigInt(a) ? a / b : Math.floor(a / b));

const ceil = (a, b) => (isBigInt(a) ? a / b : Math.ceil(a / b));

const abs = (a) => {
  if (a === -0) return 0;
  return a < (isBigInt(a) ? 0n : 0) ? -a : a;
};

const min = (...args) => {
  let ans = args[0];
  for (let i = 1; i < args.length; ++i) {
    if (args[i] < ans) {
      ans = args[i];
    }
  }
  return ans;
};

const max = (...args) => {
  let ans = args[0];
  for (let i = 1; i < args.length; ++i) {
    if (args[i] > ans) {
      ans = args[i];
    }
  }
  return ans;
};

// minimum excluded non-negative integer; mex(a) is always in [0, a.length]
const mex = (a) => {
  const isBig = a.length > 0 && isBigInt(a[0]);
  const n = a.length;

  const seen = new Array(n + 1).fill(false);
  for (const x of a) {
    const i = isBig ? Number(x) : x;
    if (i >= 0 && i <= n) seen[i] = true;
  }

  let m = 0;
  while (seen[m]) ++m;
  return isBig ? BigInt(m) : m;
};

// integers in range [a, b] divisible by x
const countDivisibleBy = (a, b, x) => floor(b, x) - floor(a - (isBigInt(a) ? 1n : 1), x);

// sum of integers in range [start, end]
const sumRange = (start, end) => {
  const one = isBigInt(start) ? 1n : 1;
  const two = isBigInt(start) ? 2n : 2;
  return ((start + end) * (end - start + one)) / two;
};

const permutations = function* (a) {
  const dfs = function* (i) {
    if (i === a.length) {
      yield [...a];
      return;
    }

    for (let j = i; j < a.length; j++) {
      [a[i], a[j]] = [a[j], a[i]];

      yield* dfs(i + 1);

      [a[i], a[j]] = [a[j], a[i]];
    }
  };

  yield* dfs(0);
};

// returns null if condition cannot be met
// fn should use >= or <= not ===
const leftMost = (a, left, right, fn) => {
  let index = null;

  while (left <= right) {
    const mid = left + floor(right - left, 2);
    if (fn(a[mid])) {
      index = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return index;
};

// returns null if condition cannot be met
// fn should use >= or <= not ===
const rightMost = (a, left, right, fn) => {
  let index = null;

  while (left <= right) {
    const mid = left + floor(right - left, 2);
    if (fn(a[mid])) {
      index = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return index;
};

const rl = require("readline").createInterface({
  input: process.stdin,
  output: process.stdout
});

const it = rl[Symbol.asyncIterator]();

const nextLine = () => it.next().then(({ value }) => value.trim() || nextLine());

const getStr = () => nextLine();

const getNum = () => nextLine().then(Number);

const getInt = () => nextLine().then(BigInt);

const getNums = () => nextLine().then((line) => line.split(/\s+/).map(Number));

const getInts = () => nextLine().then((line) => line.split(/\s+/).map(BigInt));

const print = (s) => process.stdout.write(`${s}\n`);

(async () => {
  const t = await getNum();

  for (let i = 1; i <= t; ++i) await solve();

  rl.close();
})();
