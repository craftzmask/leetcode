class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> unique(nums.begin(), nums.end());
        int ans = 0;
        
        for (const int num : unique) {
            if (unique.contains(num - 1) == false) {
                int streak = 0;
                while (unique.contains(num + streak)) {
                    streak++;
                }

                ans = max(ans, streak);
            }
        }

        return ans;
    }
};