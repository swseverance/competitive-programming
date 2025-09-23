import { getInt, getInts, getNum, getNums, runTests } from "./input";
import { minBigInts, numbersNonDecreasing } from "./utils";

runTests(() => {
  const n = getNum();
  const a = getNums(n);
  let min = a[0];
  for (let i = 1; i < n; ++i) {
    if (a[i] <= min) {
      min = a[i];
    } else if (a[i] > 2 * min - 1) {
      console.log("NO");
      return;
    }
  }
  console.log("YES");
});
