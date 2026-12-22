/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {
    const m = matrix.length;
    const n = matrix[0].length;
    let l = 0;
    let r = m * n - 1;

    while (l <= r) {
        const mid = Math.floor((l + r) / 2);
        const row = Math.floor(mid / n);
        const col = mid % n;
        const value = matrix[row][col];

        if (value > target) {
            r = mid - 1;
        } else if (value < target) {
            l =  mid + 1;
        } else {
            return true;
        }
    }

    return false;
};
