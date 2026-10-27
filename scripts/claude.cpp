#include <bits/stdc++.h>
using namespace std;

static void solve() {
  int n;
  cin >> n;

  vector<string> names(n);
  vector<long long> a(n);
  for (int i = 0; i < n; ++i) cin >> names[i] >> a[i];

  vector<int> idx(n);
  for (int i = 0; i < n; ++i) idx[i] = i;
  stable_sort(idx.begin(), idx.end(), [&](int x, int y) { return a[x] < a[y]; });

  vector<long long> height(n);
  height[idx[0]] = 1000000000LL;
  for (int i = 1; i < n; ++i) {
    height[idx[i]] = height[idx[i - 1]] - (a[idx[i]] == a[idx[i - 1]] ? 0 : 1);
  }

  vector<pair<string, long long>> queue;
  queue.reserve(n);
  bool ok = true;
  for (int i = 0; i < n; ++i) {
    int p = idx[i];
    long long cnt = a[p];
    if ((long long)queue.size() < cnt) {
      ok = false;
      break;
    }
    queue.insert(queue.begin() + cnt, {names[p], height[p]});
  }

  if (!ok) {
    cout << -1 << "\n";
    return;
  }
  for (auto& pr : queue) cout << pr.first << " " << pr.second << "\n";
}

int main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;
  while (t--) solve();
  return 0;
}
