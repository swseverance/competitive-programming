#include <bits/stdc++.h>

#define int long long

using namespace std;

void dfs(int u, map<int, vector<int>> &graph, set<int> &visited) {
  if (visited.count(u))
    return;

  visited.insert(u);

  vector<int> children = graph[u];

  for (auto child : children)
    dfs(child, graph, visited);

  cout << u << " ";
}

void solve() {
  int n;
  cin >> n;

  map<int, vector<int>> graph;
  for (int i = 0; i < n; ++i) {
    int from, to;
    cin >> from >> to;
    graph[from].push_back(to);
    graph[to].push_back(from);
  }

  int start = -1;
  for (auto it = graph.begin(); it != graph.end(); ++it) {
    if (it->second.size() == 1) {
      start = it->first;
    }
  }

  set<int> visited;

  dfs(start, graph, visited);

  cout << endl;
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
