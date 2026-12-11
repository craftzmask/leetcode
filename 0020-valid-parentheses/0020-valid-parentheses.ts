function isValid(s: string): boolean {
    const brackets = {
        ')': '(',
        ']': '[',
        '}': '{'
    };

    const st: string[] = [];
    for (const c of s) {
        if (!(c in brackets)) {
            st.push(c);
        } else if (st.length === 0) {
            return false;
        } else if (brackets[c] !== st.pop()) {
            return false;
        }
    }

    return st.length === 0;
};