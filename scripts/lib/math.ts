import { nonDecreasing } from "./compare";

// Most helpers here accept either number or bigint and return the same kind.
// The overloads state that for callers; the bodies are shared, so they work on `any`.

export const isBigInt = (n: unknown): n is bigint => typeof n === "bigint";

export function getFactors(n: number): number[];
export function getFactors(n: bigint): bigint[];
export function getFactors(n: any): any {
  const zero = isBigInt(n) ? 0n : 0;
  const one = isBigInt(n) ? 1n : 1;
  const factors = [];
  for (let i: any = one; i * i <= n; ++i) {
    if (n % i === zero) {
      factors.push(i);
      if (i !== n / i) factors.push(n / i);
    }
  }
  return factors.sort(nonDecreasing);
}

// distinct primes dividing n, in increasing order
export function getPrimeFactors(n: number): number[];
export function getPrimeFactors(n: bigint): bigint[];
export function getPrimeFactors(n: any): any {
  const zero = isBigInt(n) ? 0n : 0;
  const one = isBigInt(n) ? 1n : 1;
  const primes = [];
  for (let p: any = one + one; p * p <= n; ++p) {
    if (n % p !== zero) continue;
    primes.push(p);
    while (n % p === zero) n /= p;
  }
  if (n > one) primes.push(n);
  return primes;
}

export function isPrime(n: number | bigint): boolean;
export function isPrime(n: any): boolean {
  const zero: any = isBigInt(n) ? 0n : 0;
  const two: any = isBigInt(n) ? 2n : 2;
  const three: any = isBigInt(n) ? 3n : 3;

  if (n < two) return false;
  if (n === two) return true;
  if (n % two === zero) return false;

  for (let i: any = three; i * i <= n; i += two) {
    if (n % i === zero) return false;
  }
  return true;
}

// primes up to and including n
export function primesUpTo(n: number): number[];
export function primesUpTo(n: bigint): bigint[];
export function primesUpTo(n: any): any {
  const limit = isBigInt(n) ? Number(n) : n;
  const isComposite = new Uint8Array(limit + 1);
  const primes: number[] = [];

  for (let i = 2; i <= limit; ++i) {
    if (isComposite[i]) continue;
    primes.push(i);
    for (let j = i * i; j <= limit; j += i) isComposite[j] = 1;
  }

  return isBigInt(n) ? primes.map(BigInt) : primes;
}

