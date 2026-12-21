/**
 * @param {character[][]} board
 * @return {boolean}
 */
var isValidSudoku = function(board) {
    const init = () => Array.from({ length: 9 }, () => new Set());

    const rows = init();
    const cols = init();
    const boxes = init();

    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9; j++) {
            const cell = board[i][j];
            if (cell === '.') continue;

            const key = Math.floor(i / 3) * 3 + Math.floor(j / 3);
            const options = [rows[i], cols[j], boxes[key]];
            if (options.some(option => option.has(cell))) {
                return false;
            }

            options.forEach(option => option.add(cell));
        }
    }

    return true;
};