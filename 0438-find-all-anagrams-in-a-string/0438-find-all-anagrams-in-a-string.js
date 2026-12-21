/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */
var findAnagrams = function(s, p) {
    const count1 = new Array(26).fill(0);
    const count2 = new Array(26).fill(0);
    for (let i = 0; i < p.length; i++) {
        const base = 'a'.charCodeAt(0);
        count1[s.charCodeAt(i) - base]++;
        count2[p.charCodeAt(i) - base]++;
    }
    const base = 'a'.charCodeAt(0);
    const ans = [];
    let l = 0;
    let r = p.length - 1;
    while (r < s.length) {
        if (isEqual(count1, count2)) {
            ans.push(l);
        }

        if (r === 6) {
            console.log(count1, count2)
        }

        count1[s.charCodeAt(l) - base]--;
        l++;
        r++;
        count1[s.charCodeAt(r) - base]++;
    }

    return ans;
};

var isEqual = function(arr1, arr2) {
    for (let i = 0; i < 26; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}