#include <bits/stdc++.h>

using namespace std;

#define int long long

void solve() {
  int a, b, c;
  cin >> a >> b >> c;
  if (a >= b)
    cout << a + c - b << endl;
  else 
    cout << max(abs(a - b), abs(a + c - b)) << endl; 
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int numTests = 1;
  cin >> numTests;

  while (numTests--)
    solve();
}
