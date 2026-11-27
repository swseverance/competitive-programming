#include <bits/stdc++.h>
using namespace std;

void solve() {
  int n;
  scanf("%d", &n);

  vector<int> l(n), r(n);
  for (int i = 0; i < n; ++i)
    scanf("%d %d", &l[i], &r[i]);

  // lessons in order of start time
  vector<int> order(n);
  iota(order.begin(), order.end(), 0);
  sort(order.begin(), order.end(), [&](int a, int b) { return l[a] < l[b]; });

  // try cancelling each lesson: the rest are fine if each one starts no earlier than the previous one ends
  vector<int> answer;
  for (int skip = 0; skip < n; ++skip) {
    bool ok = true;
    int lastEnd = 0;
    for (int i : order) {
      if (i == skip)
        continue;
      if (l[i] < lastEnd) {
        ok = false;
        break;
      }
      lastEnd = r[i];
    }
    if (ok)
      answer.push_back(skip + 1);
  }

  printf("%d\n", (int)answer.size());
  if (!answer.empty()) {
    for (size_t i = 0; i < answer.size(); ++i)
      printf("%d%c", answer[i], i + 1 == answer.size() ? '\n' : ' ');
  }
}

int main() {
  int t = 1;
  scanf("%d", &t);

  while (t--)
    solve();

  return 0;
}
