import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  abs,
  ceil,
  countDivisibleBy,
  floor,
  gcd,
  getFactors,
  getPrimeFactors,
  highestBit,
  isBigInt,
  isPrime,
  lcm,
  max,
  mex,
  min,
  mod,
  modAdd,
  modDiv,
  modFactorial,
  modInv,
  modMul,
  modPow,
  modSub,
  permutations,
  primesUpTo,
  setMod,
  sumRange
} from "./math";

describe("isBigInt", () => {
  it("tells bigint from number", () => {
    assert.equal(isBigInt(1n), true);
    assert.equal(isBigInt(1), false);
    assert.equal(isBigInt("1"), false);
  });
});

describe("getPrimeFactors", () => {
  it("lists each prime divisor once, in increasing order", () => {
    assert.deepEqual(getPrimeFactors(1), []);
    assert.deepEqual(getPrimeFactors(2), [2]);
    assert.deepEqual(getPrimeFactors(12), [2, 3]);
    assert.deepEqual(getPrimeFactors(30), [2, 3, 5]);
    assert.deepEqual(getPrimeFactors(97), [97]);
    assert.deepEqual(getPrimeFactors(49), [7]);
    assert.deepEqual(getPrimeFactors(277200), [2, 3, 5, 7, 11]);
  });

  it("works for bigint", () => {
    assert.deepEqual(getPrimeFactors(84n), [2n, 3n, 7n]);
  });
});

describe("getFactors", () => {
  it("lists every divisor in increasing order", () => {
    assert.deepEqual(getFactors(1), [1]);
    assert.deepEqual(getFactors(12), [1, 2, 3, 4, 6, 12]);
    assert.deepEqual(getFactors(97), [1, 97]);
  });

  it("does not repeat the root of a perfect square", () => {
    assert.deepEqual(getFactors(36), [1, 2, 3, 4, 6, 9, 12, 18, 36]);
  });

  it("works for bigint", () => {
    assert.deepEqual(getFactors(12n), [1n, 2n, 3n, 4n, 6n, 12n]);
    assert.deepEqual(getFactors(49n), [1n, 7n, 49n]);
  });
});

describe("isPrime", () => {
  it("handles the small cases", () => {
    assert.deepEqual(
      [0, 1, 2, 3, 4, 5, 9, 25].map((n) => isPrime(n)),
      [false, false, true, true, false, true, false, false]
    );
  });

  it("handles negative numbers", () => {
    assert.equal(isPrime(-7), false);
  });

  it("handles large primes and composites", () => {
    assert.equal(isPrime(1_000_000_007), true);
    assert.equal(isPrime(1_000_000_007 * 3), false);
  });

  it("works for bigint", () => {
    assert.equal(isPrime(2n), true);
    assert.equal(isPrime(1_000_000_007n), true);
    assert.equal(isPrime(1_000_000_007n * 3n), false);
    assert.equal(isPrime(1_000_003n * 1_000_033n), false);
  });

  it("agrees with trial division up to 500", () => {
    for (let n = 0; n <= 500; ++n) {
      let expected = n >= 2;
      for (let d = 2; d < n; ++d) if (n % d === 0) expected = false;
      assert.equal(isPrime(n), expected, `isPrime(${n})`);
    }
  });
});

describe("primesUpTo", () => {
  it("includes the limit itself when it is prime", () => {
    assert.deepEqual(primesUpTo(0), []);
    assert.deepEqual(primesUpTo(1), []);
    assert.deepEqual(primesUpTo(2), [2]);
    assert.deepEqual(primesUpTo(30), [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]);
    assert.deepEqual(primesUpTo(29).pop(), 29);
  });

  it("returns bigints for a bigint limit", () => {
    assert.deepEqual(primesUpTo(12n), [2n, 3n, 5n, 7n, 11n]);
  });

  it("finds the right number of primes below 100000", () => {
    assert.equal(primesUpTo(100_000).length, 9592);
  });
});

describe("gcd", () => {
  it("finds the greatest common divisor", () => {
    assert.equal(gcd(12, 18), 6);
    assert.equal(gcd(17, 5), 1);
    assert.equal(gcd(7, 7), 7);
  });

  it("treats zero as divisible by everything", () => {
    assert.equal(gcd(0, 5), 5);
    assert.equal(gcd(5, 0), 5);
    assert.equal(gcd(0, 0), 0);
  });

  it("ignores signs", () => {
    assert.equal(gcd(-12, 18), 6);
    assert.equal(gcd(12, -18), 6);
    assert.equal(gcd(-12, -18), 6);
  });

  it("works for bigint", () => {
    assert.equal(gcd(12n, 18n), 6n);
    assert.equal(gcd(-12n, 18n), 6n);
    assert.equal(gcd(10n ** 30n, 10n ** 20n), 10n ** 20n);
  });
});

