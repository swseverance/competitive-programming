#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef long long ll;

void solve(void);

int main(void) {
  int t = 1;
  scanf("%d", &t);

  while (t--)
    solve();
}

int even[50];
int odd[50];

void solve() {
  int n;
  scanf("%d", &n);

  if (n < 4) {
    printf("-1\n");
    return;
  }

  if (n % 2) {
    for (int i = n - 1; i > 0; --i)
      printf("%d ", i);
    printf("%d\n", n);
  } else {
    for (int i = n; i > 0; --i)
      printf("%d%c", i, i == 1 ? '\n' : ' ');
  }
}
