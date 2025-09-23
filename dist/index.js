(() => {
  "use strict";
  var e = {
      185: (e, n) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.isPrime =
            n.modBigInts =
            n.modNumbers =
            n.divisorsBigInt =
            n.divisorsNumber =
            n.sqrtBigInt =
            n.sqrtNumber =
            n.binPowModBigInt =
            n.binPowModNumbers =
            n.binPowBigInts =
            n.binPowNumbers =
            n.sumRangeBigInts =
            n.sumRangeNumbers =
            n.absBigInt =
            n.absNumber =
            n.ceilBigInts =
            n.ceilNumbers =
            n.maxBigInts =
            n.maxNumbers =
            n.minBigInts =
            n.minNumbers =
            n.lcmBigInts =
            n.lcmNumbers =
            n.gcdBigInts =
            n.gcdNumbers =
            n.bigIntsNonDecreasing =
            n.numbersNonDecreasing =
              void 0);
        n.numbersNonDecreasing = (e, n) => (e < n ? -1 : e > n ? 1 : 0);
        n.bigIntsNonDecreasing = (e, n) => (e < n ? -1 : e > n ? 1 : 0);
        n.gcdNumbers = (e, t) => (0 === t ? e : (0, n.gcdNumbers)(t, e % t));
        n.gcdBigInts = (e, t) => (0n === t ? e : (0, n.gcdBigInts)(t, e % t));
        n.lcmNumbers = (e, t) => (e * t) / (0, n.gcdNumbers)(e, t);
        n.lcmBigInts = (e, t) => (e * t) / (0, n.gcdBigInts)(e, t);
        n.minNumbers = (e, n) => (e < n ? e : n);
        n.minBigInts = (e, n) => (e < n ? e : n);
        n.maxNumbers = (e, n) => (e < n ? n : e);
        n.maxBigInts = (e, n) => (e < n ? n : e);
        n.ceilNumbers = (e, n) => Math.ceil(e / n);
        n.ceilBigInts = (e, n) => (e + n - 1n) / n;
        n.absNumber = (e) => (0 === e || -0 === e ? 0 : e > 0 ? e : -e);
        n.absBigInt = (e) => (0n === e || -0n === e ? 0n : e > 0n ? e : -e);
        n.sumRangeNumbers = (e, t) =>
          e > t ? (0, n.sumRangeNumbers)(t, e) : (t * (t + 1)) / 2 - (e * (e - 1)) / 2;
        n.sumRangeBigInts = (e, t) =>
          e > t ? (0, n.sumRangeBigInts)(t, e) : (t * (t + 1n)) / 2n - (e * (e - 1n)) / 2n;
        n.binPowNumbers = (e, t) => {
          if (0 === t) return 1;
          const r = (0, n.binPowNumbers)(e, Math.floor(t / 2));
          return t % 2 == 1 ? r * r * e : r * r;
        };
        n.binPowBigInts = (e, t) => {
          if (0n === t) return 1n;
          const r = (0, n.binPowBigInts)(e, t / 2n);
          return t % 2n === 1n ? r * r * e : r * r;
        };
        n.binPowModNumbers = (e, n, t) => {
          let r = 1;
          for (; n > 0; ) 1 & n && (r = (r * e) % t), (n = Math.floor(n / 2)), (e = (e * e) % t);
          return r;
        };
        n.binPowModBigInt = (e, n, t) => {
          let r = 1n;
          for (; n > 0n; ) 1n & n && (r = (r * e) % t), (n /= 2n), (e = (e * e) % t);
          return r;
        };
        n.sqrtNumber = (e) => {
          if (e < 0)
            throw new RangeError("Square root of negative numbers is not defined for Numbers.");
          if (e < 2) return e;
          let n = Math.floor(e / 2),
            t = 0;
          for (; n !== t; ) (t = n), (n = Math.floor((n + e / n) / 2));
          return n * n > e ? n - 1 : n;
        };
        n.sqrtBigInt = (e) => {
          if (e < 0n)
            throw new RangeError("Square root of negative numbers is not defined for BigInt.");
          if (e < 2n) return e;
          let n = e / 2n,
            t = 0n;
          for (; n !== t; ) (t = n), (n = (n + e / n) / 2n);
          return n * n > e ? n - 1n : n;
        };
        n.divisorsNumber = (e) => {
          let t = [];
          for (let n = 1; n * n <= e; ++n)
            if (e % n == 0) {
              let r = e / n;
              t.push(n), r !== n && t.push(r);
            }
          return t.sort(n.numbersNonDecreasing), t;
        };
        n.divisorsBigInt = (e) => {
          let t = [];
          for (let n = 1n; n * n <= e; ++n)
            if (e % n === 0n) {
              let r = e / n;
              t.push(n), r !== n && t.push(r);
            }
          return t.sort(n.bigIntsNonDecreasing), t;
        };
        n.modNumbers = (e, n) => ((e % n) + n) % n;
        n.modBigInts = (e, n) => ((e % n) + n) % n;
        n.isPrime = (e) => {
          if (e <= 1) return !1;
          if (2 === e) return !0;
          if (e % 2 == 0) return !1;
          const n = Math.sqrt(e);
          for (let t = 3; t <= n; t += 2) if (e % t == 0) return !1;
          return !0;
        };
      },
      785: (e) => {
        e.exports = require("readline");
      },
      788: (e, n, t) => {
        Object.defineProperty(n, "__esModule", { value: !0 }),
          (n.runTest =
            n.runTests =
            n.getInts =
            n.getStrs =
            n.getNums =
            n.getInt =
            n.getStr =
            n.getNum =
              void 0);
        const r = (0, t(785).createInterface)({ input: process.stdin }),
          s = [];
        r.on("line", (e) => s.push(e));
        const i = [];
        let o = 0;
        n.getNum = () => parseFloat(i[o++]);
        n.getStr = () => i[o++];
        n.getInt = () => BigInt(i[o++]);
        n.getNums = (e) => Array.from({ length: e }, n.getNum);
        n.getStrs = (e) => Array.from({ length: e }, n.getStr);
        n.getInts = (e) => Array.from({ length: e }, n.getInt);
        n.runTests = (e) => {
          r.on("close", () => {
            for (let e of s) {
              let n = e.split(/\s+/).filter(Boolean);
              for (let e of n) i.push(e);
            }
            let t = (0, n.getNum)();
            for (; t--; ) e();
          });
        };
        n.runTest = (e) => {
          r.on("close", () => {
            for (let e of s) {
              let n = e.split(/\s+/).filter(Boolean);
              for (let e of n) i.push(e);
            }
            e();
          });
        };
      }
    },
    n = {};
  function t(r) {
    var s = n[r];
    if (void 0 !== s) return s.exports;
    var i = (n[r] = { exports: {} });
    return e[r](i, i.exports, t), i.exports;
  }
  (() => {
    const e = t(788),
      n = t(185);
    (0, e.runTests)(() => {
      const t = (0, e.getNum)(),
        r = (0, e.getInts)(t);
      t % 2 == 0 && r.push(0n);
      let s = 0n;
      for (let e = 1; e < t; e += 2) {
        if (r[e - 1] > r[e]) {
          const n = r[e - 1] - r[e];
          (s += n), (r[e - 1] -= n);
        }
        if (r[e + 1] > r[e]) {
          const n = r[e + 1] - r[e];
          (s += n), (r[e + 1] -= n);
        }
        if (r[e - 1] + r[e + 1] > r[e]) {
          let t = r[e - 1] + r[e + 1] - r[e];
          s += t;
          const i = (0, n.minBigInts)(t, r[e + 1]);
          (r[e + 1] -= i), (t -= i);
          const o = (0, n.minBigInts)(t, r[e - 1]);
          (t -= o), (r[e - 1] -= o);
        }
      }
      console.log(s.toString());
    });
  })();
})();