describe("lcm", () => {
  it("finds the least common multiple", () => {
    assert.equal(lcm(4, 6), 12);
    assert.equal(lcm(7, 5), 35);
    assert.equal(lcm(6, 6), 6);
  });

  it("works for bigint beyond the safe integer range", () => {
    assert.equal(lcm(4n, 6n), 12n);
    assert.equal(lcm(10n ** 18n, 10n ** 18n + 1n), 10n ** 18n * (10n ** 18n + 1n));
  });
});

describe("floor and ceil", () => {
  it("divide numbers and round down or up", () => {
    assert.equal(floor(7, 2), 3);
    assert.equal(ceil(7, 2), 4);
    assert.equal(floor(6, 2), 3);
    assert.equal(ceil(6, 2), 3);
  });

  it("round toward negative and positive infinity for negative numbers", () => {
    assert.equal(floor(-7, 2), -4);
    assert.equal(ceil(-7, 2), -3);
    assert.equal(floor(7, -2), -4);
    assert.equal(ceil(7, -2), -3);
    assert.equal(floor(-7, -2), 3);
    assert.equal(ceil(-7, -2), 4);
  });

  it("do the same for bigint, where plain division truncates toward zero", () => {
    assert.equal(floor(7n, 2n), 3n);
    assert.equal(ceil(7n, 2n), 4n);
    assert.equal(floor(-7n, 2n), -4n);
    assert.equal(ceil(-7n, 2n), -3n);
    assert.equal(floor(7n, -2n), -4n);
    assert.equal(ceil(7n, -2n), -3n);
    assert.equal(floor(-7n, -2n), 3n);
    assert.equal(ceil(-7n, -2n), 4n);
  });

  it("leave exact bigint divisions alone", () => {
    assert.equal(floor(-6n, 2n), -3n);
    assert.equal(ceil(-6n, 2n), -3n);
    assert.equal(floor(0n, 5n), 0n);
    assert.equal(ceil(0n, 5n), 0n);
  });

  it("stay exact for bigints beyond the safe integer range", () => {
    assert.equal(floor(10n ** 30n + 1n, 10n ** 15n), 10n ** 15n);
    assert.equal(ceil(10n ** 30n + 1n, 10n ** 15n), 10n ** 15n + 1n);
  });

  it("agree between number and bigint for every sign combination", () => {
    for (let a = -40; a <= 40; ++a) {
      for (let b = -9; b <= 9; ++b) {
        if (b === 0) continue;
        assert.equal(floor(BigInt(a), BigInt(b)), BigInt(Math.floor(a / b)), `floor(${a}n, ${b}n)`);
        assert.equal(ceil(BigInt(a), BigInt(b)), BigInt(Math.ceil(a / b)), `ceil(${a}n, ${b}n)`);
      }
    }
  });
});

describe("abs", () => {
  it("returns the magnitude", () => {
    assert.equal(abs(5), 5);
    assert.equal(abs(-5), 5);
    assert.equal(abs(-5n), 5n);
    assert.equal(abs(5n), 5n);
    assert.equal(abs(0n), 0n);
  });

  it("returns plain 0 for -0", () => {
    assert.ok(Object.is(abs(-0), 0));
    assert.ok(Object.is(abs(0), 0));
  });
});

describe("min and max", () => {
  it("pick from any number of arguments", () => {
    assert.equal(min(3, 1, 2), 1);
    assert.equal(max(3, 1, 2), 3);
    assert.equal(min(-1, -5), -5);
    assert.equal(max(-1, -5), -1);
  });

  it("return the only argument", () => {
    assert.equal(min(7), 7);
    assert.equal(max(7), 7);
  });

  it("work for bigint and strings", () => {
    assert.equal(min(3n, 1n, 2n), 1n);
    assert.equal(max(3n, 1n, 2n), 3n);
    assert.equal(min("b", "a", "c"), "a");
    assert.equal(max("b", "a", "c"), "c");
  });

  it("work with Infinity as a starting value", () => {
    assert.equal(min(Infinity, 4), 4);
    assert.equal(max(-Infinity, 4), 4);
  });

  it("handle more arguments than Math.min can take on the stack", () => {
    const big = Array.from({ length: 200_000 }, (_, i) => i);
    assert.equal(min(...big.slice(0, 50_000)), 0);
    assert.equal(max(...big.slice(0, 50_000)), 49_999);
  });
});

