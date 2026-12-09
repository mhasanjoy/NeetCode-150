// Time Complexity: O(n)
// Space Complexity: O(n)

export class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  longestConsecutive(nums: number[]): number {
    const numSet = new Set(nums);
    let longest = 0;

    for (const num of numSet) {
      if (!numSet.has(num - 1)) {
        let currentNum = num;
        let currentLength = 1;

        while (numSet.has(currentNum + 1)) {
          currentNum++;
          currentLength++;
        }

        longest = Math.max(longest, currentLength);
      }
    }

    return longest;
  }
}

const solution = new Solution();
console.log(solution.longestConsecutive([2, 20, 4, 10, 3, 4, 5]));
