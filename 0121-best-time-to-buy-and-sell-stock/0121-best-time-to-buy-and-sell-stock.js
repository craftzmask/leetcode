/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let maxProfit = 0;
    let currentPrice = prices[0];

    for (const price of prices) {
        if (price < currentPrice) {
            currentPrice = price;
        }
        maxProfit = Math.max(maxProfit, price - currentPrice);
    }

    return maxProfit;
};