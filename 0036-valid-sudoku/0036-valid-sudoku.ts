function isValidSudoku(board: string[][]): boolean {
    const rows = new Map<number, Set<string>>();
    const cols = new Map<number, Set<string>>();
    const boxes = new Map<string, Set<string>>();

    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const cell = board[r][c];
            if (cell === '.') continue;
            
            const key = `${Math.floor(r / 3)},${Math.floor(c / 3)}`;
            const row = rows.get(r) ?? new Set<string>();
            const col = cols.get(c) ?? new Set<string>();
            const box = boxes.get(key) ?? new Set<string>();

            if (row.has(cell) || col.has(cell) || box.has(cell)) {
                return false;
            }

            row.add(cell);
            col.add(cell);
            box.add(cell);

            rows.set(r, row);
            cols.set(c, col);
            boxes.set(key, box);
        }
    }

    return true;
};