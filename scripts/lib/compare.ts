export type Comparator<T> = (a: T, b: T) => number;

// anything the default comparators can order: primitives, or (nested) arrays of them compared element by element
export type Sortable = number | bigint | string | Sortable[];

export const defaultCompare = <T>(a: T, b: T): number => (a < b ? -1 : a > b ? 1 : 0);

export const nonDecreasing = (a: Sortable, b: Sortable): number => {
  if (Array.isArray(a) && Array.isArray(b)) {
    for (let i = 0; i < a.length; ++i) {
      const cmp = nonDecreasing(a[i], b[i]);
      if (cmp !== 0) return cmp;
    }
    return 0;
  }
  return a < b ? -1 : a > b ? 1 : 0;
};

export const nonIncreasing = (a: Sortable, b: Sortable): number => {
  if (Array.isArray(a) && Array.isArray(b)) {
    for (let i = 0; i < a.length; ++i) {
      const cmp = nonIncreasing(a[i], b[i]);
      if (cmp !== 0) return cmp;
    }
    return 0;
  }
  return a < b ? 1 : a > b ? -1 : 0;
};
