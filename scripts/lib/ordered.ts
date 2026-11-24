import { type Comparator, defaultCompare } from "./compare";

class RedBlackNode<K, V> {
  static RED = 0;
  static BLACK = 1;

  key: K;
  value: V;
  color = RedBlackNode.RED;
  // every link starts out pointing at the node itself; the tree replaces them with real nodes or its NIL sentinel
  parent: RedBlackNode<K, V> = this;
  left: RedBlackNode<K, V> = this;
  right: RedBlackNode<K, V> = this;

  constructor(key: K, value: V) {
    this.key = key;
    this.value = value;
  }
}

export class RedBlackTree<K, V = K> {
  NIL: RedBlackNode<K, V>;
  root: RedBlackNode<K, V>;
  size = 0;
  compare: Comparator<K>;

  constructor(compare: Comparator<K> = defaultCompare) {
    // sentinel leaf: its key and value are never read
    this.NIL = new RedBlackNode<K, V>(null as K, null as V);
    this.NIL.color = RedBlackNode.BLACK;

    this.root = this.NIL;
    this.compare = compare;
  }

  isEmpty() {
    return this.root === this.NIL;
  }

  search(key: K): V | undefined {
    let node = this._searchNode(key);
    return node === this.NIL ? undefined : node.value;
  }

  has(key: K) {
    return this._searchNode(key) !== this.NIL;
  }

  _searchNode(key: K) {
    let node = this.root;
    while (node !== this.NIL) {
      const cmp = this.compare(key, node.key);
      if (cmp === 0) return node;
      node = cmp < 0 ? node.left : node.right;
    }
    return this.NIL;
  }

  minimum(node = this.root): K | undefined {
    if (node === this.NIL) return undefined;
    while (node.left !== this.NIL) node = node.left;
    return node.key;
  }

  maximum(node = this.root): K | undefined {
    if (node === this.NIL) return undefined;
    while (node.right !== this.NIL) node = node.right;
    return node.key;
  }

  _leftRotate(x: RedBlackNode<K, V>) {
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

  _rightRotate(x: RedBlackNode<K, V>) {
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

  insert(key: K, value: V = key as unknown as V) {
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

  _insertFixup(z: RedBlackNode<K, V>) {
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

  delete(key: K) {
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

  _transplant(u: RedBlackNode<K, V>, v: RedBlackNode<K, V>) {
    if (u.parent === this.NIL) {
      this.root = v;
    } else if (u === u.parent.left) {
      u.parent.left = v;
    } else {
      u.parent.right = v;
    }
    v.parent = u.parent;
  }

  _treeMinimum(node: RedBlackNode<K, V>) {
    while (node.left !== this.NIL) node = node.left;
    return node;
  }

  _deleteFixup(x: RedBlackNode<K, V>) {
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
    const result: { key: K; value: V }[] = [];
    const walk = (node: RedBlackNode<K, V>) => {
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

    const check = (node: RedBlackNode<K, V>): number => {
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
      console.error((e as Error).message);
      return false;
    }
  }
}

export class OrderedMap<K, V> {
  private _compare: Comparator<K>;
  private _tree: RedBlackTree<K, V>;

  constructor(entries?: Iterable<[K, V]> | null, compare: Comparator<K> = defaultCompare) {
    this._compare = compare;
    this._tree = new RedBlackTree<K, V>(compare);

    if (entries) {
      for (const [key, value] of entries) {
        this.set(key, value);
      }
    }
  }

  get size() {
    return this._tree.size;
  }

  set(key: K, value: V) {
    this._tree.insert(key, value);
    return this;
  }

  get(key: K) {
    return this._tree.search(key);
  }

  has(key: K) {
    return this._tree.has(key);
  }

  delete(key: K) {
    return this._tree.delete(key);
  }

  clear() {
    this._tree = new RedBlackTree<K, V>(this._compare);
  }

  firstKey() {
    return this._tree.minimum();
  }

  lastKey() {
    return this._tree.maximum();
  }

  private *_inorder() {
    const NIL = this._tree.NIL;
    const stack: RedBlackNode<K, V>[] = [];
    let node = this._tree.root;

    while (stack.length > 0 || node !== NIL) {
      while (node !== NIL) {
        stack.push(node);
        node = node.left;
      }
      node = stack.pop()!;
      yield node;
      node = node.right;
    }
  }

  *keys(): Generator<K> {
    for (const node of this._inorder()) yield node.key;
  }

  *values(): Generator<V> {
    for (const node of this._inorder()) yield node.value;
  }

  *entries(): Generator<[K, V]> {
    for (const node of this._inorder()) yield [node.key, node.value];
  }

  forEach(callback: (value: V, key: K, map: OrderedMap<K, V>) => void, thisArg?: unknown) {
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

export class OrderedSet<T> {
  private _map: OrderedMap<T, T>;

  constructor(items?: Iterable<T> | null, compare: Comparator<T> = defaultCompare) {
    this._map = new OrderedMap<T, T>(undefined, compare);

    if (items) {
      for (const item of items) {
        this.add(item);
      }
    }
  }

  get size() {
    return this._map.size;
  }

  add(item: T) {
    this._map.set(item, item);
    return this;
  }

  has(item: T) {
    return this._map.has(item);
  }

  delete(item: T) {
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

  *values(): Generator<T> {
    yield* this._map.keys();
  }

  keys() {
    return this.values();
  }

  *entries(): Generator<[T, T]> {
    for (const item of this.values()) yield [item, item];
  }

  forEach(callback: (value: T, key: T, set: OrderedSet<T>) => void, thisArg?: unknown) {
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
