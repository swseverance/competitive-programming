#include <bits/stdc++.h>
using namespace std;

static void solve() {
  long long n, m, v;
  cin >> n >> m >> v;

  long long k = n - 2;              // size of the "big" side
  long long minEdges = n - 1;       // spanning tree lower bound
  long long maxExtra = k * (k - 1) / 2;

  if (m < minEdges || m > minEdges + maxExtra) {
    cout << "-1\n";
    return;
  }

  long long a = (v != 1) ? 1 : 2;   // the lone node on the small side
  vector<long long> B;
  B.reserve(k);
  for (long long node = 1; node <= n; ++node) {
    if (node != v && node != a) B.push_back(node);
  }

  vector<pair<long long, long long>> edges;
  edges.reserve(m);

  edges.push_back({v, a});
  if (k >= 1) edges.push_back({v, B[0]});
  for (long long i = 1; i < k; ++i) edges.push_back({B[i - 1], B[i]});

  long long extra = m - minEdges;

  for (long long i = 1; i < k && extra > 0; ++i) {
    edges.push_back({v, B[i]});
    --extra;
  }

  for (long long i = 0; i < k && extra > 0; ++i) {
    for (long long j = i + 2; j < k && extra > 0; ++j) {
      edges.push_back({B[i], B[j]});
      --extra;
    }
  }

  for (auto& e : edges) cout << e.first << " " << e.second << "\n";
}

int main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;
  while (t--) solve();
  return 0;
}
