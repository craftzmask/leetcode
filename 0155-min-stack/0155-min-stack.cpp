class MinStack {
private:
    stack<pair<int, int>> st;

public:
    MinStack() {}
    
    void push(int value) {
        const int minVal = st.empty() 
            ? value 
            : min(value, getMin());

        st.emplace(value, minVal);
    }
    
    void pop() {
        st.pop();
    }
    
    int top() {
        return st.top().first;
    }
    
    int getMin() {
        return st.top().second;
    }
};

/**
 * Your MinStack object will be instantiated and called as such:
 * MinStack* obj = new MinStack();
 * obj->push(value);
 * obj->pop();
 * int param_3 = obj->top();
 * int param_4 = obj->getMin();
 */