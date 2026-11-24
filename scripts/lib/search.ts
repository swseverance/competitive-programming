/**
 * returns right + 1 if condition cannot be met
 * fn should use >= or <= not ===
 */
export const leftMost = <T>(a: T[], left: number, right: number, fn: (x: T) => boolean): number => {
  let index = right + 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (fn(a[mid])) {
      index = mid;
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }

  return index;
};

/**
 * returns left - 1 if condition cannot be met
 * fn should use >= or <= not ===
 */
export const rightMost = <T>(a: T[], left: number, right: number, fn: (x: T) => boolean): number => {
  let index = left - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    if (fn(a[mid])) {
      index = mid;
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return index;
};
