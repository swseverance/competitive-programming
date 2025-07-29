import { getNum, getNums, runTests } from "./input";
import { numbersNonDecreasing } from "./utils";

const SINGLE = false;

runTests(() => {
  const n = getNum();
  const k = getNum();
  const h = getNums(n);
  const initialHeight = h[k - 1];
  h.sort(numbersNonDecreasing);
  const startingIndex = h.indexOf(initialHeight);
  let water = 1;
  for (let i = startingIndex; i < n; ) {
    let j = i + 1;
    while (j < n && h[j] === h[i]) ++j;
    if (j === n) break;
    const diff = h[j] - h[i];
    water += diff;
    if (water > h[i] + 1) {
      console.log("NO");
      return;
    }
    i = j;
  }

  console.log("YES");
}, SINGLE);
