import { getNums, print, run } from "./lib/io";
import { ceil } from "./lib/math";

const lower = (n: number) => 2 * n - ceil(n, 2);

const upper = (n: number) => 2 * n + ceil(n, 2);

run(async () => {
  const [x, k] = await getNums();
  print(lower(k) <= x && x <= upper(k) ? "YES" : "NO");
});
