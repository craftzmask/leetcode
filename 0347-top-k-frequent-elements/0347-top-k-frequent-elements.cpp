class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> count;
        for (const int num : nums ) {
            count[num]++;
        }

        vector<vector<int>> buckets(nums.size() + 1);
        for (const auto& [num, freq] : count) {
            buckets[freq].push_back(num);
        }

        vector<int> ans;
        for (int i = buckets.size() - 1; i >= 1; i--) {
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