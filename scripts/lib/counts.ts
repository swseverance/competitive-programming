/**
 * How many times each value occurs. Works on arrays and on strings (per character).
 * A value that never occurs is absent, so read with `c.get(x) ?? 0`.
 */
export const counts = <T>(items: Iterable<T>): Map<T, number> => {
  const c = new Map<T, number>();
  for (const x of items) c.set(x, (c.get(x) ?? 0) + 1);
  return c;
};
