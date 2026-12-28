/**
 * @param {number} n
 * @param {number} m
 * @param {number[][]} sources
 * @return {number[][]}
 */
var colorGrid = function(n, m, sources) {
    const grid = Array.from({ length: n }, () => new Array(m).fill(0));
    if (n === 0 || m === 0 || sources.length === 0) {
        return grid;
    }

    const sortedSources = sources.toSorted((a, b) => b[2] - a[2]);
    
    const queue = new Queue();
    for (const [r, c, color] of sortedSources) {
        if (grid[r][c] === 0) {
            grid[r][c] = color;
            queue.enqueue([r, c, color]);
        }
    }

    const dirs = [
        [1, 0],
        [-1, 0],
        [0, -1],
        [0, 1]
    ];

    while (!queue.isEmpty()) {
        const [r, c, color] = queue.dequeue();
        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;

            if (nr >= 0 && nr < n && nc >= 0 && nc < m && grid[nr][nc] === 0) {
                grid[nr][nc] = color;
                queue.enqueue([nr, nc, color]);
            }
        }
    }

    return grid;
};