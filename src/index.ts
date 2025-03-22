"use strict";

import { runTests, getNum } from "./input";
import { sumRangeNumbers } from "./utils";
import { Queue } from "@datastructures-js/queue";

const perfect = (n: number) => {
  const squareRoot = Math.floor(Math.sqrt(n));
  return squareRoot * squareRoot === n;
};

runTests(() => {
  const n = getNum();

  if (perfect(sumRangeNumbers(1, n))) {
    console.log(-1);
    return;
  }

  const queue = new Queue<number>();

  for (let i = 1; i <= n; ++i) {
    queue.push(i);
  }

  let sum = 0;
  const arr = [];

  while (!queue.isEmpty()) {
    const front = queue.front();

    queue.pop();

    if (perfect(sum + front)) {
      queue.push(front);
    } else {
      arr.push(front);
      sum += front;
    }
  }

  console.log(arr.join(" "));
});
