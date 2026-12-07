class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;
        for (auto& s : strs) {
            string key = s;
            sort(key.begin(), key.end());
            groups[key].push_back(move(s));
        }

        vector<vector<string>> ans;
        ans.reserve(groups.size());
        for (auto& [key, value] : groups) {
            ans.push_back(move(value));
        }
        
        return ans;
    }
};