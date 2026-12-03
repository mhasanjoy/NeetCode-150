// Time Complexity: O(m * n log n)
// Space Complexity: O(m * n)

export class Solution {
  /**
   * @param {string[]} strs
   * @return {string[][]}
   */
  groupAnagrams(strs: string[]): string[][] {
    const anagramGroups = new Map();

    for (const word of strs) {
      const sortedWord = word.split("").sort().join("");

      if (!anagramGroups.has(sortedWord)) {
        anagramGroups.set(sortedWord, []);
      }

      anagramGroups.get(sortedWord).push(word);
    }

    return Array.from(anagramGroups.values());
  }
}

const solution = new Solution();
console.log(
  solution.groupAnagrams(["act", "pots", "tops", "cat", "stop", "hat"]),
);
