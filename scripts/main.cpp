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
  int x, y, z;
  cin >> x >> y >> z;

  int rock = 0;
  int scissor = 1;
  int paper = 2;

  vector<pair<int, int>> pairs = {
    {x, rock}, {y, scissor}, {z, paper}
  };

  sort(pairs.begin(), pairs.end());

  int type = pairs[2].second;

  char ch;

  if (type == rock) {
    ch = 'P';
  } else if (type == scissor) {
    ch = 'R';
  } else if (type == paper) {
    ch = 'S';
  }

  for (int i = 0; i < (x + y + z); ++i)
    cout << ch;
  cout << endl;
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
