import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { nonDecreasing, nonIncreasing } from "./compare";
import { OrderedMap, OrderedSet, RedBlackTree } from "./ordered";
import { makeRandom } from "./test-utils";

describe("RedBlackTree", () => {
  it("starts empty", () => {
    const tree = new RedBlackTree<number>();
    assert.equal(tree.size, 0);
    assert.equal(tree.isEmpty(), true);
    assert.equal(tree.minimum(), undefined);
    assert.equal(tree.maximum(), undefined);
    assert.equal(tree.search(1), undefined);
    assert.equal(tree.has(1), false);
    assert.equal(tree.delete(1), false);
    assert.equal(tree.isValid(), true);
  });

  it("stores keys and finds them again", () => {
    const tree = new RedBlackTree<number, string>();
    tree.insert(2, "two").insert(1, "one").insert(3, "three");
    assert.equal(tree.size, 3);
    assert.equal(tree.isEmpty(), false);
    assert.equal(tree.search(1), "one");
    assert.equal(tree.search(3), "three");
    assert.equal(tree.has(2), true);
    assert.equal(tree.has(4), false);
  });

  it("uses the key as the value when no value is given", () => {
    const tree = new RedBlackTree<number>();
    tree.insert(5);
    assert.equal(tree.search(5), 5);
  });

  it("replaces the value when a key is inserted again", () => {
    const tree = new RedBlackTree<number, string>();
    tree.insert(1, "old").insert(1, "new");
    assert.equal(tree.size, 1);
    assert.equal(tree.search(1), "new");
  });

  it("tracks the smallest and largest key", () => {
    const tree = new RedBlackTree<number>();
    for (const key of [5, 3, 8, 1, 9, 4]) tree.insert(key);
    assert.equal(tree.minimum(), 1);
    assert.equal(tree.maximum(), 9);
    tree.delete(1);
    tree.delete(9);
    assert.equal(tree.minimum(), 3);
    assert.equal(tree.maximum(), 8);
  });

  it("deletes keys and reports whether they were there", () => {
    const tree = new RedBlackTree<number>();
    for (const key of [5, 3, 8]) tree.insert(key);
    assert.equal(tree.delete(3), true);
    assert.equal(tree.delete(3), false);
    assert.equal(tree.size, 2);
    assert.equal(tree.has(3), false);
  });

  it("lists entries in key order", () => {
    const tree = new RedBlackTree<number, string>();
    tree.insert(3, "c").insert(1, "a").insert(2, "b");
    assert.deepEqual(tree.inorder(), [
      { key: 1, value: "a" },
      { key: 2, value: "b" },
      { key: 3, value: "c" }
    ]);
  });

  it("follows a custom comparator", () => {
    const tree = new RedBlackTree<number>(nonIncreasing);
    for (const key of [1, 3, 2]) tree.insert(key);
    assert.deepEqual(
      tree.inorder().map((entry) => entry.key),
      [3, 2, 1]
    );
    assert.equal(tree.minimum(), 3);
  });

  it("stays balanced when keys arrive already sorted", () => {
    const tree = new RedBlackTree<number>();
    for (let key = 0; key < 2000; ++key) tree.insert(key);
    assert.equal(tree.isValid(), true);

    let height = 0;
    const walk = (node: typeof tree.root, depth: number) => {
      if (node === tree.NIL) return;
      height = Math.max(height, depth);
      walk(node.left, depth + 1);
      walk(node.right, depth + 1);
    };
    walk(tree.root, 1);

    // a red-black tree is never taller than 2 * log2(n + 1)
    assert.ok(height <= 2 * Math.log2(2001), `height was ${height}`);
  });

  it("notices a broken tree", () => {
    const tree = new RedBlackTree<number>();
    for (const key of [1, 2, 3]) tree.insert(key);
    tree.root.color = 0;
    assert.equal(tree.isValid(), false);
  });

  it("matches a sorted reference and stays valid under random inserts and deletes", () => {
    const random = makeRandom(3);
    const tree = new RedBlackTree<number, number>();
    const reference = new Map<number, number>();

    for (let step = 0; step < 6000; ++step) {
      const key = random.int(0, 200);
      if (random.int(0, 2) > 0) {
        tree.insert(key, step);
        reference.set(key, step);
      } else {
        assert.equal(tree.delete(key), reference.delete(key));
      }

      assert.equal(tree.size, reference.size);
      assert.equal(tree.search(key), reference.get(key));
      if (step % 50 === 0) assert.equal(tree.isValid(), true, `invalid after step ${step}`);
    }

    const expected = [...reference].sort((x, y) => x[0] - y[0]).map(([key, value]) => ({ key, value }));
    assert.deepEqual(tree.inorder(), expected);
    assert.equal(tree.isValid(), true);

    for (const key of reference.keys()) assert.equal(tree.delete(key), true);
    assert.equal(tree.isEmpty(), true);
    assert.equal(tree.isValid(), true);
  });
});

