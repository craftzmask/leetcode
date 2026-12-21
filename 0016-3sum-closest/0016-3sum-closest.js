/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var threeSumClosest = function(nums, target) {
    nums.sort((a, b) => a - b);

    let ans = nums[0] + nums[1] + nums[2];
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i - 1] === nums[i]) {
            continue;
        }

        let j = i + 1;
        let k = nums.length - 1;

        while (j < k) {
            const sum = nums[i] + nums[j] + nums[k];
            if (Math.abs(target - sum) < Math.abs(target - ans)) {
                ans = sum;
            }

            if (sum > target) {
                k--;
                while (j < k && nums[k + 1] === nums[k]) {
                    k--;
                }
            } else if (sum < target) {
                j++;
                while (j < k && nums[j - 1] === nums[j]) {
                    j++;
                }
            } else {
                return sum;
            }
        }
    }

    return ans;
};