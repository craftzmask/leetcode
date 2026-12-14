class MinStack {
    private _st: [number, number][] = [];

    constructor() {}

    push(value: number): void {
        const min = this._st.length === 0
            ? value
            : Math.min(value, this.getMin());
        
        this._st.push([value, min]);
    }

    pop(): void {
        this._st.pop();
    }

    top(): number {
        return this._st.at(-1)![0];
    }

    getMin(): number {
        return this._st.at(-1)[1];
    }
}

/**
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(value)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */