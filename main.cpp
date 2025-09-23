#include <bits/stdc++.h>

using namespace std;

bool check(long long minimum, long long maximum, long long d, long long k) {
  return minimum % d == 0 && maximum % d == 0 && minimum / d <= k &&
         maximum / d <= k;
};

void solve() {
  long long a, b, k;
  cin >> a >> b >> k;

  long long minimum = min(a, b);
  long long maximum = max(a, b);

  for (long long i = 1; i * i <= minimum; ++i) {
    if (minimum % i) {
      continue;
    }
    long long f1 = i;
    long long f2 = minimum / i;
    if (check(minimum, maximum, f1, k) || check(minimum, maximum, f2, k)) {
      cout << 1 << endl;
      return;
    }
  }

  cout << 2 << endl;
}

int main() {
  ios::sync_with_stdio(0);

  cin.tie(0);

  long long num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}