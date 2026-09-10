import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Results from './Results';

describe('Results', () => {
  const renderSection = () =>
    render(
      <MemoryRouter>
        <Results />
      </MemoryRouter>
    );

  it('heads the section with its promise', () => {
    renderSection();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Real work. Visible results.' })
    ).toBeInTheDocument();
  });

  it('shows both captioned comparison cards', () => {
    renderSection();
    expect(screen.getByRole('heading', { level: 3, name: 'Paint Correction' })).toBeInTheDocument();
    expect(screen.getByText('Scratches removed and gloss restored.')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Headlight Restoration' })).toBeInTheDocument();
    expect(screen.getByText('Oxidation removed for clearer headlights.')).toBeInTheDocument();
  });

  it('gives each card its own slider and a services exit', () => {
    renderSection();
    expect(screen.getAllByRole('slider')).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'View services' })).toHaveAttribute('href', '/services');
  });
});
