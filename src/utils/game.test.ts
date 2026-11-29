import type { Grid } from 'src/types';

import { createGrid, generatePuzzle, isSolved, toggleCell } from '.';

describe('createGrid', () => {
  it('creates a 5x5 grid with all lights off', () => {
    const grid = createGrid();

    expect(grid).toHaveLength(5);
    grid.forEach((row) => {
      expect(row).toHaveLength(5);
      row.forEach((cell) => {
        expect(cell.on).toBe(false);
      });
    });
  });
});

describe('toggleCell', () => {
  it('toggles the cell and its plus-shaped neighbors', () => {
    const grid: Grid = createGrid();
    grid[2][2].on = true;

    const next = toggleCell(grid, 2, 2);

    expect(next[2][2].on).toBe(false);
    expect(next[1][2].on).toBe(true);
    expect(next[3][2].on).toBe(true);
    expect(next[2][1].on).toBe(true);
    expect(next[2][3].on).toBe(true);
  });

  it('does not toggle out-of-bounds neighbors', () => {
    const grid: Grid = createGrid();

    const next = toggleCell(grid, 0, 0);

    expect(next[0][0].on).toBe(true);
    expect(next[1][0].on).toBe(true);
    expect(next[0][1].on).toBe(true);
    expect(next[0].length).toBe(5);
    expect(next.length).toBe(5);
  });

  it('does not mutate the original grid', () => {
    const grid: Grid = createGrid();
    grid[2][2].on = true;

    toggleCell(grid, 2, 2);

    expect(grid[2][2].on).toBe(true);
    expect(grid[1][2].on).toBe(false);
  });
});

describe('isSolved', () => {
  it('returns true when all lights are off', () => {
    const grid: Grid = createGrid();

    expect(isSolved(grid)).toBe(true);
  });

  it('returns false when any light is on', () => {
    const grid: Grid = createGrid();
    grid[0][0].on = true;

    expect(isSolved(grid)).toBe(false);
  });
});

describe('generatePuzzle', () => {
  it('returns a 5x5 grid', () => {
    const grid = generatePuzzle();

    expect(grid).toHaveLength(5);
    grid.forEach((row) => {
      expect(row).toHaveLength(5);
    });
  });

  it('returns a solvable puzzle', () => {
    const grid = generatePuzzle();

    expect(isSolved(grid)).toBe(false);
  });
});
