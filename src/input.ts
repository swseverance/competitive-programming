import { createInterface } from "readline";

const rl = createInterface({
  input: process.stdin
});

const lines: string[] = [];

rl.on("line", (line: string) => lines.push(line));

const input: string[] = [];

let i = 0;

export const getNum = () => parseFloat(input[i++]);

export const getStr = () => input[i++];

export const getInt = () => BigInt(input[i++]);

export const getNums = (n: number) => Array.from({ length: n }, getNum);

export const getStrs = (n: number) => Array.from({ length: n }, getStr);

export const getInts = (n: number) => Array.from({ length: n }, getInt);

export const runTests = (solve: () => void, single: boolean): void => {
  rl.on("close", () => {
    for (let line of lines) {
      let tokens = line.split(/\s+/).filter(Boolean);

      for (let token of tokens) {
        input.push(token);
      }
    }

    let numTests = single ? 1 : getNum();

    while (numTests--) solve();
  });
};
