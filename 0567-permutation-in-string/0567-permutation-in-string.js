/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var checkInclusion = function(s1, s2) {
    const count1 = new Array(26).fill(0);
    const count2 = new Array(26).fill(0);
    for (let i = 0; i < s1.length; i++) {
        const base = 'a'.charCodeAt(0);
        count1[s1.charCodeAt(i) - base]++;
        count2[s2.charCodeAt(i) - base]++;
    }
    
    let l = 0;
    for (let r = s1.length; r < s2.length; r++) {
        if (isEqual(count1, count2)) {
            return true;
        }
        
        const base = 'a'.charCodeAt(0);
        count2[s2.charCodeAt(l) - base]--;
        count2[s2.charCodeAt(r) - base]++;
        l++;
    }

    return isEqual(count1, count2);
};

var isEqual = function(arr1, arr2) {
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}