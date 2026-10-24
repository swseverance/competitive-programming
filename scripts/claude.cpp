#include <bits/stdc++.h>

using namespace std;

bool feasible(long long Dl, long long Dr, long long L) {
  return min(2 * Dl + Dr, Dl + 2 * Dr) <= L;
}

void solve() {
  int n, s;
  long long L;
  cin >> n >> s >> L;
  --s;

  vector<long long> a(n - 1);
  for (int i = 0; i < n - 1; ++i) cin >> a[i];

  vector<long long> pre(n - 1);
  pre[0] = a[0];
  for (int i = 1; i < n - 1; ++i) pre[i] = pre[i - 1] + a[i];

  auto pos = [&](int town) { return town == 0 ? 0LL : pre[town - 1]; };

  long long cs = pos(s);
  int r = n - 1;
  int best = 1;

  for (int l = s; l >= 0; --l) {
    long long Dl = cs - pos(l);
    if (Dl > L) break;
    while (r > s && !feasible(Dl, pos(r) - cs, L)) --r;
    best = max(best, r - l + 1);
  }

  // cout << best << '\n';
}

int main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--) solve();
}
