#include <bits/stdc++.h>
using namespace std;

int parent[2001];

int find(int x) {
  while (parent[x] != x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

void unite(int a, int b) {
  a = find(a);
  b = find(b);
  if (a != b) parent[a] = b;
}

int main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int numTests;
  cin >> numTests;

  while (numTests--) {
    int n;
    cin >> n;
    for (int i = 0; i <= 2000; ++i) parent[i] = i;
    set<int> used;
    for (int i = 0; i < n; ++i) {
      int x, y;
      cin >> x >> y;
      int yid = y + 1000;
      used.insert(x);
      used.insert(yid);
      unite(x, yid);
    }
    set<int> roots;
    for (int node : used) roots.insert(find(node));
    cout << (int)roots.size() - 1 << "\n";
  }
}
