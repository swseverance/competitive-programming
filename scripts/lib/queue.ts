import { type Comparator, defaultCompare } from "./compare";

export class Queue<T> {
  private _items: T[];
  private _head = 0;

  constructor(items?: Iterable<T>) {
    this._items = items ? [...items] : [];
  }

  get size() {
    return this._items.length - this._head;
  }

  isEmpty() {
    return this.size === 0;
  }

  peek(): T | undefined {
    return this.isEmpty() ? undefined : this._items[this._head];
  }

  enqueue(item: T) {
    this._items.push(item);
    return this;
  }

  dequeue(): T | undefined {
    if (this.isEmpty()) return undefined;
    const item = this._items[this._head++];

    if (this._head > 1024 && this._head * 2 > this._items.length) {
      this._items = this._items.slice(this._head);
      this._head = 0;
    }

    return item;
  }

  push(item: T) {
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

export class PriorityQueue<T> {
  private _compare: Comparator<T>;
  private _heap: T[] = [];

  constructor(items?: Iterable<T> | null, compare: Comparator<T> = defaultCompare) {
    this._compare = compare;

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

  peek(): T | undefined {
    return this._heap.length === 0 ? undefined : this._heap[0];
  }

  push(item: T) {
    this._heap.push(item);
    this._siftUp(this._heap.length - 1);
    return this;
  }

  pop(): T | undefined {
    const heap = this._heap;
    if (heap.length === 0) return undefined;

    const top = heap[0];
    const last = heap.pop()!;
    if (heap.length > 0) {
      heap[0] = last;
      this._siftDown(0);
    }
    return top;
  }

  clear() {
    this._heap.length = 0;
  }

  private _siftUp(i: number) {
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

  private _siftDown(i: number) {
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

  toSortedArray(): T[] {
    const clone = new PriorityQueue(this._heap, this._compare);
    const result: T[] = [];
    while (!clone.isEmpty()) result.push(clone.pop()!);
    return result;
  }

  [Symbol.iterator]() {
    return this.toSortedArray()[Symbol.iterator]();
  }

  get [Symbol.toStringTag]() {
    return "PriorityQueue";
  }
}
