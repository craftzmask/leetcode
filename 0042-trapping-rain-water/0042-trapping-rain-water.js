/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    let l = 0;
    let r = height.length - 1;
    let maxLeft = height[l];
    let maxRight = height[r];
    
    let ans = 0;
    while (l < r) {
        if (maxLeft < maxRight) {
            ans += maxLeft - height[l];
            l++;
        } else {
            ans += maxRight - height[r];
            r--;
        }

        maxLeft = Math.max(maxLeft, height[l]);
        maxRight = Math.max(maxRight, height[r]);
    }

    return ans;
};