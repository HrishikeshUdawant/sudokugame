import { useEffect, useState } from "react";
import Cell from "./Cell";
import {
  generatePuzzle,
  isSafe,
  getSolvedBoard,
} from "../utils/sudoku";

/* ---------- helpers ---------- */
const createEmptyErrors = () =>
  Array.from({ length: 9 }, () => Array(9).fill(false));

/* ---------- component ---------- */
function SudokuBoard() {
  const [board, setBoard] = useState([]);
  const [fixed, setFixed] = useState([]);
  const [errors, setErrors] = useState(createEmptyErrors());
  const [solution, setSolution] = useState([]);
  const [time, setTime] = useState(0);
  const [completed, setCompleted] = useState(false);

  /* ---------- TIMER ---------- */
  useEffect(() => {
    if (completed) return;

    const interval = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [completed]);

  /* ---------- START / NEW GAME ---------- */
  const startGame = (level = "easy") => {
    const puzzle = generatePuzzle(level);

    setBoard(puzzle);
    setFixed(puzzle.map((row) => row.map((cell) => cell !== "")));
    setErrors(createEmptyErrors());
    setSolution(getSolvedBoard(puzzle));
    setTime(0);
    setCompleted(false);
  };

  /* ---------- INITIAL LOAD ---------- */
  useEffect(() => {
    startGame("easy");
  }, []);

  /* ---------- HANDLE INPUT ---------- */
  const handleChange = (r, c, value) => {
    if (!board.length || fixed[r][c]) return;

    const newBoard = board.map((row) => [...row]);
    const newErrors = errors.map((row) => [...row]);

    newBoard[r][c] = value;

    if (value !== "") {
      newErrors[r][c] = !isSafe(newBoard, r, c, value);
    } else {
      newErrors[r][c] = false;
    }

    setBoard(newBoard);
    setErrors(newErrors);

    checkWin(newBoard);
  };

  /* ---------- CHECK WIN ---------- */
  const checkWin = (currentBoard) => {
    if (!solution.length) return;

    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (currentBoard[r][c] !== solution[r][c]) {
          return;
        }
      }
    }

    setCompleted(true);
    saveBestTime();
  };

  /* ---------- SOLVE ---------- */
  const solveGame = () => {
    if (!solution.length) return;
    setBoard(solution.map((row) => [...row]));
    setCompleted(true);
  };

  /* ---------- RESET ---------- */
  const resetGame = () => {
    startGame("easy");
  };

  /* ---------- BEST TIME ---------- */
  const saveBestTime = () => {
    const best = localStorage.getItem("bestTime");
    if (!best || time < Number(best)) {
      localStorage.setItem("bestTime", time);
    }
  };

  /* ---------- UI ---------- */
  return (
    <>
      <h3>⏱ Time: {time}s</h3>
      <h4>🏆 Best: {localStorage.getItem("bestTime") || "--"}s</h4>

      <div style={{ marginBottom: "12px" }}>
        <button onClick={() => startGame("easy")}>Easy</button>
        <button onClick={() => startGame("medium")}>Medium</button>
        <button onClick={() => startGame("hard")}>Hard</button>
        <button onClick={resetGame}>Reset</button>
        <button onClick={solveGame}>Solve</button>
      </div>

      {completed && <h2>🎉 Puzzle Completed!</h2>}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(9, 40px)",
          gap: "2px",
          justifyContent: "center",
        }}
      >
        {board.map((row, r) =>
          row.map((cell, c) => (
            <Cell
              key={`${r}-${c}`}
              value={cell}
              fixed={fixed[r]?.[c]}
              hasError={errors[r]?.[c]}
              onChange={(val) => handleChange(r, c, val)}
            />
          ))
        )}
      </div>
    </>
  );
}

export default SudokuBoard;
