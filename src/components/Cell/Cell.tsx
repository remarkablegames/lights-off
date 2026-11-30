import type { Cell } from 'src/types';
import { select, type } from 'websfx';

interface CellProps {
  cell: Cell;
  row: number;
  column: number;
  onClick: (row: number, column: number) => void;
}

export function Cell({ cell, row, column, onClick }: CellProps) {
  const base =
    'aspect-square rounded-lg border transition-transform duration-100 active:scale-95 hover:scale-105 focus-visible:outline-2 focus-visible:outline-blue-500 focus-visible:outline-offset-2';
  const off = 'bg-slate-800 border-slate-500 dark:bg-slate-900';
  const on =
    'bg-yellow-400 border-yellow-300 shadow-[0_0_12px_rgba(255,212,90,0.6)]';

  return (
    <button
      aria-label={`Light ${String(row + 1)}, ${String(column + 1)}`}
      aria-pressed={cell.on}
      className={`${base} cursor-pointer ${cell.on ? on : off}`}
      onMouseEnter={() => {
        type();
      }}
      onClick={() => {
        select();
        onClick(row, column);
      }}
      type="button"
    />
  );
}
