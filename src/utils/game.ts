import type { Grid } from 'src/types';

const SIZE = 5;
const RANDOM_MOVES = 12;

const DIRECTIONS = [
  [0, 0],
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
] as const;

export function createGrid(): Grid {
  return Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => ({ on: false })),
  );
}

export function toggleCell(grid: Grid, row: number, column: number): Grid {
  const next = grid.map((rowCells) => rowCells.map((cell) => ({ ...cell })));

  for (const [dr, dc] of DIRECTIONS) {
    const r = row + dr;
    const c = column + dc;
    if (r >= 0 && r < SIZE && c >= 0 && c < SIZE) {
      next[r][c].on = !next[r][c].on;
    }
  }

  return next;
}

export function isSolved(grid: Grid): boolean {
  return grid.every((rowCells) => rowCells.every((cell) => !cell.on));
}

export function generatePuzzle(): Grid {
  let grid = createGrid();
  for (let move = 0; move < RANDOM_MOVES; move += 1) {
    const row = Math.floor(Math.random() * SIZE);
    const column = Math.floor(Math.random() * SIZE);
    grid = toggleCell(grid, row, column);
  }
  return grid;
}
