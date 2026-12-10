function topKFrequent(nums: number[], k: number): number[] {
    const counter = new Map<number, number>();
    for (const num of nums) {
        counter.set(num, (counter.get(num) ?? 0) + 1);
    }

    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, freq] of counter) {
        buckets[freq].push(num);
    }

    const ans: number[] = [];
    for (let i = buckets.length - 1; i >= 1; i--) {
        for (const num of buckets[i]) {
            ans.push(num);
            if (ans.length === k) {
                return ans;
            }
        }
    }

    return ans;
};