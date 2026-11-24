// A tiny program for io.test.ts to run as a child process, because io reads the real stdin.
// Each test case is a line naming a reader, followed by the line(s) that reader should consume.
import { getInt, getInts, getNum, getNums, getStr, print, run } from "./io";

run(async () => {
  const reader = await getStr();

  if (reader === "str") print(JSON.stringify(await getStr()));
  else if (reader === "num") print(JSON.stringify(await getNum()));
  else if (reader === "nums") print(JSON.stringify(await getNums()));
  else if (reader === "int") print(`${await getInt()}n`);
  else if (reader === "ints") print((await getInts()).map((x) => `${x}n`).join(" "));
  else print(`unknown reader ${reader}`);
});
