#include <stdio.h>

void solve(void);

int main(void) {
  int t = 1;
  scanf("%d", &t);

  while (t--)
    solve();
}

void solve(void) {
  int l, a, b;
  scanf("%d %d %d", &l, &a, &b);
  
  int st[l];
  int bl[l];
  for (int i = 0; i < l; ++i)
    st[i] = bl[i] = 0;

  int a_pos = 0;
  while (st[a_pos] == 0) {
    ++st[a_pos];
    a_pos = (a_pos + a) % l;
  }

    int b_pos = 0;
  while (bl[b_pos] == 0) {
    ++bl[b_pos];
    b_pos = (b_pos + b) % l;
  }

  int ans = 0;
  for (int i = 0; i < l; ++i) {
    if (st[i] && bl[i])
      ++ans;
  }

  printf("%d\n", ans);
}
