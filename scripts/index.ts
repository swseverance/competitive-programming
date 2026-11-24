import { getNum, getNums, print, run } from "./lib/io";

run(async () => {
  const n = await getNum();
  const a = await getNums();
  let ascending = -1;
  let descending = -1;
  for (let i = 1; i < n; ++i) {
    if (a[i] > a[i - 1]) {
      ascending = i;

      if (descending !== -1) {
        print(3);
        print(`${descending} ${descending + 1} ${i + 1}`);
        return;
      }
    } else if (a[i] < a[i - 1]) {
      descending = i;

      if (ascending !== -1) {
        print(3);
        print(`${ascending} ${ascending + 1} ${i + 1}`);
        return;
      }
    }
  }
  print(0);
});
