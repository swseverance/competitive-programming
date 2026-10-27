#include <bits/stdc++.h>

#define int long long

using namespace std;

int ceilDiv(int a, int b) {
  int q = a / b, r = a % b;
  if (r != 0 && ((r < 0) == (b < 0)))
    ++q;
  return q;
}

struct Person {
  string name;
  int count;
  int height;
};

void solve() {
  int n;
  cin >> n;

  vector<Person> a(n);
  for (int i = 0; i < n; ++i) {
    cin >> a[i].name >> a[i].count;
  }

  sort(a.begin(), a.end(),
       [](const Person &a, const Person &b) { return a.count < b.count; });

  a[0].height = 1000000000;
  for (int i = 1; i < n; ++i) {
    a[i].height = a[i - 1].height - (a[i].count == a[i - 1].count ? 0 : 1);
  }

  vector<pair<string, int>> queue;
  for (int i = 0; i < n; ++i) {
    if (queue.size() < a[i].count) {
      cout << -1 << endl;
      return;
    }
    vector<pair<string, int>> extra;
    while (queue.size() > a[i].count) {
      auto p = queue.back();
      queue.pop_back();
      extra.push_back(p);
    }
    queue.push_back(make_pair(a[i].name, a[i].height));
    while (extra.size()) {
      auto p = extra.back();
      extra.pop_back();
      queue.push_back(p);
    }
  }
  for (int i = 0; i < n; ++i)
    cout << queue[i].first << ' ' << queue[i].second << endl;
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
