function evalRPN(tokens: string[]): number {
    const st: number[] = [];

    for (const token of tokens) {
        if ("+-*/".includes(token) === false) {
            st.push(Number(token));
            continue;
        }

        const a = st.pop();
        const b = st.pop();

        if (token === "+") {
            st.push(a + b);
        } else if (token === "*") {
            st.push(a * b);
        } else if (token === "-") {
            st.push(b - a);
        } else if (token === "/") {
            st.push(Math.trunc(b / a));
        }
    }

    return st.pop();
};