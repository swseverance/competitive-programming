#include <bits/stdc++.h>

#define int long long
#define INF 0x3f3f3f3f

using namespace std;

int sum_range(int from, int to) {
  return (to * (to + 1)) / 2 - (from * (from - 1)) / 2;
}

vector<int> divisors(int n) {
  vector<int> res;

  for (int i = 1; i * i <= n; ++i) {
    if (n % i == 0) {
      int j = n / i;
      res.push_back(i);
      if (j != i)
        res.push_back(j);
    }
  }

  sort(res.begin(), res.end());

  return res;
};

void solve() {
  int p, q;
  cin >> p >> q;
  if (p % q) {
    cout << p << endl;
  } else {
    int ans = 0;
    vector<int> d = divisors(q);
    for (auto divisor : d) {
      if (divisor == 1)
        continue;
      int temp_p = p;
      while (temp_p % divisor == 0)
        temp_p /= divisor;
      int temp_q = q;
      int count = 0;
      while (temp_q % divisor == 0) {
        temp_q /= divisor;
        ++count;
      }
      for (int i = 0; i < count - 1; ++i)
        temp_p *= divisor;
      ans = max(ans, temp_p);
    }
    cout << ans << endl;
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