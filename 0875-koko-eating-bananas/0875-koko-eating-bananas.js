/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function(piles, h) {
    let l = 1;
    let r = Math.max(...piles);

    while (l <= r) {
        const m = Math.floor((l + r) / 2);
        if (getHoursToEat(piles, m) <= h) {
            r = m - 1;
        } else {
            l = m + 1;
        }
    }

    return l;
};

var getHoursToEat = function(piles, k) {
    let total = 0;
    for (const pile of piles) {
        total += Math.ceil(pile / k);
    }
    return total;
}