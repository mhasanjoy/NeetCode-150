// Time Complexity: O(n²)
// Space Complexity: O(n²)

export class Solution {
  /**
   * @param {character[][]} board
   * @return {boolean}
   */
  isValidSudoku(board: string[][]): boolean {
    const rows: Set<string>[] = Array.from(
      { length: board.length },
      () => new Set(),
    );

    const columns: Set<string>[] = Array.from(
      { length: board.length },
      () => new Set(),
    );

    const boxes: Set<string>[] = Array.from(
      { length: board.length },
      () => new Set(),
    );

    for (let r = 0; r < board.length; r++) {
      for (let c = 0; c < board[r].length; c++) {
        const num = board[r][c];

        if (num === ".") {
          continue;
        }

        const boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3);

        if (
          rows[r].has(num) ||
          columns[c].has(num) ||
          boxes[boxIndex].has(num)
        ) {
          return false;
        }

        rows[r].add(num);
        columns[c].add(num);
        boxes[boxIndex].add(num);
      }
    }

    return true;
  }
}

const solution = new Solution();
const board = [
  ["1", "2", ".", ".", "3", ".", ".", ".", "."],
  ["4", ".", ".", "5", ".", ".", ".", ".", "."],
  [".", "9", "1", ".", ".", ".", ".", ".", "3"],
  ["5", ".", ".", ".", "6", ".", ".", ".", "4"],
  [".", ".", ".", "8", ".", "3", ".", ".", "5"],
  ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
  [".", ".", ".", ".", ".", ".", "2", ".", "."],
  [".", ".", ".", "4", "1", "9", ".", ".", "8"],
  [".", ".", ".", ".", "8", ".", ".", "7", "9"],
];
console.log(solution.isValidSudoku(board));
