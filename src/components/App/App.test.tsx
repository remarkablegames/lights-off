import { render, screen } from '@testing-library/react';

import { App } from '.';

describe('App component', () => {
  it('renders the game', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Lights Off' })).toBeVisible();
    expect(screen.getAllByRole('button')).toHaveLength(26);
    expect(screen.getByRole('button', { name: 'New Game' })).toBeVisible();
  });
});
