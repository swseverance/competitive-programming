#include <bits/stdc++.h>

#define int long long

using namespace std;

int getNum() {
  int num;
  cin >> num;
  return num;
}

vector<int> getNums(int n) {
  vector<int> res(n);
  for (int i = 0; i < n; ++i) {
    int num;
    cin >> num;
    res[i] = num;
  }
  return res;
}

string getStr() {
  string s;
  cin >> s;
  return s;
}

vector<string> getStrs(int n) {
  vector<string> v(n);
  for (int i = 0; i < n; ++i) {
    cin >> v[i];
  }
  return v;
}

void solve() {
  int n = getNum();
  int m = getNum();
  int k = getNum();

  vector<int> nums;

  for (int i = 1; i <= n; ++i)
    nums.push_back(i);

  vector<int> front;
  vector<int> middle;
  vector<int> rear;

  int i = 0;
  int j = n - 1;

  while (nums[j] >= k) {
    front.push_back(nums[j--]);
  }

  while (nums[i] <= m) {
    rear.push_back(nums[i++]);
  }

  while (i <= j) {
    middle.push_back(nums[i++]);
  }

  for (auto el : front)
    cout << el << " ";

  for (auto el : middle)
    cout << el << " ";

  for (auto el : rear)
    cout << el << " ";

  cout << endl;  
}

int32_t main() {
  int numTests = getNum();

  while (numTests--)
    solve();
}