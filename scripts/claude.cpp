#include <bits/stdc++.h>

#define int long long

using namespace std;

void solve() {
  int n, m;
  cin >> n >> m;

  vector<bool> rowUsed(n + 1, false), colUsed(n + 1, false);
  int rows = 0, cols = 0;

  for (int i = 0; i < m; ++i) {
    int x, y;
    cin >> x >> y;

    if (!rowUsed[x]) {
      rowUsed[x] = true;
      ++rows;
    }
    if (!colUsed[y]) {
      colUsed[y] = true;
      ++cols;
    }

    cout << (n - rows) * (n - cols);
    cout << (i + 1 < m ? ' ' : '\n');
  }
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
