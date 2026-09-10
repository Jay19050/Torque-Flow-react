import { render, screen, within } from '@testing-library/react';
import Process from './Process';

describe('Process', () => {
  it('heads the section with its promise', () => {
    render(<Process />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'How we work' })
    ).toBeInTheDocument();
  });

  it('lists the three steps in order', () => {
    render(<Process />);
    const steps = screen.getAllByRole('listitem');
    expect(steps).toHaveLength(3);
    expect(within(steps[0]).getByRole('heading', { level: 3, name: 'Pick a service' })).toBeInTheDocument();
    expect(within(steps[1]).getByRole('heading', { level: 3, name: 'Lock the price' })).toBeInTheDocument();
    expect(within(steps[2]).getByRole('heading', { level: 3, name: 'Expert repair' })).toBeInTheDocument();
  });

  it('shows the workshop image', () => {
    render(<Process />);
    expect(screen.getByAltText('Red Ferrari bodywork detail')).toHaveAttribute('src', '/images/ferrari.avif');
  });
});
