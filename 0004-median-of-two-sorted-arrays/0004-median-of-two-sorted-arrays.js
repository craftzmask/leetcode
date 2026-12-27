/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var findMedianSortedArrays = function(nums1, nums2) {
    const n = nums1.length + nums2.length;
    const halfN = Math.floor((n + 1) / 2);

    const allVals = [nums1[0], nums1.at(-1), nums2[0], nums2.at(-1)].filter(v => v !== undefined);
    let l = Math.min(...allVals);
    let r = Math.max(...allVals);

    while (l <= r) {
        const mid = Math.floor((l + r) / 2);
        const totalLe = countSmallerOrEqualThanTarget(nums1, mid) + countSmallerOrEqualThanTarget(nums2, mid);
        if (totalLe < halfN) {
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }

    // l is the halfN-th element (1-based)
    if (n % 2 === 1) {
        return l;
    }

    // For even n, we also need the (halfN + 1)-th element
    const totalLeAtL = countSmallerOrEqualThanTarget(nums1, l) + countSmallerOrEqualThanTarget(nums2, l);
    if (totalLeAtL > halfN) {
        return l;
    }

    const next1 = firstGreaterThanTarget(nums1, l);
    const next2 = firstGreaterThanTarget(nums2, l);
    const nextVal = Math.min(next1, next2);

    return (l + nextVal) / 2;
};

var countSmallerOrEqualThanTarget = function(arr, target) {
    let l = 0;
    let r = arr.length - 1;
    let ans = -1;
    
    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (arr[m] > target) {
            r = m - 1;
        } else {
            l = m + 1;
            ans = m;
        }
    }

    return ans === -1 ? 0 : ans + 1;
}

var firstGreaterThanTarget = function(arr, target) {
    let l = 0;
    let r = arr.length - 1;
    let ans = Infinity;

    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (arr[m] > target) {
            ans = arr[m];
            r = m - 1;
        } else {
            l = m + 1;
        }
    }

    return ans;
};