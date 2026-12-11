function longestConsecutive(nums: number[]): number {
    const unique = new Set<number>(nums);
    let ans = 0;

    for (const num of unique) {
        if (unique.has(num - 1)) {
            continue;
        }

        let streak = 0;
        while (unique.has(num + streak)) {
            streak++;
        }

        ans = Math.max(ans, streak);
    }

    return ans;
};