#include <bits/stdc++.h>
#include <set>

#define int long long

using namespace std;

void solve() {
  int n;
  cin >> n;

  vector<vector<int>> graph(n + 1);
  for (int i = 0; i < n - 1; ++i) {
    int from, to;
    cin >> from >> to;
    graph[from].push_back(to);
    graph[to].push_back(from);
  }

  multiset<int> counts;
  for (int i = 1; i <= n; ++i) {
    counts.insert(graph[i].size());
  }

  int ans = 0;
  for (int u = 1; u <= n; ++u) {
    // first remove u from the multiset
    counts.erase(counts.find(graph[u].size()));

    for (int v : graph[u]) {
      counts.erase(counts.find(graph[v].size()));
    }
    for (int v : graph[u]) {
      counts.insert(graph[v].size() - 1);
    }

    ans = max(ans, (int)graph[u].size() + *counts.rbegin() - 1);

    for (int v : graph[u]) {
      counts.erase(counts.find(graph[v].size() - 1));
    }
    for (int v : graph[u]) {
      counts.insert(graph[v].size());
    }

    counts.insert(graph[u].size());
  }

  cout << ans << endl;
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
