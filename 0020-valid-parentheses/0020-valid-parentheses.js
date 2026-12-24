/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
    const brackets = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    const st = [];
    for (const c of s) {
        if (!(c in brackets)) {
            st.push(c);
        } else if (st.length === 0) {
            return false;
        } else if (st.pop() !== brackets[c]) {
            return false;
        }
    }

    return st.length === 0;
};