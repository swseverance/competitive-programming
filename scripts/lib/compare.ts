export type Comparator<T> = (a: T, b: T) => number;

// anything the default comparators can order: primitives, or flat arrays of them compared element by element
type Primitive = number | bigint | string;
export type Sortable = Primitive | Primitive[];

export const defaultCompare = <T>(a: T, b: T): number => (a < b ? -1 : a > b ? 1 : 0);

export const nonDecreasing = (a: Sortable, b: Sortable): number => {
  if (Array.isArray(a) && Array.isArray(b)) {
    for (let i = 0; i < a.length; ++i) {
      if (a[i] < b[i]) return -1;
      if (a[i] > b[i]) return 1;
    }
    return 0;
  }
  return a < b ? -1 : a > b ? 1 : 0;
};

export const nonIncreasing = (a: Sortable, b: Sortable): number => nonDecreasing(b, a);
