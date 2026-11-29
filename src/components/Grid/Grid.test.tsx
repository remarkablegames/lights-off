import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Grid } from '.';

const grid = [
  [{ on: false }, { on: true }],
  [{ on: true }, { on: false }],
];

describe('Grid', () => {
  it('renders one cell per grid entry', () => {
    render(<Grid grid={grid} onCellClick={vi.fn()} />);

    expect(screen.getAllByRole('button')).toHaveLength(4);
  });

  it('calls onCellClick with the clicked cell row and column', async () => {
    const onCellClick = vi.fn();
    const user = userEvent.setup();
    render(<Grid grid={grid} onCellClick={onCellClick} />);

    const buttons = screen.getAllByRole('button');

    await user.click(buttons[0]);
    expect(onCellClick).toHaveBeenCalledWith(0, 0);

    await user.click(buttons[3]);
    expect(onCellClick).toHaveBeenCalledWith(1, 1);
  });
});