export function gcd(a: number, b: number): number;
export function gcd(a: bigint, b: bigint): bigint;
export function gcd(a: any, b: any): any {
  const zero = isBigInt(a) ? 0n : 0;
  if (a < zero) a = -a;
  if (b < zero) b = -b;
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

export function lcm(a: number, b: number): number;
export function lcm(a: bigint, b: bigint): bigint;
export function lcm(a: any, b: any): any {
  return (a / gcd(a, b)) * b;
}

export function floor(a: number, b: number): number;
export function floor(a: bigint, b: bigint): bigint;
export function floor(a: any, b: any): any {
  if (!isBigInt(a)) return Math.floor(a / b);

  // bigint division truncates toward zero, so round down only when the true quotient is negative and inexact
  const q = a / b;
  return a % b !== 0n && a < 0n !== b < 0n ? q - 1n : q;
}

export function ceil(a: number, b: number): number;
export function ceil(a: bigint, b: bigint): bigint;
export function ceil(a: any, b: any): any {
  if (!isBigInt(a)) return Math.ceil(a / b);

  // bigint division truncates toward zero, so round up only when the true quotient is positive and inexact
  const q = a / b;
  return a % b !== 0n && a < 0n === b < 0n ? q + 1n : q;
}

export function abs(a: number): number;
export function abs(a: bigint): bigint;
export function abs(a: any): any {
  if (a === 0) return 0; // also turns -0 into 0
  return a < (isBigInt(a) ? 0n : 0) ? -a : a;
}

export const min = <T extends number | bigint | string>(...args: T[]): T => {
  let ans = args[0];
  for (let i = 1; i < args.length; ++i) {
    if (args[i] < ans) {
      ans = args[i];
    }
  }
  return ans;
};

export const max = <T extends number | bigint | string>(...args: T[]): T => {
  let ans = args[0];
  for (let i = 1; i < args.length; ++i) {
    if (args[i] > ans) {
      ans = args[i];
    }
  }
  return ans;
};

// minimum excluded non-negative integer; mex(a) is always in [0, a.length]
export function mex(a: number[]): number;
export function mex(a: bigint[]): bigint;
export function mex(a: any[]): any {
  const isBig = a.length > 0 && isBigInt(a[0]);
  const n = a.length;

  const seen = new Array(n + 1).fill(false);
  for (const x of a) {
    const i = isBig ? Number(x) : x;
    if (i >= 0 && i <= n) seen[i] = true;
  }

  let m = 0;
  while (seen[m]) ++m;
  return isBig ? BigInt(m) : m;
}

// integers in range [a, b] divisible by x
export function countDivisibleBy(a: number, b: number, x: number): number;
export function countDivisibleBy(a: bigint, b: bigint, x: bigint): bigint;
export function countDivisibleBy(a: any, b: any, x: any): any {
  const one: any = isBigInt(a) ? 1n : 1;
  return floor(b, x) - floor(a - one, x);
}

// sum of integers in range [start, end]
export function sumRange(start: number, end: number): number;
export function sumRange(start: bigint, end: bigint): bigint;
export function sumRange(start: any, end: any): any {
  const one: any = isBigInt(start) ? 1n : 1;
  const two: any = isBigInt(start) ? 2n : 2;
  return ((start + end) * (end - start + one)) / two;
}

// index of the highest set bit (0 is the lowest bit), or -1 for 0; n must not be negative
export function highestBit(n: number | bigint): number;
export function highestBit(n: any): number {
  if (isBigInt(n)) return n === 0n ? -1 : n.toString(2).length - 1;

  // clz32 only sees the low 32 bits, so look at the high half first
  const hi = Math.floor(n / 2 ** 32);
  return hi ? 63 - Math.clz32(hi) : 31 - Math.clz32(n);
}

export const permutations = function*<T>(a: T[]): Generator<T[]> {
  const dfs = function* (i: number): Generator<T[]> {
    if (i === a.length) {
      yield [...a];
      return;
    }

    for (let j = i; j < a.length; j++) {
      [a[i], a[j]] = [a[j], a[i]];

      yield* dfs(i + 1);

      [a[i], a[j]] = [a[j], a[i]];
    }
  };

  yield* dfs(0);
};

// Modular arithmetic. Call setMod once before using any of these.
// Number versions need a modulus below 2^31. Results are always in [0, modulus).

let modNumber = 0;
let modBigInt = 0n;

export const setMod = (m: number | bigint) => {
  modNumber = Number(m);
  modBigInt = BigInt(m);
};

const getMod = (a: unknown): any => {
  if (modNumber === 0) throw new Error("call setMod before using the mod helpers");
  return isBigInt(a) ? modBigInt : modNumber;
};

// remainder that is never negative
export function mod(a: number): number;
export function mod(a: bigint): bigint;
export function mod(a: any): any {
  const m = getMod(a);
  return ((a % m) + m) % m;
}

export function modAdd(a: number, b: number): number;
export function modAdd(a: bigint, b: bigint): bigint;
export function modAdd(a: any, b: any): any {
  return mod(mod(a) + mod(b));
}

export function modSub(a: number, b: number): number;
export function modSub(a: bigint, b: bigint): bigint;
export function modSub(a: any, b: any): any {
  return mod(mod(a) - mod(b));
}

export function modMul(a: number, b: number): number;
export function modMul(a: bigint, b: bigint): bigint;
export function modMul(a: any, b: any): any {
  const m = getMod(a);
  a = mod(a);
  b = mod(b);
  if (isBigInt(a)) return (a * b) % m;

  // a * b can exceed 2^53, so multiply by b's high and low 16 bits separately
  return (((a * (b >>> 16)) % m) * 65536 + a * (b & 65535)) % m;
}

// base^exp for exp >= 0
export function modPow(base: number, exp: number): number;
export function modPow(base: bigint, exp: bigint): bigint;
export function modPow(base: any, exp: any): any {
  const isBig = isBigInt(base);
  const zero: any = isBig ? 0n : 0;
  const one: any = isBig ? 1n : 1;
  const two: any = isBig ? 2n : 2;

  let result = mod(one);
  base = mod(base);
  while (exp > zero) {
    if (exp % two === one) result = modMul(result, base);
    base = modMul(base, base);
    exp = floor(exp, two);
  }
  return result;
}

// modular inverse; the modulus must be prime and a must not be a multiple of it
export function modInv(a: number): number;
export function modInv(a: bigint): bigint;
export function modInv(a: any): any {
  const two: any = isBigInt(a) ? 2n : 2;
  return modPow(a, getMod(a) - two);
}

// a / b under the modulus; the modulus must be prime and b must not be a multiple of it
export function modDiv(a: number, b: number): number;
export function modDiv(a: bigint, b: bigint): bigint;
export function modDiv(a: any, b: any): any {
  return modMul(a, modInv(b));
}

// n! under the modulus, for n >= 0
export function modFactorial(n: number): number;
export function modFactorial(n: bigint): bigint;
export function modFactorial(n: any): any {
  const one: any = isBigInt(n) ? 1n : 1;
  let result = mod(one);
  for (let i: any = one + one; i <= n; ++i) result = modMul(result, i);
  return result;
}
