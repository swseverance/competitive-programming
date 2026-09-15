#include <bits/stdc++.h>
#include <utility>

using namespace std;

#define int long long

int ceil_div(int a, int b) { return (a + b - 1) / b; }



void solve() {
  int n;
  cin >> n;

  vector<pair<int, int>> pairs(n);
  for (int i = 0; i < n; ++i) {
    cin >> pairs[i].first >> pairs[i].second;
  }

  set<pair<int, int>> visited;
  int groups = 0;
  for (auto coordinates : pairs) {
    if (visited.count(coordinates))
      continue;
    ++groups;
    int x = coordinates.first;
    int y = coordinates.second;

  }
  
  cout << groups << endl;
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int numTests = 1;
  // cin >> numTests;

  while (numTests--)
    solve();
}
