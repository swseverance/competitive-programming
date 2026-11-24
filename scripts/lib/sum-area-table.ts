export class SumAreaTable {
  prefix: number[][];

  constructor(grid: number[][]) {
    const rows = grid.length;
    const cols = grid[0].length;

    this.prefix = Array.from({ length: rows + 1 }, () => Array(cols + 1).fill(0));

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        this.prefix[r + 1][c + 1] =
          grid[r][c] + this.prefix[r][c + 1] + this.prefix[r + 1][c] - this.prefix[r][c];
      }
    }
  }

  /**
   * (r1, c1) is top left corner
   * (r2, c2) is bottom right corner
   *
   * to determine the sum of a rectangle that is a rows by b columns I actually want the following:
   *
   * if (i - a + 1 >= 0 && j - b + 1 >= 0) // calculate that (r1, c1) is a valid coordinate
   *   ans = table.query(i - a + 1, j - b + 1, i, j);
   */
  query(r1: number, c1: number, r2: number, c2: number): number {
    r1++;
    c1++;
    r2++;
    c2++;

    return (
      this.prefix[r2][c2] -
      this.prefix[r1 - 1][c2] -
      this.prefix[r2][c1 - 1] +
      this.prefix[r1 - 1][c1 - 1]
    );
  }
}
