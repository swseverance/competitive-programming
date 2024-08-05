#include <bits/stdc++.h>

#define int long long
#define inf 0x3F3F3F3F3F3F3F3F
#define MOD 1000000007

using namespace std;

int modpow(int base, int exponent, int modulus) {
  if (modulus == 1)
    return 0;
  if (exponent == 0)
    return 1;

  int half = modpow(base, exponent / 2, modulus);

  int res = half * half % modulus;

  if (exponent % 2) {
    return res * base % modulus;
  }

  return res;
}

int ceil(int a, int b) { return (a + b - 1) / b; }

int sum_range(int from, int to) {
  return to * (to + 1) / 2 - from * (from - 1) / 2;
}

void solve() {
  int n;
  cin >> n;
  string s;
  cin >> s;
  cout << 1 << '\n';
}

int32_t main() {
  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}