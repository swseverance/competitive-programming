export const numbersNonDecreasing = (a: number, b: number): number =>
  a < b ? -1 : a > b ? 1 : 0;

export const bigIntsNonDecreasing = (a: bigint, b: bigint): number =>
  a < b ? -1 : a > b ? 1 : 0;

export const gcdNumbers = (a: number, b: number): number =>
  b === 0 ? a : gcdNumbers(b, a % b);

export const gcdBigInts = (a: bigint, b: bigint): bigint =>
  b === 0n ? a : gcdBigInts(b, a % b);

export const lcmNumbers = (a: number, b: number): number =>
  (a * b) / gcdNumbers(a, b);

export const lcmBigInts = (a: bigint, b: bigint): bigint =>
  (a * b) / gcdBigInts(a, b);

export const minNumbers = (a: number, b: number): number => (a < b ? a : b);

export const minBigInts = (a: bigint, b: bigint): bigint => (a < b ? a : b);

export const maxNumbers = (a: number, b: number): number => (a < b ? b : a);

export const maxBigInts = (a: bigint, b: bigint): bigint => (a < b ? b : a);

export const ceilNumbers = (a: number, b: number): number => Math.ceil(a / b);

export const ceilBigInts = (a: bigint, b: bigint): bigint => (a + b - 1n) / b;

export const absNumber = (a: number): number => {
  if (a === 0 || a === -0) return 0;
  return a > 0 ? a : -a;
};

export const absBigInt = (a: bigint): bigint => {
  if (a === 0n || a === -0n) return 0n;
  return a > 0n ? a : -a;
};

export const sumRangeNumbers = (from: number, to: number): number =>
  from > to
    ? sumRangeNumbers(to, from)
    : (to * (to + 1)) / 2 - (from * (from - 1)) / 2;

export const sumRangeBigInts = (from: bigint, to: bigint): bigint =>
  from > to
    ? sumRangeBigInts(to, from)
    : (to * (to + 1n)) / 2n - (from * (from - 1n)) / 2n;

export const binPowNumbers = (a: number, b: number): number => {
  if (b === 0) return 1;
  const res = binPowNumbers(a, Math.floor(b / 2));
  if (b % 2 === 1) return res * res * a;
  else return res * res;
};

export const binPowBigInts = (a: bigint, b: bigint): bigint => {
  if (b === 0n) return 1n;
  const res = binPowBigInts(a, b / 2n);
  if (b % 2n === 1n) return res * res * a;
  else return res * res;
};

export const binPowModNumbers = (a: number, b: number, MOD: number): number => {
  let r = 1;

  while (b > 0) {
    if (b & 1) r = (r * a) % MOD;
    b = Math.floor(b / 2);
    a = (a * a) % MOD;
  }

  return r;
};

export const binPowModBigInt = (a: bigint, b: bigint, MOD: bigint): bigint => {
  let r = 1n;

  while (b > 0n) {
    if (b & 1n) r = (r * a) % MOD;
    b /= 2n;
    a = (a * a) % MOD;
  }

  return r;
};

export const sqrtNumber = (a: number): number => {
  if (a < 0) {
    throw new RangeError(
      "Square root of negative numbers is not defined for Numbers."
    );
  }

  if (a < 2) {
    return a;
  }

  let x = Math.floor(a / 2);
  let lastX = 0;

  while (x !== lastX) {
    lastX = x;
    x = Math.floor((x + a / x) / 2);
  }

  if (x * x > a) {
    return x - 1;
  }

  return x;
};

export const sqrtBigInt = (a: bigint): bigint => {
  if (a < 0n) {
    throw new RangeError(
      "Square root of negative numbers is not defined for BigInt."
    );
  }

  if (a < 2n) {
    return a;
  }

  let x = a / 2n;
  let lastX = 0n;

  while (x !== lastX) {
    lastX = x;
    x = (x + a / x) / 2n;
  }

  if (x * x > a) {
    return x - 1n;
  }

  return x;
};

export const divisorsNumber = (n: number): number[] => {
  let res: number[] = [];

  for (let i = 1; i * i <= n; ++i) {
    if (n % i === 0) {
      let j = n / i;
      res.push(i);
      if (j !== i) res.push(j);
    }
  }

  res.sort(numbersNonDecreasing);

  return res;
};

export const divisorsBigInt = (n: bigint): bigint[] => {
  let res: bigint[] = [];

  for (let i = 1n; i * i <= n; ++i) {
    if (n % i === 0n) {
      let j = n / i;
      res.push(i);
      if (j !== i) res.push(j);
    }
  }

  res.sort(bigIntsNonDecreasing);

  return res;
};

export const modNumbers = (n: number, m: number): number => ((n % m) + m) % m;

export const modBigInts = (n: bigint, m: bigint): bigint => ((n % m) + m) % m;

export const isPrime = (n: number): boolean => {
  if (n <= 1) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;

  const sqrt = Math.sqrt(n);
  for (let i = 3; i <= sqrt; i += 2) {
    if (n % i === 0) return false;
  }

  return true;
}
