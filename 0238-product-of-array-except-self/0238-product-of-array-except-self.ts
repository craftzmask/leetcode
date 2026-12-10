function productExceptSelf(nums: number[]): number[] {
    const ans = new Array(nums.length).fill(1);
    for (let i = 1; i < nums.length; i++) {
        ans[i] = ans[i - 1] * nums[i - 1];
    }

    let postfix = 1;
    for (let i = ans.length - 1; i >= 0; i--) {
        ans[i] *= postfix;
        postfix *= nums[i];
    }

    return ans;
};