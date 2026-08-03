#include <bits/stdc++.h>

using namespace std;

#define int long long

void solve() {
  int n, h, l;
  cin >> n >> h >> l;

  int maximum = max(h, l);
  int minimum = min(h, l);

  vector<int> a(n);
  for (int i = 0; i < n; ++i)
    cin >> a[i];

  sort(a.begin(), a.end());

  int ans = 0;
  int i = 0;
  int j = n - 1;
  while (i < j) {
    if (a[j] > maximum) {
      --j;
      continue;
    }
    if (a[i] > minimum) {
      break;
    }
    ++ans;
    ++i;
    --j;
  }

  cout << ans << endl;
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
