import { getNum, getNums, print, run } from "./lib/io";

run(async () => {
  const n = await getNum();
  const a = await getNums();
  let countEven = 0;
  let countOdd = 0;
  for (let i = 0; i < n; ++i) {
    if (a[i] % 2) ++countOdd;
    else ++countEven;
  }
  if (countOdd % 2 === 0) return print("Moggity");

  if (countOdd === 1) return print(countEven === 1 ? "Larpity" : "Moggity");

  if (countEven > 0) {
    print("Moggity");
  } else {
    print(countOdd === 3 ? "Larpity" : "Moggity");
  }
});
