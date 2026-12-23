/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function(nums) {
    let l = 0;
    let r = nums.length - 1;

    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (nums[m] > nums.at(-1)) {
            l = m + 1;
        } else {
            r = m - 1;
        }
    }

    return nums[l];
};