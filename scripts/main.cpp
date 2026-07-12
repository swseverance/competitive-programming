#include <bits/stdc++.h>

using namespace std;

#define int long long

void solve() {
  int n, h, k;
  cin >> n >> h >> k;

  vector<int> a(n);
  for (int i = 0; i < n; ++i) cin >> a[i];

  vector<int> pre(n + 1, 0);
  for (int i = 0; i < n; ++i) pre[i + 1] = pre[i] + a[i];

  if (h % pre[n] == 0) {
    int times = h / pre[n];
    cout << times * n + (times - 1) * k << "\n";
    return;
  }

  vector<int> maximums(n, LLONG_MIN);
  for (int i = n - 2; i >= 0; --i) maximums[i] = max(maximums[i + 1], a[i + 1]);

  int times = h / pre[n];
  int time = times * (n + k);
  h -= times * pre[n];

  int minimum = a[0];
  for (int i = 0; i < n - 1; ++i) {
    minimum = min(minimum, a[i]);
    int sum = pre[i + 1];
    if (maximums[i] >= minimum) sum += maximums[i] - minimum;
    if (sum >= h) {
      cout << time + i + 1 << "\n";
      return;
    }
  }

  cout << time + n << "\n";
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int numTests;
  cin >> numTests;

  while (numTests--)
    solve();

  return 0;
}
