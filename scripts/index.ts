import { nonDecreasing } from "./lib/compare";
import { getNums, print, run } from "./lib/io";
import { max } from "./lib/math";

run(async () => {
  const [n, k, p] = await getNums();
  const a = await getNums();
  a.sort(nonDecreasing);
  let ans = 0;
  for (let i = 0; i < n;) {
    let j = i + 1;
    let points = a[i];
    while (j < n && j - i < k) points += a[j++];
    if (j - i === k) ans += max(p, points);
    else ans += points;
    i = j;
  }
  print(ans);
});
