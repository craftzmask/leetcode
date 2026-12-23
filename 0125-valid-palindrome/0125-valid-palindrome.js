/**
 * @param {string} s
 * @return {boolean}
 */
var isPalindrome = function(s) {
    let l = 0;
    let r = s.length - 1;

    while (l < r) {
        if (!isAlnum(s[l])) {
            l++;
        } else if (!isAlnum(s[r])) {
            r--;
        } else if (s[l].toLowerCase() !== s[r].toLowerCase()) {
            return false;
        } else {
            l++;
            r--;
        }
    }

    return true;
};

var isAlnum = function(s) {
    const code = s.toLowerCase().charCodeAt(0);
    return (
        (code >= 'a'.charCodeAt(0) && code <= 'z'.charCodeAt(0)) || 
        (code >= '0'.charCodeAt(0) && code <= '9'.charCodeAt(0))
    );
}