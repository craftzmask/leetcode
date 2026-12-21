/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) {
    const counter = new Map();
    for (const num of nums) {
        counter.set(num, (counter.get(num) ?? 0) + 1);
    }

    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, freq] of counter) {
        buckets[freq]?.push(num);
    }

    const ans = [];
    for (let i = nums.length; i > 0; i--) {
        for (const num of buckets[i]) {
            ans.push(num);
            if (ans.length === k) {
                return ans;
            }
        }
    }

    return ans;
};