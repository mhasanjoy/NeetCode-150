// Time Complexity: O(m + n), O(m + n)
// Space Complexity: O(m + n), O (m + n)

export class Solution {
  /**
   * @param {string[]} strs
   * @returns {string}
   */
  encode(strs: string[]): string {
    let encoded_string = "";

    for (let i = 0; i < strs.length; i++) {
      encoded_string += strs[i].length + "#" + strs[i];
    }

    return encoded_string;
  }

  /**
   * @param {string} str
   * @returns {string[]}
   */
  decode(str: string): string[] {
    const decoded_strs: string[] = [];
    let i = 0;

    while (i < str.length) {
      const hashIdx = str.indexOf("#", i);
      const len = Number(str.slice(i, hashIdx));
      const start = hashIdx + 1;
      decoded_strs.push(str.slice(start, start + len));
      i = start + len;
    }

    return decoded_strs;
  }
}

const solution = new Solution();

const encoded_string = solution.encode(["Hello", "World"]);
console.log(encoded_string);

const decoded_strs = solution.decode(encoded_string);
console.log(decoded_strs);
