#include<bits/stdc++.h>
using namespace std;

int main(){
    int t;
    scanf("%d", &t);

    while(t--){
        int n;
        scanf("%d", &n);

        vector<long long> a(n);
        for(auto& z : a) scanf("%lld", &z);

        sort(a.begin(), a.end());

        long long cost = 0;
        for(int i = 0; i < n - 1; i++){
            cost += (a[i + 1] - a[i]) * min(i + 1, n - i - 1);
        }

        printf("%lld %lld\n", cost, a[n - 1] - a[0]);
    }

    return 0;
}
