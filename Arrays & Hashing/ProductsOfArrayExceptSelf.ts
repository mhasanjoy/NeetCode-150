// Time Complexity: O(n)
// Space Complexity: O(n)

export class Solution {
  /**
   * @param {number[]} nums
   * @return {number[]}
   */
  productExceptSelf(nums: number[]): number[] {
    const n = nums.length;
    const output: number[] = [];

    let prefix = 1;
    for (let i = 0; i < n; i++) {
      output[i] = prefix;
      prefix *= nums[i];
    }

    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
      output[i] *= suffix;
      suffix *= nums[i];
    }

    return output;
  }
}

const solution = new Solution();
console.log(solution.productExceptSelf([1, 2, 4, 6]));
