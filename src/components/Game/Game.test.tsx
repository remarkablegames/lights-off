import { render, screen } from '@testing-library/react';

import { Game } from '.';

describe('Game', () => {
  it('renders the game', () => {
    render(<Game />);

    expect(screen.getByRole('heading', { name: 'Lights Off' })).toBeVisible();
    expect(screen.getAllByRole('button')).toHaveLength(26);
    expect(screen.getByRole('button', { name: 'New Game' })).toBeVisible();
  });
});
