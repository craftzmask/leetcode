/**
 * @param {string[]} tokens
 * @return {number}
 */
var evalRPN = function(tokens) {
    const st = [];
    const operators = "+-/*";

    for (const token of tokens) {
        if (!operators.includes(token)) {
            st.push(Number(token));
            continue;
        }

        const a = st.pop();
        const b = st.pop();

        switch (token) {
        case "+":
            st.push(a + b);
            break;
        case "-":
            st.push(b - a);
            break;
        case "*":
            st.push(a * b);
            break;
        case "/":
            st.push(Math.trunc(b / a));
            break;
        }
    }

    return st.pop();
};