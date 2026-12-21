/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function(s, p) {
    if (p.length > s.length) {
        return [];
    }

    const ans = [];
    const base = 'a'.charCodeAt(0);

    const count1 = new Array(26).fill(0);
    const count2 = new Array(26).fill(0);
    for (let i = 0; i < p.length; i++) {
        count1[s.charCodeAt(i) - base]++;
        count2[p.charCodeAt(i) - base]++;
    }

    let l = 0;
    let r = p.length - 1;
    while (r < s.length) {
        if (isArrayEqual(count1, count2)) {
            ans.push(l);
        }

        count1[s.charCodeAt(l++) - base]--;
        count1[s.charCodeAt(++r) - base]++;
    }

    return ans;
};

var isArrayEqual = function(arr1, arr2) {
    for (let i = 0; i < 26; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}