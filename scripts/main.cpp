#include <bits/stdc++.h>
#include <utility>

#define int long long

using namespace std;

void solve() {
  int n;
  cin >> n;

  vector<int> a(n);
  for (int i = 0; i < n; ++i)
    cin >> a[i];

  multiset<int> leftS;
  multiset<int> rightS;
  for (int i = 0; i < n; ++i)
    rightS.insert(a[i]);

  for (int middle = 0; middle < n; ++middle) {
    rightS.erase(rightS.find(a[middle]));

    if (middle > 0 && middle < n - 1) {
      int leftMax = *leftS.rbegin();
      int leftMin = *leftS.begin();
      int rightMax = *rightS.rbegin();
      int rightMin = *rightS.begin();
      if (leftMax > a[middle] && a[middle] < rightMax) {
        int left = middle - 1;
        while (left > 0 && a[left] != leftMax)
          --left;
        int right = middle + 1;
        while (right < n && a[right] != rightMax)
          ++right;
        cout << 3 << endl;
        cout << left + 1 << ' ' << middle + 1 << ' ' << right + 1 << endl;
        return;
      } else if (leftMin < a[middle] && a[middle] > rightMin) {
        int left = middle - 1;
        while (left > 0 && a[left] != leftMin)
          --left;
        int right = middle + 1;
        while (right < n && a[right] != rightMin)
          ++right;
        cout << 3 << endl;
        cout << left + 1 << ' ' << middle + 1 << ' ' << right + 1 << endl;
        return;
      }
    }

    leftS.insert(a[middle]);
  }

  cout << 0 << endl;
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
