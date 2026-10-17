#include <bits/stdc++.h>

#define int long long

using namespace std;

int ceilDiv(int a, int b) {
  int q = a / b, r = a % b;
  if (r != 0 && ((r < 0) == (b < 0)))
    ++q;
  return q;
}

void solve() {
  
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
