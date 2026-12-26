/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) {
    const n = temperatures.length;
    const ans = new Array(n).fill(0);
    const st = [];

    for (let i = n - 1; i >= 0; i--) {
        while (st.length > 0 && temperatures[i] >= temperatures[st.at(-1)]) {
           st.pop();
        }

        if (st.length === 0) {
            st.push(i);
            continue;
        }

        ans[i] = st.at(-1) - i;
        st.push(i);
    }

    return ans;
};