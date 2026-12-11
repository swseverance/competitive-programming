#include <bits/stdc++.h>

#define int long long

using namespace std;

void solve() {
  int n, x;
  cin >> n >> x;

  vector<int> a(n);
  for (int i = 0; i < n; ++i)
    cin >> a[i];

  string ans = "";
  for (int i = n - 1; i >= 0; --i) {
    if (i == n - 1) {
      // we are looking at the last element. let's make it as large as possible.
      int addition = a[i] + x;
      int multiplication = a[i] * x;

      if (addition >= multiplication) {
        a[i] = addition;
        ans += '+';
      } else {
        a[i] = multiplication;
        ans += '*';
      }
    } else {
      // the element we are looking at is not the last.

      if (a[i] > a[i + 1]) {
        // nothing can be done to make this element smaller than the next. we are done
        cout << -1 << endl;
        return;
      }

      int addition = a[i] + x;
      int multiplication = a[i] * x;
      if (addition >= multiplication) {
        a[i] = addition;
        ans += '+';
      } else {
        a[i] = multiplication;
        ans += '*';
      }
    }
  }

  reverse(ans.begin(), ans.end());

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
