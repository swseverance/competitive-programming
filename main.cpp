#include <bits/stdc++.h>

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

vector<int> divisors(int n) {
  set<int> set;

  for (int i = 1; i * i <= n; ++i) {
    if (n % i == 0) {
      int j = n / i;
      set.insert(i);
      if (j != i)
        set.insert(j);
    }
  }

  return {set.begin(), set.end()};
};

int square_root(int n) {
  int ans = 0;

  for (int k = 1 << 30; k != 0; k /= 2) {
    if ((ans + k) * (ans + k) <= n) {
      ans += k;
    }
  }

  return ans;
}

void solve() {
  int n, m;
  cin >> n >> m;

  int a[n][m];
  for (int i = 0; i < n; ++i) {
    for (int j = 0; j < m; ++j) {
      cin >> a[i][j];
    }
  }

  set<int> ones;
  for (int i = 0; i < n; ++i) {
    for (int j = 0; j < m; ++j) {
      ones.insert(a[i][j]);
    }
  }

  set<int> twos;
  for (int i = 0; i < n; ++i) {
    for (int j = 0; j < m; ++j) {
      bool adjacent = false;
      if (i > 0 && a[i - 1][j] == a[i][j])
        adjacent = true;
      if (j > 0 && a[i][j - 1] == a[i][j])
        adjacent = true;
      if (adjacent) {
        ones.erase(a[i][j]);
        twos.insert(a[i][j]);
      }
    }
  }

  int ans = INT_MAX;
  for (auto it = ones.begin(); it != ones.end(); ++it) {
    ans = min(ans, (int)(ones.size() - 1 + 2 * twos.size()));
  }
  for (auto it = twos.begin(); it != twos.end(); ++it) {
    ans = min(ans, (int)(ones.size() + 2 * (twos.size() - 1)));
  }

  cout << ans << endl;
}

int32_t main() {
  ios::sync_with_stdio(0);

  cin.tie(0);

  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}