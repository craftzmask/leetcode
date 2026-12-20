/**
 * @param {number[]} temperatures
 * @return {number[]}
 */
var dailyTemperatures = function(temperatures) {
    const ans = new Array(temperatures.length).fill(0);
    
    const st = [];
    for (let i = 0; i < temperatures.length; i++) {
        while (st.length > 0 && temperatures[i] > temperatures[st.at(-1)]) {
            const idx = st.pop();
            ans[idx] = i - idx;
        }
        st.push(i);
    }

    return ans;
};