#include <bits/stdc++.h>

#define int long long

using namespace std;

void solve() {
  int n;
  cin >> n;

  vector<pair<int, int>> a(n);
  for (int i = 0; i < n; ++i) {
    cin >> a[i].second >> a[i].first;
  }

  sort(a.begin(), a.end());

  set<int> s;

  int ans = 0;

  for (int i = 0; i < n; ++i) {
    int start = a[i].second;
    int end = a[i].first;
    ans += distance(s.lower_bound(start), s.end());
    s.insert(start);
  }

  cout << ans << endl;
}

int32_t main() {
  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}