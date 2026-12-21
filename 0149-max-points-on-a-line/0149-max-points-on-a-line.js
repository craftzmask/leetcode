/**
 * @param {number[][]} points
 * @return {number}
 */
var maxPoints = function(points) {
    if (points.length < 2) return points.length;
    
    let ans = 0;
    for (let i = 0; i < points.length; i++) {
        const slopes = new Map();
        
        let duplicates = 0;
        for (let j = 0; j < points.length; j++) {
            if (i === j) {
                continue;
            }

            const [x1, y1] = points[i];
            const [x2, y2] = points[j];
            const dx = x2 - x1;
            const dy = y2 - y1;

            if (dx === 0 && dy === 0) {
                duplicates++;
                continue;
            }

            const divisor = gcd(dx, dy);
            const normalizedDx = dx / divisor;
            const normalizedDy = dy / divisor;
            const key = dx === 0
                ? 'vertical'
                : `${normalizedDx},${normalizedDy}`;
            
            slopes.set(key, (slopes.get(key) ?? 0) + 1);
        }

        ans = Math.max(ans, Math.max(...slopes.values()) + duplicates + 1);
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