import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Services from './Services';

describe('Services', () => {
  const renderPage = () =>
    render(
      <MemoryRouter>
        <Services />
      </MemoryRouter>
    );

  it('leads with the expertise headline', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Our Expertise' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Advanced diagnostics and repair solutions for all major car manufacturers.')
    ).toBeInTheDocument();
  });

  it('shows the Porsche card', () => {
    renderPage();
    expect(screen.getByAltText('Orange Porsche headlight detail')).toHaveAttribute(
      'src',
      '/images/porsche.avif'
    );
  });

  it('repeats the home section head, then features all four services', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Premium Maintenance for Every Vehicle' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Expert care for performance, safety, and long-term reliability.')
    ).toBeInTheDocument();
    [
      'Full Diagnostics',
      'Engine & Performance Repair',
      'AC & Climate System Repair',
      'Tire & Wheel Replacement',
    ].forEach((title) => {
      expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    });
    expect(screen.getAllByRole('link', { name: 'Book a service' })).toHaveLength(4);
    screen.getAllByRole('link', { name: 'Book a service' }).forEach((cta) => {
      expect(cta).toHaveAttribute('href', '/login');
    });
  });
});
