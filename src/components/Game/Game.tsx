import { GameStatus } from 'src/components/GameStatus';
import { Grid } from 'src/components/Grid';
import { useGame } from 'src/hooks';

export function Game() {
  const { grid, moves, status, handleCellClick, newGame } = useGame();

  return (
    <main className="mx-auto max-w-4xl p-8 text-center dark:bg-slate-900 dark:text-slate-100">
      <h1 className="my-6 text-5xl font-bold sm:my-10">Lights Off</h1>
      <p className="my-6 text-slate-400 dark:text-slate-500">
        Switch off every light. Each move toggles a plus-shaped group.
      </p>
      <Grid grid={grid} onCellClick={handleCellClick} />
      <GameStatus moves={moves} onNewGame={newGame} status={status} />
    </main>
  );
}
