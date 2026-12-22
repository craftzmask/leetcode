/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {
    let l = 0;
    let r = matrix.length - 1;

    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (matrix[m][0] > target) {
            r = m - 1;
        } else if (matrix[m].at(-1) < target) {
            l =  m + 1;
        } else {
            return binarySearch(matrix[m], target);
        }
    }

    return false;
};

var binarySearch = function(arr, target) {
    let l = 0;
    let r = arr.length - 1;

    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (arr[m] > target) {
            r = m - 1;
        } else if (arr[m] < target) {
            l = m + 1;
        } else {
            return true;
        }
    }

    return false;
}