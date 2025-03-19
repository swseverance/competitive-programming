#include <ctype.h>
#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int max(int a, int b) { return a > b ? a : b; }

int min(int a, int b) { return a < b ? a : b; }

long long ceil_div(long long a, long long b) { return (a + b - 1LL) / b; }

void merge(int arr[], int left, int mid, int right) {
  int n1 = mid - left + 1;
  int n2 = right - mid;

  int L[n1], R[n2];

  for (int i = 0; i < n1; i++)
    L[i] = arr[left + i];
  for (int i = 0; i < n2; i++)
    R[i] = arr[mid + 1 + i];

  int i = 0, j = 0, k = left;
  while (i < n1 && j < n2) {
    if (L[i] <= R[j]) {
      arr[k] = L[i];
      i++;
    } else {
      arr[k] = R[j];
      j++;
    }
    k++;
  }

  while (i < n1) {
    arr[k] = L[i];
    i++;
    k++;
  }

  while (j < n2) {
    arr[k] = R[j];
    j++;
    k++;
  }
}

void merge_sort(int arr[], int left, int right) {
  if (left < right) {
    int mid = left + (right - left) / 2;

    merge_sort(arr, left, mid);
    merge_sort(arr, mid + 1, right);
    merge(arr, left, mid, right);
  }
}

void sort(int arr[], int n) { merge_sort(arr, 0, n - 1); }

void reverse(int a[], int n) {
  for (int i = 0, j = n - 1; i < j; ++i, --j) {
    int temp = a[i];
    a[i] = a[j];
    a[j] = temp;
  }
}

typedef int vector_type;

struct Vector {
  int size;
  int index;
  vector_type *values;
};

struct Vector *vector_init() {
  struct Vector *vector = (struct Vector *)malloc(sizeof(struct Vector));

  if (!vector) {
    printf("vector_init:malloc failure");
    exit(1);
  }

  vector->size = 1;
  vector->index = 0;
  vector->values = malloc(sizeof(vector_type));

  if (!vector->values) {
    printf("vector_init:malloc failure");
    exit(1);
  }

  return vector;
}

void vector_push(struct Vector *vector, vector_type data) {
  if (vector->index == vector->size) {
    vector->size *= 2;
    vector_type *values = malloc(sizeof(vector_type) * vector->size);

    if (!values) {
      printf("vector_push:malloc failure");
      exit(1);
    }

    for (int i = 0; i < vector->index; ++i)
      values[i] = vector->values[i];

    free(vector->values);

    vector->values = values;
  }

  vector->values[vector->index++] = data;
}

vector_type vector_pop(struct Vector *vector) {
  if (vector->index == 0) {
    printf("vector_pop:cannot pop from an empty vector");
    exit(1);
  }

  vector_type value = vector->values[--vector->index];

  if ((vector->size > 1) && (vector->index == (vector->size / 2))) {
    vector->size /= 2;

    vector_type *values = malloc(sizeof(vector_type) * vector->size);

    if (!values) {
      printf("vector_pop:malloc failure");
      exit(1);
    }

    for (int i = 0; i < vector->index; ++i)
      values[i] = vector->values[i];

    free(vector->values);

    vector->values = values;
  }

  return value;
}

void vector_destroy(struct Vector *vector) {
  if (!vector)
    return;

  free(vector->values);
  free(vector);
}

int vector_size(struct Vector *vector) { return vector->index; }

vector_type vector_back(struct Vector *vector) {
  if (vector->index == 0) {
    printf("vector_back:cannot call back an empty vector");
    exit(1);
  }

  return vector->values[vector->index - 1];
}

void solve() {
  int n, m;
  scanf("%d %d", &n, &m);

  int counts[m][5];
  for (int i = 0; i < m; ++i) {
    for (int j = 0; j < 5; ++j) {
      counts[i][j] = 0;
    }
  }

  char s[m + 1];
  for (int i = 0; i < n; ++i) {
    scanf("%s", s);

    for (int j = 0; j < m; ++j) {
      counts[j][s[j] - 'A']++;
    }
  }

  int ans = 0;
  for (int i = 0; i < m; ++i) {
    int score;
    scanf("%d", &score);
    int maximum = counts[i][0];
    for (int j = 1; j < 5; ++j)
      maximum = max(maximum, counts[i][j]);
    ans += score * maximum;
  }

  printf("%d\n", ans);
}

int main() {
  int t = 1;
  // scanf("%d", &t);
  while (t--)
    solve();
}