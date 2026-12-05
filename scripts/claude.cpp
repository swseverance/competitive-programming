#include <bits/stdc++.h>
using namespace std;

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    string out;
    while (t--) {
        int n;
        scanf("%d", &n);
        int m = 1;
        while (m <= n) m <<= 1;
        out += to_string(2 * m - 1);
        out += "\n0";
        for (int i = 1; i < m; i++) {
            out += ' ';
            out += to_string(i & -i);
            out += " 0";
        }
        out += '\n';
    }
    fputs(out.c_str(), stdout);
    return 0;
}
