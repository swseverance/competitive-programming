#include <bits/stdc++.h>

#define int long long

using namespace std;

void solve() {
  int n;
  cin >> n;

  vector<vector<int>> adj(n + 1);
  vector<pair<int, int>> edges(n - 1);
  for (int i = 0; i < n - 1; ++i) {
    int u, v;
    cin >> u >> v;
    adj[u].push_back(v);
    adj[v].push_back(u);
    edges[i] = {u, v};
  }

  vector<int> order(n);
  for (int i = 0; i < n; ++i)
    order[i] = i + 1;
  sort(order.begin(), order.end(), [&](int x, int y) { return adj[x].size() > adj[y].size(); });

  int ans = 0;
  for (auto [u, v] : edges)
    ans = max(ans, (int)adj[u].size() + (int)adj[v].size() - 2);

  vector<int> mark(n + 1, 0);
  for (int u = 1; u <= n; ++u) {
    mark[u] = u;
    for (int w : adj[u])
      mark[w] = u;
    for (int w : order) {
      if (mark[w] == u)
        continue;
      ans = max(ans, (int)adj[u].size() + (int)adj[w].size() - 1);
      break;
    }
  }
  cout << ans << '\n';
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
