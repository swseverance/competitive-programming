#include <bits/stdc++.h>

#define int long long

using namespace std;

void solve() {
  int n;
  cin >> n;

  vector<vector<int>> distances(n, vector<int>(n));
  for (int i = 0; i < n; ++i)
    for (int j = 0; j < n; ++j)
      cin >> distances[i][j];

  int k;
  cin >> k;

  for (int i = 0; i < k; ++i) {
    int a, b, c;
    cin >> a >> b >> c;
    --a;
    --b;

    distances[a][b] = min(distances[a][b], c);
    distances[b][a] = min(distances[b][a], c);

    for (int u = 0; u < n; ++u) {
      // travel from b to a to u
      int distanceTravelled = c + distances[a][u];
      // have we found a shorter path from b to u?
      if (distanceTravelled < distances[b][u]) {
        distances[b][u] = distanceTravelled;
        distances[u][b] = distanceTravelled;
      }
    }

    for (int u = 0; u < n; ++u) {
      // travel from a to b to u
      int distanceTravelled = c + distances[b][u];
      // have we found a shorter path from a to u?
      if (distanceTravelled < distances[a][u]) {
        distances[a][u] = distanceTravelled;
        distances[u][a] = distanceTravelled;
      }
    }

    int total = 0;
    for (int j = 0; j < n; ++j)
      for (int l = 0; l < n; ++l)
        total += distances[j][l];

    cout << total / 2 << " \n"[i == k - 1];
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
