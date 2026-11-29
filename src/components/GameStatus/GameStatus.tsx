import type { GameStatus } from 'src/types';

interface GameStatusProps {
  moves: number;
  status: GameStatus;
  onNewGame: () => void;
}

export function GameStatus({ moves, status, onNewGame }: GameStatusProps) {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-center sm:text-left">
        <p className="text-slate-400 dark:text-slate-500">Moves</p>
        <p className="text-2xl font-bold">{moves}</p>
      </div>
      {status === 'won' && (
        <div className="text-center sm:text-left">
          <p className="font-bold text-green-400 dark:text-green-400">
            You win! All the lights are off.
          </p>
        </div>
      )}
      <button
        className="rounded-lg border border-blue-600 bg-blue-600 px-4 py-2 font-medium text-white shadow-[0_0_12px_rgba(82,107,255,0.5)] hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 active:bg-blue-700 dark:border-blue-500 dark:hover:bg-blue-500 dark:active:bg-blue-700"
        onClick={onNewGame}
        type="button"
      >
        New Game
      </button>
    </div>
  );
}
