#include <algorithm>
#include <bits/stdc++.h>
#include <tuple>
#include <utility>

#define int long long

using namespace std;

int ceilDiv(int a, int b) {
  int q = a / b, r = a % b;
  if (r != 0 && ((r < 0) == (b < 0)))
    ++q;
  return q;
}

void solve() {
  int n;
  cin >> n;

  vector<int> a(n);
  for (int i = 0; i < n; ++i)
    cin >> a[i];

  vector<bool> informed(n, false);
  informed[0] = true;
  vector<pair<int, int>> pairs;
  for (int i = 0; i < n; ++i) {
    if (informed[i] && a[i] > 0) {
      for (int j = 0; j < n; ++j) {
        if (j == i)
          continue;
        if (informed[j])
          continue;
        if (a[i] == 1)
          continue;
        if (a[j] > 0)
          continue;
        --a[i];
        informed[j] = true;
        pairs.push_back(make_pair(i, j));
      }

      for (int j = 0; j < n; ++j) {
        if (j == i)
          continue;
        if (informed[j])
          continue;
        if (a[j] == 0)
          continue;
        --a[i];
        informed[j] = true;
        pairs.push_back(make_pair(i, j));
      }
    }
  }

  for (int i = 0; i < n; ++i) {
    if (informed[i] == false) {
      cout << -1 << '\n';
      return;
    }
  }

  cout << pairs.size() << '\n';
  for (auto p : pairs)
    cout << p.first + 1 << ' ' << p.second + 1 << '\n';
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