describe("mex", () => {
  it("finds the smallest missing non-negative integer", () => {
    assert.equal(mex([]), 0);
    assert.equal(mex([1, 2, 3]), 0);
    assert.equal(mex([0, 1, 2]), 3);
    assert.equal(mex([0, 2, 3]), 1);
  });

  it("ignores duplicates, negatives and values larger than the array", () => {
    assert.equal(mex([0, 0, 1, 1]), 2);
    assert.equal(mex([-1, -2, 0]), 1);
    assert.equal(mex([0, 1, 1_000_000_000]), 2);
  });

  it("works for bigint", () => {
    assert.equal(mex([0n, 1n, 3n]), 2n);
    assert.equal(mex([5n]), 0n);
  });
});

describe("countDivisibleBy", () => {
  it("counts multiples of x in [a, b], ends included", () => {
    assert.equal(countDivisibleBy(1, 10, 2), 5);
    assert.equal(countDivisibleBy(2, 10, 2), 5);
    assert.equal(countDivisibleBy(3, 9, 3), 3);
    assert.equal(countDivisibleBy(4, 5, 3), 0);
  });

  it("counts zero as a multiple", () => {
    assert.equal(countDivisibleBy(0, 0, 7), 1);
    assert.equal(countDivisibleBy(-3, 3, 3), 3);
  });

  it("agrees with a brute-force count, including negative ranges, for number and bigint", () => {
    for (let a = -20; a <= 20; ++a) {
      for (let b = a; b <= 20; ++b) {
        for (let x = 1; x <= 6; ++x) {
          let expected = 0;
          for (let v = a; v <= b; ++v) if (v % x === 0) ++expected;
          assert.equal(countDivisibleBy(a, b, x), expected, `countDivisibleBy(${a}, ${b}, ${x})`);
          assert.equal(countDivisibleBy(BigInt(a), BigInt(b), BigInt(x)), BigInt(expected));
        }
      }
    }
  });
});

describe("sumRange", () => {
  it("sums the integers from start to end, ends included", () => {
    assert.equal(sumRange(1, 100), 5050);
    assert.equal(sumRange(5, 5), 5);
    assert.equal(sumRange(-3, 3), 0);
    assert.equal(sumRange(-5, -1), -15);
  });

  it("stays exact for bigint beyond the safe integer range", () => {
    assert.equal(sumRange(1n, 10n ** 18n), (10n ** 18n * (10n ** 18n + 1n)) / 2n);
  });
});

describe("highestBit", () => {
  it("finds the index of the highest set bit", () => {
    assert.equal(highestBit(1), 0);
    assert.equal(highestBit(5), 2);
    assert.equal(highestBit(8), 3);
    assert.equal(highestBit(255), 7);
  });

  it("returns -1 for zero", () => {
    assert.equal(highestBit(0), -1);
    assert.equal(highestBit(0n), -1);
  });

  it("works past 32 bits, up to the safe integer limit", () => {
    assert.equal(highestBit(2 ** 31), 31);
    assert.equal(highestBit(2 ** 32 - 1), 31);
    assert.equal(highestBit(2 ** 32), 32);
    assert.equal(highestBit(2 ** 49 - 1), 48);
    assert.equal(highestBit(Number.MAX_SAFE_INTEGER), 52);
  });

  it("works for bigint", () => {
    assert.equal(highestBit(5n), 2);
    assert.equal(highestBit(2n ** 64n), 64);
    assert.equal(highestBit(2n ** 100n - 1n), 99);
  });

  it("is exact on both sides of every power of two", () => {
    for (let k = 1; k <= 52; ++k) {
      assert.equal(highestBit(2 ** k), k, `highestBit(2^${k})`);
      assert.equal(highestBit(2 ** k - 1), k - 1, `highestBit(2^${k} - 1)`);
      assert.equal(highestBit(2n ** BigInt(k)), k);
      assert.equal(highestBit(2n ** BigInt(k) - 1n), k - 1);
    }
  });
});

describe("permutations", () => {
  it("yields every ordering exactly once", () => {
    const all = [...permutations([1, 2, 3])].map((p) => p.join(""));
    assert.equal(all.length, 6);
    assert.deepEqual([...all].sort(), ["123", "132", "213", "231", "312", "321"]);
  });

  it("yields n! orderings", () => {
    assert.equal([...permutations([1, 2, 3, 4, 5, 6])].length, 720);
  });

  it("yields one empty ordering for an empty array", () => {
    assert.deepEqual([...permutations([])], [[]]);
  });

  it("yields copies, and leaves the input as it was", () => {
    const input = ["a", "b", "c"];
    const all = [...permutations(input)];
    assert.deepEqual(input, ["a", "b", "c"]);
    assert.notEqual(all[0], all[1]);
    assert.notEqual(all[0], input);
  });

  it("can be stopped early", () => {
    const seen: number[][] = [];
    for (const p of permutations([1, 2, 3, 4])) {
      seen.push(p);
      if (seen.length === 3) break;
    }
    assert.equal(seen.length, 3);
  });
});

