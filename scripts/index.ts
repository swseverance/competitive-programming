import { nonIncreasing } from "./lib/compare";
import { getNum, getNums, print, run } from "./lib/io";
import { modAdd, modPow, setMod } from "./lib/math";

setMod(1_000_000_007);

run(async () => {
  const n = await getNum();
  const a = await getNums();
  a.sort(nonIncreasing);
  if (n === 1)
    return print(a[0]);
  if (a[0] === a[1])
    return print(1);
  let ans = a[0];
  for (let i = 1; i < n; ++i) {
    if (i + 1 < n && a[i] === a[i + 1])
      break;
    ans = modAdd(ans, modPow(a[i] - 1, i + 1));
  }
  /**
   * 4 3 2
   *
   * (1/2/3/4) 3 2
   *
   * 1 3 2  
   * 2 3 2
   * 3 3 2
   * 4 3 2
   *
   * (1/2) (1/2) 2
   *
   * 1 1 2
   * 1 2 2
   * 2 1 2
   * 2 2 2
   *
   * (1) (1) (1/1)
   *
   * 1 1 1
   */
  print(ans);
});
