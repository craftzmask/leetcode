/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPoints = function(points) {
    if (points.length < 2) {
        return points.length;
    }
    
    let ans = 0;
    for (let i = 0; i < points.length; i++) {
        const [x1, y1] = points[i];

        const slopes = new Map();
        let duplicates = 0;
        let maxCountSlopes = 0;

        for (let j = 0; j < points.length; j++) {
            if (i === j) {
                continue;
            }

            const [x2, y2] = points[j];
            let dx = x2 - x1;
            let dy = y2 - y1;

            if (dx === 0 && dy === 0) {
                duplicates++;
                continue;
            }

            if (dx === 0) {
                dy = 1;
            } else if (dy === 0) {
                dx = 1;
            } else {
                const divisor = gcd(dx, dy);
                dx /= divisor;
                dy /= divisor;
                if (dx < 0) {
                    dx = -dx;
                    dy = -dy;
                }
            }

            const key = `${dx},${dy}`;
            const count = (slopes.get(key) ?? 0) + 1;
            slopes.set(key, count);
            maxCountSlopes = Math.max(maxCountSlopes, count);
        }

        ans = Math.max(ans, maxCountSlopes + duplicates + 1);
    }

    return ans;
};

var gcd = function(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
        [a, b] = [b, a % b];
    }
    return a;
};