#include <bits/stdc++.h>

#define int long long

using namespace std;

// OrderedMap/OrderedSet (JS: custom red-black tree) -> std::map / std::set,
// already red-black trees under the hood.
// Queue                (JS: custom ring-buffer class) -> std::queue
// PriorityQueue         (JS: custom binary heap)       -> std::priority_queue
// gcd/lcm                                              -> std::gcd / std::lcm (<numeric>)
// abs, min, max                                        -> std::abs, std::min, std::max

// JS Math.floor(a/b) / Math.ceil(a/b) round toward -inf/+inf; C++ integer
// division truncates toward 0, so negative operands need explicit handling.
int floorDiv(int a, int b) {
  int q = a / b, r = a % b;
  if (r != 0 && ((r < 0) != (b < 0))) --q;
  return q;
}

int ceilDiv(int a, int b) {
  int q = a / b, r = a % b;
  if (r != 0 && ((r < 0) == (b < 0))) ++q;
  return q;
}

vector<int> getFactors(int n) {
  vector<int> factors;
  for (int i = 1; i * i <= n; ++i) {
    if (n % i == 0) {
      factors.push_back(i);
      if (i != n / i) factors.push_back(n / i);
    }
  }
  sort(factors.begin(), factors.end());
  return factors;
}

// integers in range [a, b] divisible by x
int countDivisibleBy(int a, int b, int x) {
  return floorDiv(b, x) - floorDiv(a - 1, x);
}

// sum of integers in range [start, end]
int sumRange(int start, int end) {
  return (start + end) * (end - start + 1) / 2;
}

// All permutations of a. Unlike the JS swap-based generator (which revisits
// duplicate arrangements when a has equal elements), this yields each
// distinct arrangement exactly once, in lexicographic order.
vector<vector<int>> permutations(vector<int> a) {
  sort(a.begin(), a.end());
  vector<vector<int>> result;
  do {
    result.push_back(a);
  } while (next_permutation(a.begin(), a.end()));
  return result;
}

// returns a.size() if condition cannot be met
template <typename T, typename Fn>
int leftMost(const vector<T>& a, Fn fn) {
  int index = (int)a.size();
  int left = 0, right = (int)a.size() - 1;
  while (left <= right) {
    int mid = left + floorDiv(right - left, 2);
    if (fn(a[mid])) {
      index = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return index;
}

// returns -1 if condition cannot be met
template <typename T, typename Fn>
int rightMost(const vector<T>& a, Fn fn) {
  int index = -1;
  int left = 0, right = (int)a.size() - 1;
  while (left <= right) {
    int mid = left + floorDiv(right - left, 2);
    if (fn(a[mid])) {
      index = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return index;
}

struct SumAreaTable {
  vector<vector<int>> prefix;

  SumAreaTable(const vector<vector<int>>& grid) {
    int rows = grid.size(), cols = grid[0].size();
    prefix.assign(rows + 1, vector<int>(cols + 1, 0));
    for (int r = 0; r < rows; ++r)
      for (int c = 0; c < cols; ++c)
        prefix[r + 1][c + 1] = grid[r][c] + prefix[r][c + 1] + prefix[r + 1][c] - prefix[r][c];
  }

  // (r1, c1) top-left, (r2, c2) bottom-right, inclusive
  int query(int r1, int c1, int r2, int c2) const {
    r1++; c1++; r2++; c2++;
    return prefix[r2][c2] - prefix[r1 - 1][c2] - prefix[r2][c1 - 1] + prefix[r1 - 1][c1 - 1];
  }
};

void solve() {
  int n, x;
  cin >> n >> x;

  vector<int> a(n);
  for (auto& v : a) cin >> v;
  sort(a.begin(), a.end());

  map<int, int> counts;
  for (int i = 0; i < n; ++i) ++counts[a[i]];

  int ans = 0;
  for (int i = 0; i < n; ++i) {
    if (counts[a[i]] > 0) {
      --counts[a[i]];

      auto it = counts.find(x * a[i]);
      if (it != counts.end() && it->second > 0) {
        --it->second;
      } else {
        ++ans;
      }
    }
  }

  cout << ans << "\n";
}

signed main() {
  ios_base::sync_with_stdio(false);
  cin.tie(nullptr);

  int t = 1;
  cin >> t;

  while (t--)
    solve();
}
