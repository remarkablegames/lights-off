import { useEffect } from 'react';
import type { GameStatus } from 'src/types';
import { notification, success, type } from 'websfx';

interface GameStatusProps {
  moves: number;
  status: GameStatus;
  onNewGame: () => void;
}

export function GameStatus({ moves, status, onNewGame }: GameStatusProps) {
  useEffect(() => {
    if (status === 'won') {
      success();
    }
  }, [status]);

  return (
    <div className="mt-4 flex items-center justify-between gap-4">
      <div className="text-left">
        <p className="text-slate-400 dark:text-slate-500">Moves</p>
        <p className="text-2xl font-bold">{moves}</p>
      </div>
      {status === 'won' && (
        <div className="font-bold text-green-400">🎉 You win!</div>
      )}
      <button
        className="cursor-pointer rounded-lg border border-blue-600 bg-blue-600 px-4 py-2 font-medium text-white shadow-[0_0_12px_rgba(82,107,255,0.5)] hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 active:bg-blue-700 dark:border-blue-500"
        onMouseEnter={() => {
          type();
        }}
        onClick={() => {
          notification();
          onNewGame();
        }}
        type="button"
      >
        New Game
      </button>
    </div>
  );
}
