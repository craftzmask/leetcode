class Solution {
public:
    int trap(vector<int>& height) {
        const int n = height.size();
        
        vector<int> max_lefts(n, height[0]);
        for (int i = 1; i < n; i++) {
            max_lefts[i] = max(max_lefts[i - 1], height[i]);
        }

        vector<int> max_rights(n, height[n - 1]);
        for (int i = n - 2; i >= 0; i--) {
            max_rights[i] = max(max_rights[i + 1], height[i]);
        }

        int ans = 0;
        for (int i = 0; i < n; i++) {
            const int water = min(max_lefts[i], max_rights[i]) - height[i];
            if (water > 0) {
                ans += water;
            }
        }

        return ans;
    }
};