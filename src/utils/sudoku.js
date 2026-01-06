// Check if a value is valid at position
export function isSafe(board, row, col, value) {
  for (let i = 0; i < 9; i++) {
    if (board[row][i] === value && i !== col) return false;
    if (board[i][col] === value && i !== row) return false;
  }

  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;

  for (let r = startRow; r < startRow + 3; r++) {
    for (let c = startCol; c < startCol + 3; c++) {
      if (board[r][c] === value && (r !== row || c !== col)) {
        return false;
      }
    }
  }

  return true;
}

// Shuffle helper
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Solve Sudoku (Backtracking)
export function solveSudoku(board) {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (board[row][col] === "") {
        for (let num of shuffle(["1","2","3","4","5","6","7","8","9"])) {
          if (isSafe(board, row, col, num)) {
            board[row][col] = num;
            if (solveSudoku(board)) return true;
            board[row][col] = "";
          }
        }
        return false;
      }
    }
  }
  return true;
}

// Generate Full Board
export function generateFullBoard() {
  const board = Array(9).fill(0).map(() => Array(9).fill(""));
  solveSudoku(board);
  return board;
}

// Create Puzzle by removing cells
export function generatePuzzle(level = "easy") {
  const board = generateFullBoard();
  const puzzle = board.map(row => [...row]);

  let removeCount = 40;
  if (level === "medium") removeCount = 50;
  if (level === "hard") removeCount = 60;

  while (removeCount > 0) {
    const r = Math.floor(Math.random() * 9);
    const c = Math.floor(Math.random() * 9);

    if (puzzle[r][c] !== "") {
      puzzle[r][c] = "";
      removeCount--;
    }
  }
  
  return puzzle;
}
export function getSolvedBoard(board) {
  const copy = board.map(row => [...row]);
  solveSudoku(copy);
  return copy;
}