describe("OrderedMap", () => {
  it("starts empty", () => {
    const map = new OrderedMap<number, string>();
    assert.equal(map.size, 0);
    assert.equal(map.get(1), undefined);
    assert.equal(map.has(1), false);
    assert.equal(map.firstKey(), undefined);
    assert.equal(map.lastKey(), undefined);
    assert.deepEqual([...map], []);
  });

  it("can be built from entries", () => {
    const map = new OrderedMap([
      [2, "b"],
      [1, "a"]
    ]);
    assert.equal(map.size, 2);
    assert.equal(map.get(1), "a");
    assert.equal(map.get(2), "b");
  });

  it("sets, gets, checks and deletes", () => {
    const map = new OrderedMap<string, number>();
    map.set("x", 1).set("y", 2);
    assert.equal(map.get("x"), 1);
    assert.equal(map.has("y"), true);
    assert.equal(map.has("z"), false);
    assert.equal(map.delete("x"), true);
    assert.equal(map.delete("x"), false);
    assert.equal(map.size, 1);
  });

  it("overwrites the value of an existing key", () => {
    const map = new OrderedMap<number, string>();
    map.set(1, "old").set(1, "new");
    assert.equal(map.size, 1);
    assert.equal(map.get(1), "new");
  });

  it("can store undefined-like values and still report the key as present", () => {
    const map = new OrderedMap<number, number>();
    map.set(1, 0);
    assert.equal(map.get(1), 0);
    assert.equal(map.has(1), true);
  });

  it("reports the first and last key", () => {
    const map = new OrderedMap<number, string>();
    for (const key of [5, 1, 9, 3]) map.set(key, String(key));
    assert.equal(map.firstKey(), 1);
    assert.equal(map.lastKey(), 9);
  });

  it("iterates in key order, however the keys were added", () => {
    const map = new OrderedMap<number, string>();
    map.set(3, "c").set(1, "a").set(2, "b");
    assert.deepEqual([...map.keys()], [1, 2, 3]);
    assert.deepEqual([...map.values()], ["a", "b", "c"]);
    assert.deepEqual([...map.entries()], [
      [1, "a"],
      [2, "b"],
      [3, "c"]
    ]);
    assert.deepEqual([...map], [...map.entries()]);
  });

  it("calls forEach with value, key and map, in key order", () => {
    const map = new OrderedMap([
      [2, "b"],
      [1, "a"]
    ]);
    const seen: [string, number][] = [];
    map.forEach((value, key, self) => {
      assert.equal(self, map);
      seen.push([value, key]);
    });
    assert.deepEqual(seen, [
      ["a", 1],
      ["b", 2]
    ]);
  });

  it("passes thisArg to the forEach callback", () => {
    const map = new OrderedMap([[1, "a"]]);
    const collected: string[] = [];
    map.forEach(function (this: string[], value) {
      this.push(value);
    }, collected);
    assert.deepEqual(collected, ["a"]);
  });

  it("clears and keeps its comparator", () => {
    const map = new OrderedMap<number, number>(null, nonIncreasing);
    map.set(1, 1).set(2, 2);
    map.clear();
    assert.equal(map.size, 0);
    map.set(1, 1).set(3, 3).set(2, 2);
    assert.deepEqual([...map.keys()], [3, 2, 1]);
  });

  it("orders pair keys with an array comparator", () => {
    const map = new OrderedMap<number[], string>(null, nonDecreasing);
    map.set([2, 1], "c").set([1, 5], "b").set([1, 2], "a");
    assert.deepEqual([...map.values()], ["a", "b", "c"]);
    assert.equal(map.get([1, 5]), "b");
    assert.equal(map.has([1, 6]), false);
    assert.deepEqual(map.firstKey(), [1, 2]);
  });

  it("matches a sorted built-in Map under random operations", () => {
    const random = makeRandom(5);
    const map = new OrderedMap<number, number>();
    const reference = new Map<number, number>();

    for (let step = 0; step < 6000; ++step) {
      const key = random.int(-60, 60);
      const action = random.int(0, 3);

      if (action < 2) {
        map.set(key, step);
        reference.set(key, step);
      } else if (action === 2) {
        assert.equal(map.delete(key), reference.delete(key));
      } else {
        assert.equal(map.get(key), reference.get(key));
        assert.equal(map.has(key), reference.has(key));
      }

      assert.equal(map.size, reference.size);
    }

    const sorted = [...reference].sort((x, y) => x[0] - y[0]);
    assert.deepEqual([...map], sorted);
    assert.equal(map.firstKey(), sorted[0][0]);
    assert.equal(map.lastKey(), sorted[sorted.length - 1][0]);
  });

  it("names itself", () => {
    assert.equal(String(new OrderedMap()), "[object OrderedMap]");
  });
});

