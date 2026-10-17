#include <bits/stdc++.h>

#define int long long

using namespace std;

void solve() {
  int b, d, s;
  cin >> b >> d >> s;
  int meals[3] = {b, d, s};

  int best = LLONG_MAX;
  for (int a = 0; a < 3; ++a) {
    for (int t = 0; t < 3; ++t) {
      int padded[3] = {meals[0], meals[1], meals[2]};
      for (int k = 0; k < a; ++k) padded[k] += 1;
      for (int k = t + 1; k < 3; ++k) padded[k] += 1;

      int mx = max({padded[0], padded[1], padded[2]});
      int sum = padded[0] + padded[1] + padded[2];
      best = min(best, 3 * mx - sum);
    }
  }

  cout << best << '\n';
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
