import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ServiceGrid from './ServiceGrid';

const renderSection = () =>
  render(
    <MemoryRouter>
      <ServiceGrid />
    </MemoryRouter>
  );

describe('ServiceGrid', () => {
  it('heads the section with its promise', () => {
    renderSection();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Premium Maintenance for Every Vehicle' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Services/ })).toHaveAttribute('href', '/services');
  });

  it('cards all four services to the services page', () => {
    renderSection();
    const cards = screen.getAllByRole('link', { name: /Full Diagnostics|Engine & Performance Repair|AC & Climate System Repair|Tire & Wheel Replacement/ });
    expect(cards).toHaveLength(4);
    cards.forEach((card) => expect(card).toHaveAttribute('href', '/services'));
    expect(within(cards[0]).getByText('Deep scanning that detects issues.')).toBeInTheDocument();
  });
});
