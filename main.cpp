#include <bits/stdc++.h>

using namespace std;

void solve() {
  long long n;
  cin >> n;

  vector<pair<long long, long long>> pairs;
  map<long long, long long> horizontal;
  map<long long, long long> vertical;

  for (long long i = 0; i < n; ++i) {
    long long x, y;
    cin >> x >> y;
    pairs.push_back(make_pair(x, y));
    ++horizontal[x];
    ++vertical[y];
  }

  if (n == 1) {
    cout << 1 << endl;
    return;
  }

  long long ans = LLONG_MAX;

  for (long long i = 0; i < n; ++i) {
    long long x = pairs[i].first;
    long long y = pairs[i].second;
    --horizontal[x];
    --vertical[y];

    if (horizontal[x] == 0) {
      horizontal.erase(x);
    }

    if (vertical[y] == 0) {
      vertical.erase(y);
    }

    long long left = horizontal.begin()->first;
    long long right = prev(horizontal.end())->first;
    long long top = vertical.begin()->first;
    long long bottom = prev(vertical.end())->first;

    long long width = right - left + 1;
    long long height = bottom - top + 1;

    if (height * width == n - 1) {
      ans = min(ans, min((height + 1) * width, height * (width + 1)));
    } else {
      ans = min(ans, height * width);
    }

    ++horizontal[x];
    ++vertical[y];
  }

  cout << ans << endl;
}

int main() {
  ios::sync_with_stdio(0);

  cin.tie(0);

  long long num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}