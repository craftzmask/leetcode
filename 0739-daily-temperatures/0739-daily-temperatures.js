/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) {
    const ans = new Array(temperatures.length).fill(0);
    
    const st = [];
    for (let i = temperatures.length - 1; i >= 0; i--) {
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