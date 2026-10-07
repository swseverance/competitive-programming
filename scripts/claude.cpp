#include <bits/stdc++.h>

using namespace std;

void solve() {
  int n;
  cin >> n;
  vector<int> a(n);
  for (int i = 0; i < n; ++i) cin >> a[i];

  vector<pair<int, int>> swaps;
  for (int i = 0; i < n; ++i) {
    int best = i;
    for (int j = i + 1; j < n; ++j) {
      if (a[j] < a[best]) best = j;
    }
    if (best != i) {
      swap(a[i], a[best]);
      swaps.push_back({i, best});
    }
  }

  cout << swaps.size() << "\n";
  for (auto& [i, j] : swaps) cout << i << " " << j << "\n";
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
