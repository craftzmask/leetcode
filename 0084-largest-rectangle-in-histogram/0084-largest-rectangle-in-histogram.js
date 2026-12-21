/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function(heights) {
    let maxArea = 0;
    const n = heights.length;
    const st = [];
    
    for (let i = 0; i <= n; i++) {
        const currentHeight = i === n ? 0 : heights[i];

        while (st.length > 0 && currentHeight < heights[st.at(-1)]) {
            const height = heights[st.pop()];
            const leftBoundary = st.length === 0 ? -1 : st.at(-1);
            const width = i - leftBoundary - 1;
            maxArea = Math.max(maxArea, height * width);
        }

        st.push(i);
    }

    return maxArea;
};