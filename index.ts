"use strict";

import { runTests, getNum } from "./input";

const solve = () => {
  const n = getNum();
  const f = Math.floor(n / 15);
  const r = n - 15 * f;
  let ans = 3 * f + 1 + Math.min(r, 2);
  console.log(ans);
};

runTests(solve);
