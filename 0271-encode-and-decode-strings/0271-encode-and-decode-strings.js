const DELIM = "\0";

/**
 * Encodes a list of strings to a single string.
 *
 * @param {string[]} strs
 * @return {string}
 */
var encode = function(strs) {
    return strs.map(s => `${s.length}${DELIM}${s}`).join("");
};

/**
 * Decodes a single string to a list of strings.
 *
 * @param {string} s
 * @return {string[]}
 */
var decode = function(s) {
    const strs = [];
    
    let i = 0;
    while (i < s.length) {
        const delimIdx = s.indexOf(DELIM, i);
        if (delimIdx === -1) {
            break;
        }

        const size = Number(s.slice(i, delimIdx));
        const start = delimIdx + 1;
        const end = start + size;
        strs.push(s.substring(start, end));
        i = end;
    }

    return strs;
};

/**
 * Your functions will be called as such:
 * decode(encode(strs));
 */