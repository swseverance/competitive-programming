#include <bits/stdc++.h>

#define int long long
#define INF 0x3f3f3f3f
#define MOD 1000000007

using namespace std;

int ceil(int a, int b) { return (a + b - 1) / b; }

int sum_range(int from, int to) {
  if (from > to)
    return sum_range(to, from);
  return (to * (to + 1)) / 2 - (from * (from - 1)) / 2;
}

int bin_pow_mod(int a, int b) {
  int r = 1;

  while (b > 0) {
    if (b & 1)
      r = (r * a) % MOD;
    b /= 2;
    a = (a * a) % MOD;
  }

  return r;
};

int gcd(int a, int b) {
  while (b) {
    int tmp = a % b;
    a = b;
    b = tmp;
  }
  return a;
};

bool check(string &s, int i) {
  if (i + 3 < s.size()) {
    return (s[i] == '1' && s[i + 1] == '1' && s[i + 2] == '0' &&
            s[i + 3] == '0');
  }
  return false;
};

void solve() {
  string s;
  cin >> s;

  int q;
  cin >> q;

  unordered_set<int> set;

  for (int i = 0; i < s.size(); ++i) {
    if (check(s, i)) {
      set.insert(i);
    }
  }

  for (int i = 0; i < q; ++i) {
    int index;
    cin >> index;
    --index;

    int ch;
    cin >> ch;

    s[index] = ch == 1 ? '1' : '0';

    for (int j = index; j >= 0 && j > index - 4; --j) {
      set.erase(j);
      if (check(s, j)) {
        set.insert(j);
      }
    }

    cout << (set.size() ? "YES" : "NO") << endl;
  }
}

int32_t main() {
  ios::sync_with_stdio(0);

  cin.tie(0);

  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}
