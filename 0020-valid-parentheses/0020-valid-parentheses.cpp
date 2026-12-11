class Solution {
public:
    bool isValid(string s) {
        unordered_map<char, char> brackets = {
            {')', '('},
            {']', '['},
            {'}', '{'}
        };

        stack<char> st;
        for (const char c : s) {
            if (!(brackets.contains(c))) {
                st.push(c);
            } else if (st.empty()) {
                return false;
            } else if (brackets[c] != st.top()) {
                return false;
            } else{
                st.pop();
            }
        }

        return st.empty();
    }
};