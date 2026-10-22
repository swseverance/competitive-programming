#include <bits/stdc++.h>

using namespace std;

void solve() {
  int n;
  cin >> n;
  string s;
  cin >> s;

  vector<int> prefixO(n + 1, 0);
  for (int i = 1; i <= n; ++i) prefixO[i] = prefixO[i - 1] + (s[i - 1] == 'o');

  vector<int> xPos;
  for (int i = 0; i < n; ++i) if (s[i] == 'x') xPos.push_back(i);
  int m = xPos.size();

  vector<int> ans(n + 1);
  int j = 0;
  for (int k = 1; k <= n; ++k) {
    while (j < m && xPos[j] < k) ++j;

    int h0 = prefixO[k];
    int extra;
    if (h0 == 0) {
      extra = 0;
    } else {
      long long idx = (long long)j + h0 - 1;
      if (idx < m) extra = xPos[idx] - k + 1;
      else extra = n - k;
    }

    ans[k] = k + extra;
  }

  for (int k = 1; k <= n; ++k) cout << ans[k] << '\n';
}

int main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--) solve();
}
