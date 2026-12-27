/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function(s) {
    const unique = new Set();
    let ans = 0;
    
    let l = 0;
    for (let r = 0; r < s.length; r++) {
        while (unique.has(s[r])) {
            unique.delete(s[l]);
            l++;
        }

        unique.add(s[r]);
        ans = Math.max(ans, unique.size);
    }

    return ans;
};