/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var characterReplacement = function(s, k) {
    const counter = new Map();
    let ans = 0;
    let maxFreq = 0;
    
    let l = 0;
    for (let r = 0; r < s.length; r++) {
        const currentCount = counter.getOrInsert(s[r], 0) + 1;
        counter.set(s[r], currentCount);
        maxFreq = Math.max(maxFreq, currentCount);

        while (r - l + 1 - maxFreq > k) {
            counter.set(s[l], counter.getOrInsert(s[l], 0) - 1);
            l++;
        }

        ans = Math.max(ans, r - l + 1);
    }

    return ans;
};