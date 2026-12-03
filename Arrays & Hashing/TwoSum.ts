// Time Complexity: O(n)
// Space Complexity: O(n)

export class Solution {
  /**
   * @param {number[]} nums
   * @param {number} target
   * @return {number[]}
   */
  twoSum(nums: number[], target: number): number[] {
    const numToIndex = new Map();

    for (let i = 0; i < nums.length; i++) {
      const complement = target - nums[i];

      if (numToIndex.has(complement)) {
        return [numToIndex.get(complement), i];
      }

      numToIndex.set(nums[i], i);
    }

    return [];
  }
}

const solution = new Solution();
console.log(solution.twoSum([3, 4, 5, 6], 7));
