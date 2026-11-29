import { act, render, renderHook, screen } from '@testing-library/react';
import { useGame } from 'src/hooks';
import type { Grid } from 'src/types';
import { createGrid } from 'src/utils';

import { Game } from '.';

describe('useGame', () => {
  it('starts with a puzzle, zero moves, and playing status', () => {
    const { result } = renderHook(() => useGame());

    expect(result.current.moves).toBe(0);
    expect(result.current.status).toBe('playing');
    expect(result.current.grid).toHaveLength(5);
    expect(result.current.grid[0]).toHaveLength(5);
  });

  it('toggles the clicked cell and neighbors and increments moves', () => {
    const { result } = renderHook(() => useGame());
    const before = result.current.grid;

    act(() => {
      result.current.handleCellClick(2, 2);
    });

    expect(result.current.moves).toBe(1);
    expect(result.current.grid).not.toBe(before);
    expect(result.current.status).toBe('playing');
  });

  it('sets status to won when a click turns all lights off', () => {
    const grid: Grid = createGrid();
    grid[2][2].on = true;
    grid[1][2].on = true;
    grid[3][2].on = true;
    grid[2][1].on = true;
    grid[2][3].on = true;

    const { result } = renderHook(() => useGame(grid));

    act(() => {
      result.current.handleCellClick(2, 2);
    });

    expect(result.current.status).toBe('won');
  });

  it('ignores clicks and keeps state after winning', () => {
    const grid: Grid = createGrid();
    grid[2][2].on = true;
    grid[1][2].on = true;
    grid[3][2].on = true;
    grid[2][1].on = true;
    grid[2][3].on = true;

    const { result } = renderHook(() => useGame(grid));

    act(() => {
      result.current.handleCellClick(2, 2);
    });
    expect(result.current.status).toBe('won');

    const movesBefore = result.current.moves;
    const gridBefore = result.current.grid;

    act(() => {
      result.current.handleCellClick(0, 0);
    });

    expect(result.current.moves).toBe(movesBefore);
    expect(result.current.grid).toBe(gridBefore);
    expect(result.current.status).toBe('won');
  });

  it('newGame resets moves and status and generates a new puzzle', () => {
    const { result } = renderHook(() => useGame());

    act(() => {
      result.current.handleCellClick(2, 2);
    });
    expect(result.current.moves).toBe(1);
    expect(result.current.status).toBe('playing');

    act(() => {
      result.current.newGame();
    });

    expect(result.current.moves).toBe(0);
    expect(result.current.status).toBe('playing');
    expect(result.current.grid).toHaveLength(5);
  });
});

describe('Game', () => {
  it('renders the game', () => {
    render(<Game />);

    expect(screen.getByRole('heading', { name: 'Lights Off' })).toBeVisible();
    expect(screen.getAllByRole('button')).toHaveLength(26);
    expect(screen.getByRole('button', { name: 'New Game' })).toBeVisible();
  });
});
