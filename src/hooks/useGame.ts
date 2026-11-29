import { useState } from 'react';
import type { GameStatus, Grid } from 'src/types';
import { generatePuzzle, isSolved, toggleCell } from 'src/utils';

export interface UseGame {
  grid: Grid;
  moves: number;
  status: GameStatus;
  handleCellClick: (row: number, column: number) => void;
  newGame: () => void;
}

export function useGame(initialGrid?: Grid): UseGame {
  const [grid, setGrid] = useState<Grid>(() => initialGrid ?? generatePuzzle());
  const [moves, setMoves] = useState(0);
  const [status, setStatus] = useState<GameStatus>('playing');

  const handleCellClick = (row: number, column: number) => {
    if (status === 'won') {
      return;
    }
    const next = toggleCell(grid, row, column);
    setGrid(next);
    setMoves((current) => current + 1);
    if (isSolved(next)) {
      setStatus('won');
    }
  };

  const newGame = () => {
    setGrid(generatePuzzle());
    setMoves(0);
    setStatus('playing');
  };

  return { grid, moves, status, handleCellClick, newGame };
}
