#include <bits/stdc++.h>

#define int long long
#define inf 0x3F3F3F3F3F3F3F3F
#define MOD 1000000007

using namespace std;

int gcd(int a, int b) {
  while (b != 0) {
    int tmp = a % b;
    a = b;
    b = tmp;
  }
  return a;
}

int lcm(int a, int b) { return a * b / gcd(a, b); }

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

int calc(vector<int> &a, int k) {
  for (int i = 0; i < k; ++i) {
    if (a[i] > a[k])
      return 0;
  }

  int wins = k == 0 ? 0 : 1;

  for (int i = k + 1; i < a.size() && a[k] > a[i]; ++i) {
    ++wins;
  }

  return wins;
}

void solve() {
  int n;
  cin >> n;
  vector<int> a(n);
  for (int i = 0; i < n; ++i)
    cin >> a[i];
  if (n == 2) {
    cout << *min_element(a.begin(), a.end()) << '\n';
    return;
  }
  int res = 0;
  for (int i = 1; i < n - 1; ++i) {
    vector<int> t{ a[i - 1], a[i], a[i + 1] };
    sort(t.begin(), t.end());
    res = max(res, t[1]);
  }
  cout << res << '\n';
}

int32_t main() {
  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}