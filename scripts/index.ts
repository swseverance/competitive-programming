import { prefixMin, suffixMin } from "./lib/extremes";
import { getNum, getNums, print, run } from "./lib/io";
import { min } from "./lib/math";
import { nextSmaller, previousSmaller } from "./lib/nearest";

run(async () => {
  const n = await getNum();
  const a = await getNums();
  const leftMin = previousSmaller(a);
  const rightMin = nextSmaller(a);
  let ans = 0;
  for (let i = 0; i < n; ++i) {
    let left = leftMin[i].index;
    let right = rightMin[i].index;

    const leftMost = i === left + 1;
    const rightMost = i === right - 1;

    if (leftMost && rightMost) ++ans;
    else if (leftMost) {
      ans += right - i;
    } else if (rightMost) {
      ans += i - left;
    } else {
      ans += 2;
    }
  }
  print(ans);
});
