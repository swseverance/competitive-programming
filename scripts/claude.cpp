#include <bits/stdc++.h>

#define int long long

using namespace std;

const int INF = (int)4e18;

void solve() {
  int n, x;
  cin >> n >> x;

  vector<int> a(n);
  for (int i = 0; i < n; ++i)
    cin >> a[i];

  auto feasible = [&](int k) -> bool {
    vector<int> dpU(n), dpC(n);
    dpU[0] = 0;
    dpC[0] = INF;
    for (int i = 1; i < n; ++i) {
      int g = a[i] - a[i - 1];
      int c1 = (g > k) ? 1 : 0;
      int c2 = (g <= k) ? 0 : (g <= 2 * k ? 1 : 2);
      dpU[i] = min(dpU[i - 1] + c1, dpC[i - 1] + 0);
      dpC[i] = min(dpU[i - 1] + c2, dpC[i - 1] + c1);
    }
    return dpC[n - 1] <= x;
  };

  int lo = 1, hi = a[n - 1] - a[0];
  while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (feasible(mid))
      hi = mid;
    else
      lo = mid + 1;
  }

  cout << lo << "\n";
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
