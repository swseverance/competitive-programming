#include <bits/stdc++.h>

#define int long long

using namespace std;

// Max t achievable (best arrangement) using r available ones, so that every
// window of length k has at least t ones, given string length n (q = n/k, rem = n%k).

static int xStar(int r, int q, int rem, int k) {
  if (r <= 0) return 0;
  int thresh = q * (k - rem);
  int t;
  if (r <= thresh) t = r / q;
  else t = (r + (k - rem)) / (q + 1);
  if (t > k) t = k;
  return t;
}

void solve() {
  int n, k;
  cin >> n >> k;
  string s;
  cin >> s;

  int o = 0;
  for (char c : s) o += (c == '1');

  int q = n / k, rem = n % k;
  int mMin = q; // r_min(1)

  bool aliceWins = true;
  while (o > k) {
    int r = o - k;
    if (r < mMin) { aliceWins = false; break; }
    int t = xStar(r, q, rem, k);
    if (t <= 0) { aliceWins = false; break; }
    o -= t;
  }

  cout << (aliceWins ? "Alice" : "Bob") << "\n";
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
