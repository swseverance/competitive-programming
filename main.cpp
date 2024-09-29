#include <bits/stdc++.h>

#define int long long

using namespace std;

int dfs(vector<vector<int>> &tree, vector<int> &a, int vertex) {
  if (!tree[vertex].size()) {
    return a[vertex];
  }

  int minimum = 1e12;

  for (int child : tree[vertex]) {
    minimum = min(minimum, dfs(tree, a, child));
  }

  if (vertex == 1)
    return a[vertex] + minimum;
  else {
    if (a[vertex] >= minimum)
      return minimum;
    else
      return (a[vertex] + minimum) / 2;
  }
}

void solve() {
  int n;
  cin >> n;

  vector<int> a(n + 1);
  for (int i = 0; i < n; ++i) {
    int vertex = i + 1;
    cin >> a[vertex];
  }

  vector<vector<int>> tree(n + 1);
  for (int i = 0; i < n - 1; ++i) {
    int vertex = i + 2;
    int parent;
    cin >> parent;
    tree[parent].push_back(vertex);
  }

  cout << dfs(tree, a, 1) << endl;
}

int32_t main() {
  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}