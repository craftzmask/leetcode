/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function(heights) {
    const n = heights.length;
    const st = [];

    let ans = 0;
    for (let i = 0; i <= n; i++) {
        const currentHeight = i === n ? 0 : heights[i];
        while (st.length > 0 && currentHeight < heights[st.at(-1)]) {
            const height = heights[st.pop()];
            const leftBoundary = st.length > 0 ? st.at(-1) : -1;
            const width = i - leftBoundary - 1;
            ans = Math.max(ans, height * width);
        }

        st.push(i);
    }

    return ans;
};