describe("OrderedSet", () => {
  it("starts empty", () => {
    const set = new OrderedSet<number>();
    assert.equal(set.size, 0);
    assert.equal(set.has(1), false);
    assert.equal(set.first(), undefined);
    assert.equal(set.last(), undefined);
    assert.deepEqual([...set], []);
  });

  it("can be built from items and drops duplicates", () => {
    const set = new OrderedSet([3, 1, 3, 2, 1]);
    assert.equal(set.size, 3);
    assert.deepEqual([...set], [1, 2, 3]);
  });

  it("adds, checks and deletes", () => {
    const set = new OrderedSet<number>();
    set.add(2).add(1).add(2);
    assert.equal(set.size, 2);
    assert.equal(set.has(1), true);
    assert.equal(set.has(3), false);
    assert.equal(set.delete(1), true);
    assert.equal(set.delete(1), false);
    assert.deepEqual([...set], [2]);
  });

  it("reports the first and last item", () => {
    const set = new OrderedSet([5, 1, 9, 3]);
    assert.equal(set.first(), 1);
    assert.equal(set.last(), 9);
    set.delete(1);
    set.delete(9);
    assert.equal(set.first(), 3);
    assert.equal(set.last(), 5);
  });

  it("iterates in order through values, keys, entries and forEach", () => {
    const set = new OrderedSet(["pear", "apple", "fig"]);
    assert.deepEqual([...set.values()], ["apple", "fig", "pear"]);
    assert.deepEqual([...set.keys()], ["apple", "fig", "pear"]);
    assert.deepEqual([...set.entries()], [
      ["apple", "apple"],
      ["fig", "fig"],
      ["pear", "pear"]
    ]);

    const seen: string[] = [];
    set.forEach((value, key, self) => {
      assert.equal(value, key);
      assert.equal(self, set);
      seen.push(value);
    });
    assert.deepEqual(seen, ["apple", "fig", "pear"]);
  });

  it("follows a custom comparator", () => {
    const set = new OrderedSet([1, 3, 2], nonIncreasing);
    assert.deepEqual([...set], [3, 2, 1]);
    assert.equal(set.first(), 3);
    assert.equal(set.last(), 1);
  });

  it("treats pairs with equal contents as the same item under an array comparator", () => {
    const set = new OrderedSet<number[]>(null, nonDecreasing);
    set.add([1, 2]).add([1, 2]).add([0, 9]);
    assert.equal(set.size, 2);
    assert.equal(set.has([0, 9]), true);
    assert.deepEqual(set.first(), [0, 9]);
  });

  it("clears", () => {
    const set = new OrderedSet([1, 2, 3]);
    set.clear();
    assert.equal(set.size, 0);
    assert.equal(set.first(), undefined);
    set.add(4);
    assert.deepEqual([...set], [4]);
  });

  it("matches a sorted built-in Set under random operations", () => {
    const random = makeRandom(9);
    const set = new OrderedSet<number>();
    const reference = new Set<number>();

    for (let step = 0; step < 6000; ++step) {
      const item = random.int(-60, 60);
      const action = random.int(0, 3);

      if (action < 2) {
        set.add(item);
        reference.add(item);
      } else if (action === 2) {
        assert.equal(set.delete(item), reference.delete(item));
      } else {
        assert.equal(set.has(item), reference.has(item));
      }

      assert.equal(set.size, reference.size);
    }

    const sorted = [...reference].sort((x, y) => x - y);
    assert.deepEqual([...set], sorted);
    assert.equal(set.first(), sorted[0]);
    assert.equal(set.last(), sorted[sorted.length - 1]);
  });

  it("names itself", () => {
    assert.equal(String(new OrderedSet()), "[object OrderedSet]");
  });
});
