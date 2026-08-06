#include <bits/stdc++.h>
using namespace std;

void solve() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (auto &x : a) cin >> x;

    int cnt = 0;
    for (int i = 0; i < n; i++) {
        cnt += (a[i] % 2 != (i + 1) % 2);
    }

    cout << (cnt == 0 || cnt == n ? "YES" : "NO") << '\n';
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) solve();
}
