/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var search = function(nums, target) {
    let l = 0;
    let r = nums.length - 1;
    
    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (nums[m] > target) {
            // usually we just move r = m - 1
            // however we can only do it if they are in the same increasing portion
            // left portion > right portion

            // if nums[m] > target then it means 3 cases: 
            // 1. both in left portion
            // 2. both in right portion
            // 3. nums[m] in left and target in right
            if (nums[m] > nums[l] && target >= nums[l]) {
                r = m - 1;
            } else if (nums[m] < nums[r] && target <= nums[r]) {
                r = m - 1;
            } else {
                l = m + 1;
            }
        } else if (nums[m] < target) {
            // usually we just move l = m + 1

            // if nums[m] < target then it means 3 cases:
            // 1. both in left portion
            // 2. both in right portion
            // 3. nums[m] in right and target in left
            if (nums[m] > nums[l] && target >= nums[l]) {
                l = m + 1;
            } else if (nums[m] < nums[r] && target <= nums[r]) {
                l = m + 1;
            } else {
                r = m - 1;
            }
        } else {
            return m;
        }
    }

    return -1;
};