#include <bits/stdc++.h>
using namespace std;

int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);

    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> a(n);
        for (auto &x : a) cin >> x;
        sort(a.begin(), a.end());
        long long moves = 0;
        for (int i = 0; i < n; i++) {
            moves += llabs(a[i] - (long long)(i + 1));
        }
        cout << moves << "\n";
    }
    return 0;
}
