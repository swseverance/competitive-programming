import { getInt, getInts, getNum, getNums, runTests } from "./input";
import { minBigInts, numbersNonDecreasing } from "./utils";

runTests(() => {
  const n = getNum();
  const a = getInts(n);
  if (n % 2 === 0) {
    a.push(0n);
  }
  let ans = 0n;
  for (let i = 1; i < n; i += 2) {
    if (a[i - 1] > a[i]) {
      const difference = a[i - 1] - a[i];
      ans += difference;
      a[i - 1] -= difference;
    }
    if (a[i + 1] > a[i]) {
      const difference = a[i + 1] - a[i];
      ans += difference;
      a[i + 1] -= difference;
    }
    if (a[i - 1] + a[i + 1] > a[i]) {
      let difference = a[i - 1] + a[i + 1] - a[i];
      ans += difference;
      const canTakeFromAPlusOne = minBigInts(difference, a[i + 1]);
      a[i + 1] -= canTakeFromAPlusOne;
      difference -= canTakeFromAPlusOne;
      const canTakeFromAMinusOne = minBigInts(difference, a[i - 1]);
      difference -= canTakeFromAMinusOne;
      a[i - 1] -= canTakeFromAMinusOne;
    }
  }
  console.log(ans.toString());
});
