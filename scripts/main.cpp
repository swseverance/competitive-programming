#include <bits/stdc++.h>

#define int long long

using namespace std;

void solve() {
  int k;
  cin >> k;

  string s;
  cin >> s;

  char max_letter = 'a' + k - 1;
  for (int i = 0; i < s.size(); ++i) {
    if (s[i] != '?' && s[i] >= max_letter) {
      cout << "IMPOSSIBLE" << endl;
      return;
    }
  }

  vector<int> have(k, false);
  for (int i = 0, j = s.size() - 1; i <= j; ++i, --j) {
    if (s[i] == '?' && s[j] == '?') {

    } else if (s[i] == '?' && s[j] != '?') {
      s[i] = s[j];
      have[s[i] - 'a'] = true;
    } else if (s[i] != '?' && s[j] == '?') {
      s[j] = s[i];
      have[s[i] - 'a'] = true;
    } else if (s[i] != '?' && s[j] != '?') {
      if (s[i] != s[j]) {
        cout << "IMPOSSIBLE" << endl;
        return;
      }
      have[s[i] - 'a'] = true;
    }
  }

  int j = s.size() / 2;
  int i = s.size() % 2 ? (j - 1) : j;
  while (i >= 0 && j < s.size()) {
    if (s[i] == '?' && s[j] == '?') {
      char c = 'A';
      for (int r = k - 1; k >= 0; --i) {
        if (have[r] == false) {
          c = 'a' + r;
          have[r] = true;
          break;
        }
      }
      if (c != 'A') {
        s[i] = s[j] = c;
      }
    }
    --i;
    ++j;
  }
  for (int i = 0, j = s.size() - 1; i <= j; ++i, --j) {
    if (s[i] == '?' && s[j] == '?')
      s[i] = s[j] = 'a';
  }
  cout << s << endl;
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
