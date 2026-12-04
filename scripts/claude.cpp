#include <bits/stdc++.h>
using namespace std;

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        scanf("%d", &n);
        int odd = 0;
        for (int i = 0; i < n; i++) {
            int x;
            scanf("%d", &x);
            odd += x & 1;
        }
        int even = n - odd;
        bool lose = (odd == 1 && even == 1) || (odd == 3 && even == 0);
        puts(lose ? "Larpity" : "Moggity");
    }
    return 0;
}
