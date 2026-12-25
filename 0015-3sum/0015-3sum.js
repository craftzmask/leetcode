/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    nums.sort((a, b) => a - b);

    const ans = [];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > 0) {
            return ans;
        }

        if (i > 0 && nums[i - 1] === nums[i]) {
            continue;
        }

        let j = i + 1;
        let k = nums.length - 1;

        while (j < k) {
            const sum = nums[i] + nums[j] + nums[k];
            if (sum > 0) {
                k--;
            } else if (sum < 0) {
                j++;
            } else {
                ans.push([nums[i], nums[j], nums[k]]);
                j++;
                k--;

                while (j < k && nums[j - 1] === nums[j]) {
                    j++;
                }

                while (j < k && nums[k + 1] === nums[k]) {
                    k--;
                }
            }
        }
    }

    return ans;
};