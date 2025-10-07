#include <bits/stdc++.h>

#define int long long

using namespace std;

bool isPrime(int n) {
  if (n <= 1)
    return false;
  if (n <= 3)
    return true;
  if (n % 2 == 0 || n % 3 == 0)
    return false;
  for (int i = 5; i * i <= n; i += 6) {
    if (n % i == 0 || n % (i + 2) == 0)
      return false;
  }
  return true;
}

int ceil_div(int a, int b) { return (a + b - 1) / b; }

void solve() {
  int n;
  cin >> n;

  string s;
  cin >> s;

  vector<int> balances(n + 1, 0);
  for (int i = n - 1; i >= 0; --i) {
    balances[i] = balances[i + 1] + (s[i] == 'a' ? 1 : -1);
  }

  int balance = 0;
  int ans = n;
  map<int, int> positions;
  positions[0] = -1;
  for (int i = 0; i < n + 1; ++i) {
    int remainingBalance = balances[i];
    int oppositeBalance = -1 * remainingBalance;

    if (positions.count(oppositeBalance)) {
      int j = positions[oppositeBalance];
      ans = min(ans, i - j - 1);
    }

    if (i < n) {
      if (s[i] == 'a')
        ++balance;
      else
        --balance;
      positions[balance] = i;
    }
  }

  cout << (ans == n ? -1 : ans) << endl;
}

signed main() {
  ios::sync_with_stdio(0);

  cin.tie(0);

  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}