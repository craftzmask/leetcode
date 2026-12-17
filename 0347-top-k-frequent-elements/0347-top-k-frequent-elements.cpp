class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> counter;
        for (const int num : nums) {
            counter[num]++;
        }

        vector<vector<int>> buckets(nums.size() + 1);
        for (const auto& [num, freq] : counter) {
            buckets[freq].push_back(num);
        }

        vector<int> ans;
        for (int i = nums.size(); i > 0; i--) {
            for (const int num : buckets[i]) {
                ans.push_back(num);
                if (ans.size() == k) {
                    return ans;
                }
            }
        }

        return ans;
    }
};