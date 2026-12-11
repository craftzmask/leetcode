class Solution {
public:
    bool isValidSudoku(vector<vector<char>>& board) {
        vector<unordered_set<char>> rows(9);
        vector<unordered_set<char>> cols(9);
        vector<unordered_set<char>> boxes(9);

        for (int i = 0; i < 9; i++) {
            for (int j = 0; j < 9; j++) {
                const char cell = board[i][j];
                if (cell == '.') continue;

                const int index = (i / 3) * 3 + (j / 3);
                if (rows[i].contains(cell) || cols[j].contains(cell) || boxes[index].contains(cell)) {
                    return false;
                }

                rows[i].insert(cell);
                cols[j].insert(cell);
                boxes[index].insert(cell);
            }
        }

        return true;
    }
};