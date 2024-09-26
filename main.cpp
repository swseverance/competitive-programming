#include <bits/stdc++.h>

#define int long long

int INF = 2e15 + 20;

using namespace std;

void dfs(vector<vector<int>> &map, vector<int> &a, int node) {
  if (map[node].size()) {
    for (int child : map[node]) {
      dfs(map, a, child);
    }

    int minimum = INF;

    for (int child : map[node]) {
      minimum = min(minimum, a[child]);
    }

    if (a[node] >= minimum) {
      a[node] = minimum;
    } else {
      a[node] = (a[node] + minimum) / 2;
    }
  }
}

void solve() {
  int n;
  cin >> n;

  vector<int> a(n + 1);
  for (int i = 0; i < n; ++i) {
    cin >> a[i + 1];
  }

  vector<vector<int>> map(n + 1);

  for (int i = 0; i < n - 1; ++i) {
    int child = i + 2;
    int parent;
    cin >> parent;
    map[parent].push_back(child);
  }
  int ans = a[1];

  dfs(map, a, 1);


  if (map[1].size()) {
    int minimum = a[map[1][0]];
    for (int child : map[1])
      minimum = min(minimum, a[child]);
    ans += minimum;
  }
  cout << ans << endl;
}

int32_t main() {
  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}