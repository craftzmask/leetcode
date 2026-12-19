class Solution {
public:
    int evalRPN(vector<string>& tokens) {
        stack<int> st;
        string operators = "+-*/";
        for (const auto& c : tokens) {
            if (operators.find(c) == string::npos) {
                st.push(stoi(c));
                continue;
            }
            
            const int a = st.top();
            st.pop();
            
            const int b = st.top();
            st.pop();

            if (c == "+") {
                st.push(a + b);
            } else if (c == "-") {
                st.push(b - a);
            } else if (c == "*") {
                st.push(a * b);
            } else if (c == "/") {
                st.push(b / a);
            }
        }

        return st.top();
    }
};