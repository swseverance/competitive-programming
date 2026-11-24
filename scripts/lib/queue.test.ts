import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nonDecreasing, nonIncreasing } from "./compare";
import { PriorityQueue, Queue } from "./queue";
import { makeRandom } from "./test-utils";

describe("Queue", () => {
  it("starts empty", () => {
    const q = new Queue<number>();
    assert.equal(q.size, 0);
    assert.equal(q.isEmpty(), true);
    assert.equal(q.peek(), undefined);
    assert.equal(q.dequeue(), undefined);
  });

  it("returns items in the order they were added", () => {
    const q = new Queue<number>();
    q.enqueue(1).enqueue(2).enqueue(3);
    assert.equal(q.size, 3);
    assert.equal(q.dequeue(), 1);
    assert.equal(q.dequeue(), 2);
    assert.equal(q.size, 1);
    assert.equal(q.dequeue(), 3);
    assert.equal(q.isEmpty(), true);
  });

  it("peeks without removing", () => {
    const q = new Queue(["a", "b"]);
    assert.equal(q.peek(), "a");
    assert.equal(q.size, 2);
  });

  it("offers push and pop as the same first-in first-out operations", () => {
    const q = new Queue<number>();
    q.push(1).push(2);
    assert.equal(q.pop(), 1);
    assert.equal(q.pop(), 2);
    assert.equal(q.pop(), undefined);
  });

  it("copies the items it is built from", () => {
    const source = [1, 2, 3];
    const q = new Queue(source);
    q.dequeue();
    assert.deepEqual(source, [1, 2, 3]);
    assert.deepEqual([...q], [2, 3]);
  });

  it("iterates over the remaining items without removing them", () => {
    const q = new Queue([1, 2, 3, 4]);
    q.dequeue();
    assert.deepEqual([...q], [2, 3, 4]);
    assert.equal(q.size, 3);
  });

  it("clears", () => {
    const q = new Queue([1, 2, 3]);
    q.dequeue();
    q.clear();
    assert.equal(q.size, 0);
    assert.equal(q.peek(), undefined);
    q.enqueue(9);
    assert.equal(q.dequeue(), 9);
  });

  it("keeps its order after dropping consumed items internally", () => {
    const q = new Queue<number>();
    for (let i = 0; i < 5000; ++i) q.enqueue(i);
    for (let i = 0; i < 4000; ++i) assert.equal(q.dequeue(), i);
    assert.equal(q.size, 1000);
    assert.equal(q.peek(), 4000);
    q.enqueue(5000);
    assert.deepEqual(
      [...q],
      Array.from({ length: 1001 }, (_, i) => 4000 + i)
    );
  });

  it("matches a plain array under random pushes and pops", () => {
    const random = makeRandom(11);
    const q = new Queue<number>();
    const reference: number[] = [];

    for (let step = 0; step < 20_000; ++step) {
      if (random.int(0, 2) > 0) {
        q.enqueue(step);
        reference.push(step);
      } else {
        assert.equal(q.dequeue(), reference.shift());
      }
      assert.equal(q.size, reference.length);
      assert.equal(q.peek(), reference[0]);
    }
  });

  it("names itself", () => {
    assert.equal(String(new Queue()), "[object Queue]");
  });
});

describe("PriorityQueue", () => {
  it("starts empty", () => {
    const pq = new PriorityQueue<number>();
    assert.equal(pq.size, 0);
    assert.equal(pq.isEmpty(), true);
    assert.equal(pq.peek(), undefined);
    assert.equal(pq.pop(), undefined);
  });

  it("pops the smallest item first by default", () => {
    const pq = new PriorityQueue([5, 1, 4, 2, 3]);
    assert.equal(pq.size, 5);
    assert.equal(pq.peek(), 1);
    assert.deepEqual([pq.pop(), pq.pop(), pq.pop(), pq.pop(), pq.pop()], [1, 2, 3, 4, 5]);
    assert.equal(pq.isEmpty(), true);
  });

  it("keeps duplicates", () => {
    const pq = new PriorityQueue([2, 1, 2, 1]);
    assert.deepEqual(pq.toSortedArray(), [1, 1, 2, 2]);
  });

  it("pops the largest first with a reversed comparator", () => {
    const pq = new PriorityQueue([5, 1, 4], nonIncreasing);
    pq.push(9).push(0);
    assert.deepEqual([pq.pop(), pq.pop(), pq.pop()], [9, 5, 4]);
  });

  it("orders pairs with an array comparator", () => {
    const pq = new PriorityQueue<number[]>(null, nonDecreasing);
    pq.push([2, 1]).push([1, 9]).push([1, 3]);
    assert.deepEqual(pq.pop(), [1, 3]);
    assert.deepEqual(pq.pop(), [1, 9]);
    assert.deepEqual(pq.pop(), [2, 1]);
  });

  it("lists its items in order without removing them", () => {
    const pq = new PriorityQueue([3, 1, 2]);
    assert.deepEqual(pq.toSortedArray(), [1, 2, 3]);
    assert.deepEqual([...pq], [1, 2, 3]);
    assert.equal(pq.size, 3);
  });

  it("clears", () => {
    const pq = new PriorityQueue([3, 1, 2]);
    pq.clear();
    assert.equal(pq.size, 0);
    assert.equal(pq.pop(), undefined);
    pq.push(7);
    assert.equal(pq.peek(), 7);
  });

  it("matches a sorted array under random pushes and pops", () => {
    const random = makeRandom(13);
    const pq = new PriorityQueue<number>();
    const reference: number[] = [];

    for (let step = 0; step < 5000; ++step) {
      if (random.int(0, 2) > 0) {
        const value = random.int(-50, 50);
        pq.push(value);
        reference.push(value);
        reference.sort((x, y) => x - y);
      } else {
        assert.equal(pq.pop(), reference.shift());
      }
      assert.equal(pq.size, reference.length);
      assert.equal(pq.peek(), reference[0]);
    }
  });

  it("names itself", () => {
    assert.equal(String(new PriorityQueue()), "[object PriorityQueue]");
  });
});
