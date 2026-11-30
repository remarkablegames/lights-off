import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Cell } from '.';

describe('Cell', () => {
  it('renders off state', () => {
    render(<Cell cell={{ on: false }} row={0} column={0} onClick={vi.fn()} />);

    const button = screen.getByRole('button', { name: 'Light 1, 1' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toBeVisible();
  });

  it('renders on state', () => {
    render(<Cell cell={{ on: true }} row={2} column={3} onClick={vi.fn()} />);

    const button = screen.getByRole('button', { name: 'Light 3, 4' });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toBeVisible();
  });

  it('calls onClick with row and column', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Cell cell={{ on: false }} row={0} column={0} onClick={onClick} />);

    const button = screen.getByRole('button', { name: 'Light 1, 1' });
    await user.click(button);
    expect(onClick).toHaveBeenCalledWith(0, 0);
  });

  it('does not crash on hover', async () => {
    const user = userEvent.setup();
    render(<Cell cell={{ on: false }} row={0} column={0} onClick={vi.fn()} />);

    const button = screen.getByRole('button', { name: 'Light 1, 1' });
    await user.hover(button);
  });
});
