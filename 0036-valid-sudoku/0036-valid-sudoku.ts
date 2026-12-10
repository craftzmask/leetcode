function isValidSudoku(board: string[][]): boolean {
    const init = (size: number) => Array.from({ length: size }, () => new Set<string>());

    const boardSize = 9;
    const rows = init(boardSize);
    const cols = init(boardSize);
    const boxes = init(boardSize);

    for (let r = 0; r < boardSize; r++) {
        for (let c = 0; c < boardSize; c++) {
            const cell = board[r][c];
            if (cell === '.') continue;

            const i = Math.floor(r / 3) * 3 + Math.floor(c / 3);
            const options = [rows[r], cols[c], boxes[i]];
            if (options.some(option => option.has(cell))) {
                return false;
            }

            options.forEach(option => option.add(cell));
        }
    }

    return true;
};