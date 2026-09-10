import { render, screen, within } from '@testing-library/react';
import Standout from './Standout';

describe('Standout', () => {
  it('heads the section with its promise', () => {
    render(<Standout />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Why Torque Flow stands out' })
    ).toBeInTheDocument();
  });

  it('lists exactly the four points', () => {
    render(<Standout />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(4);
    expect(within(items[0]).getByRole('heading', { level: 3, name: 'Honest pricing' })).toBeInTheDocument();
    expect(within(items[1]).getByRole('heading', { level: 3, name: 'Repairs that last' })).toBeInTheDocument();
    expect(within(items[2]).getByRole('heading', { level: 3, name: 'Accurate diagnosis' })).toBeInTheDocument();
    expect(within(items[3]).getByRole('heading', { level: 3, name: '48-hour turnaround' })).toBeInTheDocument();
  });
});
