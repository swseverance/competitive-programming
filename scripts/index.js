const RED = 0;
const BLACK = 1;

class RedBlackNode {
  constructor(key, value = key) {
    this.key = key;
    this.value = value;
    this.color = RED; // new nodes are always inserted as RED
    this.parent = null;
    this.left = null;
    this.right = null;
  }
}

class RedBlackTree {
  constructor(compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0)) {
    this.NIL = new RedBlackNode(null, null);
    this.NIL.color = BLACK;
    this.NIL.left = this.NIL.right = this.NIL.parent = this.NIL;

    this.root = this.NIL;
    this.size = 0;
    this.compare = compare;
  }

  // ---------------------------------------------------------------------
  // Basic queries
  // ---------------------------------------------------------------------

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

  // ---------------------------------------------------------------------
  // Rotations
  // ---------------------------------------------------------------------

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

  // ---------------------------------------------------------------------
  // Insertion
  // ---------------------------------------------------------------------

  insert(key, value = key) {
    let y = this.NIL;
    let x = this.root;

    // Standard BST insert, but if key already exists just update value.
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
    while (z.parent.color === RED) {
      if (z.parent === z.parent.parent.left) {
        const uncle = z.parent.parent.right;
        if (uncle.color === RED) {
          // Case 1: uncle is red -> recolor and move up
          z.parent.color = BLACK;
          uncle.color = BLACK;
          z.parent.parent.color = RED;
          z = z.parent.parent;
        } else {
          if (z === z.parent.right) {
            // Case 2: uncle black, z is a right child -> rotate to case 3
            z = z.parent;
            this._leftRotate(z);
          }
          // Case 3: uncle black, z is a left child
          z.parent.color = BLACK;
          z.parent.parent.color = RED;
          this._rightRotate(z.parent.parent);
        }
      } else {
        // Mirror image of the above (parent is a right child)
        const uncle = z.parent.parent.left;
        if (uncle.color === RED) {
          z.parent.color = BLACK;
          uncle.color = BLACK;
          z.parent.parent.color = RED;
          z = z.parent.parent;
        } else {
          if (z === z.parent.left) {
            z = z.parent;
            this._rightRotate(z);
          }
          z.parent.color = BLACK;
          z.parent.parent.color = RED;
          this._leftRotate(z.parent.parent);
        }
      }
    }
    this.root.color = BLACK;
  }

  // ---------------------------------------------------------------------
  // Deletion
  // ---------------------------------------------------------------------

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

    if (yOriginalColor === BLACK) {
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
    while (x !== this.root && x.color === BLACK) {
      if (x === x.parent.left) {
        let w = x.parent.right;

        if (w.color === RED) {
          // Case 1: sibling is red
          w.color = BLACK;
          x.parent.color = RED;
          this._leftRotate(x.parent);
          w = x.parent.right;
        }

        if (w.left.color === BLACK && w.right.color === BLACK) {
          // Case 2: both of sibling's children are black
          w.color = RED;
          x = x.parent;
        } else {
          if (w.right.color === BLACK) {
            // Case 3: sibling's right child is black
            w.left.color = BLACK;
            w.color = RED;
            this._rightRotate(w);
            w = x.parent.right;
          }
          // Case 4: sibling's right child is red
          w.color = x.parent.color;
          x.parent.color = BLACK;
          w.right.color = BLACK;
          this._leftRotate(x.parent);
          x = this.root;
        }
      } else {
        // Mirror image (x is a right child)
        let w = x.parent.left;

        if (w.color === RED) {
          w.color = BLACK;
          x.parent.color = RED;
          this._rightRotate(x.parent);
          w = x.parent.left;
        }

        if (w.right.color === BLACK && w.left.color === BLACK) {
          w.color = RED;
          x = x.parent;
        } else {
          if (w.left.color === BLACK) {
            w.right.color = BLACK;
            w.color = RED;
            this._leftRotate(w);
            w = x.parent.left;
          }
          w.color = x.parent.color;
          x.parent.color = BLACK;
          w.left.color = BLACK;
          this._rightRotate(x.parent);
          x = this.root;
        }
      }
    }
    x.color = BLACK;
  }

  // ---------------------------------------------------------------------
  // Traversals
  // ---------------------------------------------------------------------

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

  // ---------------------------------------------------------------------
  // Validation (useful for testing that invariants hold)
  // ---------------------------------------------------------------------

  isValid() {
    if (this.root.color !== BLACK) return false;

    const check = (node) => {
      if (node === this.NIL) return 1; // black-height contribution of NIL

      if (node.color === RED) {
        if (node.left.color === RED || node.right.color === RED) {
          throw new Error(`Red-red violation at key ${node.key}`);
        }
      }

      const leftHeight = check(node.left);
      const rightHeight = check(node.right);

      if (leftHeight !== rightHeight) {
        throw new Error(`Black-height mismatch at key ${node.key}`);
      }

      return leftHeight + (node.color === BLACK ? 1 : 0);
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

// ===========================================================================
// OrderedMap - a Map-like structure that keeps keys in sorted order,
// backed by a RedBlackTree.
// ===========================================================================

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

// ===========================================================================
// OrderedSet - a Set-like structure that keeps values in sorted order,
// backed by an OrderedMap (RedBlackTree).
// ===========================================================================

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

// ===========================================================================
// Queue - a FIFO queue backed by an array with a head pointer, so dequeue
// stays O(1) amortized (unlike Array#shift, which is O(n)). Good for BFS,
// sliding windows, etc.
// ===========================================================================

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

    // Compact once the consumed prefix dominates, so _items doesn't grow
    // unboundedly for a long-lived queue.
    if (this._head > 1024 && this._head * 2 > this._items.length) {
      this._items = this._items.slice(this._head);
      this._head = 0;
    }

    return item;
  }

  // Aliases so this reads naturally at either call site (push/pop or
  // enqueue/dequeue).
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

// ===========================================================================
// PriorityQueue - a binary min-heap (by default) offering O(log n) push/pop
// and O(1) peek. Pass a comparator to change ordering (e.g. for a max-heap).
// ===========================================================================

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

  // Drains a clone in priority order. Does not mutate this queue.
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

const nonDecreasing = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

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

// integers in the inclusive range [a, b] divisible by x
const countDivisibleBy = (a, b, x) => floor(b, x) - floor(a - (isBigInt(a) ? 1n : 1), x);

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

const solve = async () => {
  
};

(async () => {
  const numTests = await getNum();

  for (let i = 0; i < numTests; ++i) await solve();

  rl.close();
})();
