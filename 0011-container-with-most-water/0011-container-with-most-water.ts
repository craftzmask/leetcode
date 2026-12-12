function maxArea(height: number[]): number {
    let l = 0;
    let r = height.length - 1;

    let ans = 0;
    while (l < r) {
        const amount = Math.min(height[l], height[r]) * (r - l);
        ans = Math.max(ans, amount);

        if (height[l] < height[r]) {
            l++;
        } else {
            r--;
        }
    }

    return ans;
};