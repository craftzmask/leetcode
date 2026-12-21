/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var threeSumClosest = function(nums, target) {
    nums.sort((a, b) => a - b);

    let ans = 10**6;
    for (let i = 0; i < nums.length; i++) {
        let j = i + 1;
        let k = nums.length - 1;

        while (j < k) {
            const sum = nums[i] + nums[j] + nums[k];
            if (Math.abs(target - sum) < Math.abs(target - ans)) {
                ans = sum;
            }

            if (sum > target) {
                k--;
            } else if (sum < target) {
                j++;
            } else {
                return sum;
            }
        }
    }

    return ans;
};