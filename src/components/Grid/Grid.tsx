import { Cell } from 'src/components/Cell';
import type { Grid } from 'src/types';

interface GridProps {
  grid: Grid;
  onCellClick: (row: number, column: number) => void;
}

export function Grid({ grid, onCellClick }: GridProps) {
  return (
    <div
      aria-label="Lights Off game board"
      className="grid grid-cols-5 justify-center gap-2 sm:gap-3 md:gap-4"
    >
      {grid.map((rowCells, row) =>
        rowCells.map((cell, column) => (
          <Cell
            key={String(row) + '-' + String(column)}
            cell={cell}
            column={column}
            onClick={onCellClick}
            row={row}
          />
        )),
      )}
    </div>
  );
}
