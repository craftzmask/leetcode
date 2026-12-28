/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function(s1, s2) {
    if (s1.length > s2.length) {
        return false;
    }

    const base = 'a'.charCodeAt(0);
    const count1 = new Array(26).fill(0);
    const count2 = new Array(26).fill(0);

    for (let i = 0; i < s1.length; i++) {
        count1[s1.charCodeAt(i) - base]++;
        count2[s2.charCodeAt(i) - base]++;
    }

    let matches = 0;
    for (let i = 0; i < 26; i++) {
        if (count1[i] === count2[i]) {
            matches++;
        }
    }

    let l = 0;
    for (let r = s1.length; r < s2.length; r++) {
        if (matches === 26) {
            return true;
        }

        // Remove outgoing character s2[l]
        const lIdx = s2.charCodeAt(l) - base;
        count2[lIdx]--;
        if (count2[lIdx] === count1[lIdx]) {
            matches++;
        } else if (count2[lIdx] + 1 === count1[lIdx]) {
            matches--;
        }

        l++;

        // Add incoming character s2[r]
        const rIdx = s2.charCodeAt(r) - base;
        count2[rIdx]++;
        if (count2[rIdx] === count1[rIdx]) {
            matches++;
        } else if (count2[rIdx] - 1 === count1[rIdx]) {
            matches--;
        }
    }

    return matches === 26;
};
