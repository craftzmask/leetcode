/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function (height) {
    let left = 0;
    let right = height.length - 1;
    let maxLeft = height[left];
    let maxRight = height[right];

    let ans = 0;
    while (left < right) {
        if (maxLeft < maxRight) {
            ans += maxLeft - height[left];
            left++;
        } else {
            ans += maxRight - height[right];
            right--;
        }

        maxLeft = Math.max(maxLeft, height[left]);
        maxRight = Math.max(maxRight, height[right]);
    }

    return ans;
};