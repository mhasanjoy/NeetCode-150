// Time Complexity: O(n + m)
// Space Complexity: O(n)

export class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) {
      return false;
    }

    const frequency = new Map();

    for (const char of s) {
      frequency.set(char, (frequency.get(char) ?? 0) + 1);
    }

    for (const char of t) {
      const count = frequency.get(char) ?? 0;

      if (count === 0) {
        return false;
      }

      frequency.set(char, count - 1);
    }

    return true;
  }
}

const solution = new Solution();
console.log(solution.isAnagram("jar", "jam"));
