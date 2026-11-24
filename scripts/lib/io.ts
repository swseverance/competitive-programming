const rl = (require("readline") as typeof import("readline")).createInterface({
  input: process.stdin,
  output: process.stdout
});

const it = rl[Symbol.asyncIterator]();

const nextLine = (): Promise<string> => it.next().then(({ value }) => (value as string).trim() || nextLine());

export const getStr = () => nextLine();

export const getNum = () => nextLine().then(Number);

export const getInt = () => nextLine().then(BigInt);

export const getNums = () => nextLine().then((line) => line.split(/\s+/).map(Number));

export const getInts = () => nextLine().then((line) => line.split(/\s+/).map(BigInt));

export const print = (s: unknown) => void process.stdout.write(s + "\n");

export const run = async (testCase: () => Promise<void> | void) => {
  const t = await getNum();

  for (let i = 1; i <= t; ++i) await testCase();

  rl.close();
};
