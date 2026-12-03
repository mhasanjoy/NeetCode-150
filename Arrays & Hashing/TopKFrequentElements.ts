// Time Complexity: O(n log n)
// Space Complexity: O(n)

export class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums: number[], k: number): number[] {
    const frequencyByNum = new Map<number, number>();

    for (const num of nums) {
      frequencyByNum.set(num, (frequencyByNum.get(num) ?? 0) + 1);
    }

    return Array.from(frequencyByNum.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, k)
      .map(([num]) => num);
  }
}

const solution = new Solution();
console.log(solution.topKFrequent([1, 2, 2, 3, 3, 3], 2));
