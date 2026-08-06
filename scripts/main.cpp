#include <bits/stdc++.h>

using namespace std;

#define int long long

/**
  constants: LLONG_MAX, LLONG_MIN
  binary search: left + (right - left) / 2
*/

int ceil_division(int numerator, int denominator) {
  return numerator / denominator +
         (((numerator ^ denominator) >= 0) && (numerator % denominator != 0));
}

void solve() {
  int n;
  cin >> n;

  vector<int> a(n);
  for (int i = 0; i < n; ++i)
    cin >> a[i];

  int removable = 0;
  int runningMax = 0;
  for (int i = 0; i < n; ++i) {
    if (a[i] < runningMax) ++removable;
    runningMax = max(runningMax, a[i]);
  }

  cout << removable << endl;
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int numTests;
  cin >> numTests;

  while (numTests--)
    solve();

  return 0;
}
