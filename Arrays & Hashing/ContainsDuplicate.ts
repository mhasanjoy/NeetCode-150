// Time Complexity: O(n)
// Space Complexity: O(n)

export class Solution {
  /**
   * @param {number[]} nums
   * @return {boolean}
   */
  hasDuplicate(nums: number[]): boolean {
    const seen = new Set();

    for (let i = 0; i < nums.length; i++) {
      if (seen.has(nums[i])) {
        return true;
      }

      seen.add(nums[i]);
    }

    return false;
  }
}

const solution = new Solution();
console.log(solution.hasDuplicate([1, 2, 3, 4]));
