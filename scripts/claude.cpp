#include <bits/stdc++.h>

using namespace std;

void solve() {
  int n, m, s, t;
  cin >> n >> m >> s >> t;

  vector<vector<int>> adj(n + 1);
  for (int i = 0; i < m; ++i) {
    int a, b;
    cin >> a >> b;
    adj[a].push_back(b);
  }

  vector<int> minNeighbor(n + 1, -1);
  for (int u = 1; u <= n; ++u) {
    if (!adj[u].empty())
      minNeighbor[u] = *min_element(adj[u].begin(), adj[u].end());
  }

  const int INF = INT_MAX;
  vector<int> dist(n + 1, INF);
  vector<bool> visited(n + 1, false);
  deque<int> dq;

  dist[s] = 0;
  dq.push_back(s);

  while (!dq.empty()) {
    int u = dq.front();
    dq.pop_front();
    if (visited[u])
      continue;
    visited[u] = true;

    if (minNeighbor[u] != -1) {
      int v = minNeighbor[u];
      if (dist[v] > dist[u]) {
        dist[v] = dist[u];
        dq.push_front(v);
      }
    }

    for (int v : adj[u]) {
      if (dist[v] > dist[u] + 1) {
        dist[v] = dist[u] + 1;
        dq.push_back(v);
      }
    }
  }

  cout << (dist[t] == INF ? -1 : dist[t]) << "\n";
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
