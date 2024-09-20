#include <bits/stdc++.h>

#define int long long

using namespace std;

void solve() {
  int n;
  cin >> n;

  string s = "";

  while (s.size() < n) {
    int response;

    cout << "? " << s << "0" << endl;

    cin >> response;

    if (response) {
      s += '0';
      continue;
    }

    cout << "? " << s << "1" << endl;

    cin >> response;

    if (response) {
      s += '1';
      continue;
    }

    break;
  }

  while (s.size() < n) {
    int response;

    cout << "? " << "0" << s << endl;

    cin >> response;

    if (response) {
      s = '0' + s;
      continue;
    } else {
      s = '1' + s;
    }
  }

  cout << "! " << s << endl;
}

int32_t main() {
  ios_base::sync_with_stdio(0);
  cin.tie(0);

  int num_tests = 1;

  cin >> num_tests;

  while (num_tests--)
    solve();
}