/**
 * Encodes a list of strings to a single string.
 *
 * @param {string[]} strs
 * @return {string}
 */
var encode = function(strs) {
    return strs.map(s => `${s.length}${String.fromCharCode(0)}${s}`).join("");
};

/**
 * Decodes a single string to a list of strings.
 *
 * @param {string} s
 * @return {string[]}
 */
var decode = function(s) {
    const strs = [];
    let line = [];
    
    let i = 0;
    while (i < s.length) {
        if (s[i] !== String.fromCharCode(0)) {
            line.push(s[i]);
        } else {
            const size = Number(line.join(""));
            strs.push(s.substring(i + 1, i + size + 1));
            line = [];
            i += size;
        }
        i++;
    }

    return strs;
};

/**
 * Your functions will be called as such:
 * decode(encode(strs));
 */