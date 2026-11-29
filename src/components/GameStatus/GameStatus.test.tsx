import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { GameStatus } from '.';

describe('GameStatus', () => {
  it('shows moves and new game button when playing', async () => {
    const onNewGame = vi.fn();
    const user = userEvent.setup();
    render(<GameStatus moves={3} status="playing" onNewGame={onNewGame} />);

    expect(screen.getByText('Moves')).toBeVisible();
    expect(screen.getByText('3')).toBeVisible();
    expect(screen.getByRole('button', { name: 'New Game' })).toBeVisible();
    expect(screen.queryByText(/You win!/)).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'New Game' }));
    expect(onNewGame).toHaveBeenCalledTimes(1);
  });

  it('shows win message when won', () => {
    render(<GameStatus moves={7} status="won" onNewGame={vi.fn()} />);

    expect(screen.getByText(/You win! All the lights are off./)).toBeVisible();
  });
});