describe("modular arithmetic", () => {
  const M = 1_000_000_007;
  const big = 1_000_000_006;

  // must run first: no test has called setMod yet
  it("throws until setMod is called", () => {
    assert.throws(() => mod(5), /setMod/);
    assert.throws(() => modAdd(1n, 2n), /setMod/);
    assert.throws(() => modMul(2, 3), /setMod/);
    assert.throws(() => modPow(2, 3), /setMod/);
    assert.throws(() => modInv(3), /setMod/);
  });

  it("mod is never negative", () => {
    setMod(M);
    assert.equal(mod(-1), M - 1);
    assert.equal(mod(-1n), BigInt(M) - 1n);
    setMod(5);
    assert.equal(mod(7), 2);
    assert.equal(mod(-7n), 3n);
  });

  it("takes the modulus as a number or a bigint", () => {
    setMod(7n);
    assert.equal(modAdd(5, 4), 2);
    assert.equal(modAdd(5n, 4n), 2n);
  });

  it("adds and subtracts", () => {
    setMod(M);
    assert.equal(modAdd(big, 5), 4);
    assert.equal(modAdd(BigInt(big), 5n), 4n);
    assert.equal(modSub(3, 5), M - 2);
    assert.equal(modSub(3n, 5n), BigInt(M) - 2n);
    setMod(5);
    assert.equal(modAdd(4, 4), 3);
  });

  it("multiplies without losing precision", () => {
    setMod(M);
    const expected = Number((BigInt(big) * BigInt(big - 1)) % BigInt(M));
    assert.equal(modMul(big, big - 1), expected);
    assert.equal(modMul(BigInt(big), BigInt(big - 1)), BigInt(expected));
    assert.equal(modMul(-2, 3), M - 6);
    setMod(2 ** 31 - 1);
    assert.equal(modMul(2 ** 31 - 2, 2 ** 31 - 3), 2);
  });

  it("number and bigint versions agree on random inputs", () => {
    setMod(M);
    let seed = 12345;
    const next = () => (seed = (seed * 1103515245 + 12345) % 2147483648);
    for (let i = 0; i < 2000; ++i) {
      const a = next() % M;
      const b = next() % M;
      assert.equal(modMul(a, b), Number((BigInt(a) * BigInt(b)) % BigInt(M)));
    }
  });

  it("raises to a power", () => {
    setMod(M);
    assert.equal(modPow(2, 10), 1024);
    assert.equal(modPow(2n, 10n), 1024n);
    assert.equal(modPow(5, 0), 1);
    assert.equal(modPow(2, M - 1), 1);
    assert.equal(modPow(2n, BigInt(M) - 1n), 1n);
    assert.equal(modPow(999_999_999, 3), Number(999_999_999n ** 3n % BigInt(M)));
    setMod(13);
    assert.equal(modPow(3, 200), 9);
    setMod(1);
    assert.equal(modPow(5, 0), 0);
  });

  it("inverts", () => {
    setMod(M);
    assert.equal(modMul(modInv(3), 3), 1);
    assert.equal(modMul(modInv(123456789n), 123456789n), 1n);
    setMod(7);
    assert.equal(modInv(3), 5);
  });

  it("divides", () => {
    setMod(M);
    assert.equal(modDiv(6, 3), 2);
    assert.equal(modDiv(6n, 3n), 2n);
    assert.equal(modDiv(0, 5), 0);
    assert.equal(modMul(modDiv(1, 3), 3), 1);
    assert.equal(modMul(modDiv(123456789, 987654321), 987654321), 123456789);
    setMod(7);
    assert.equal(modDiv(1, 3), 5);
    assert.equal(modDiv(-1, 3), 2);
  });

  it("takes factorials", () => {
    setMod(M);
    assert.equal(modFactorial(0), 1);
    assert.equal(modFactorial(1), 1);
    assert.equal(modFactorial(5), 120);
    assert.equal(modFactorial(5n), 120n);
    let big = 1n;
    for (let i = 2n; i <= 20n; ++i) big *= i;
    assert.equal(modFactorial(20), Number(big % BigInt(M)));
    setMod(7);
    assert.equal(modFactorial(6), 6);
    assert.equal(modFactorial(7), 0);
  });
});
