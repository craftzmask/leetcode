function twoSum(nums: number[], target: number): number[] {
    const index = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (index.has(complement)) {
            return [index.get(complement), i];
        }

        index.set(nums[i], i);
    }
    return [-1, -1];
};