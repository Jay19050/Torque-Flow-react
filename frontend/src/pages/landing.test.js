import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Landing from './Landing';

const renderPage = () =>
  render(
    <MemoryRouter>
      <Landing />
    </MemoryRouter>
  );

describe('Landing', () => {
  it('leads with the value headline', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Premium car service at a fixed price' })
    ).toBeInTheDocument();
  });

  it('shows the centre-count badge', () => {
    renderPage();
    expect(screen.getByText('40+ certified partner centres')).toBeInTheDocument();
  });

  it('sends the hero CTA to login', () => {
    renderPage();
    expect(screen.getByRole('link', { name: 'Book a service' })).toHaveAttribute('href', '/login');
  });

  it('labels the hero image', () => {
    renderPage();
    expect(screen.getByAltText('Maybach grille and bonnet ornament at dusk')).toHaveAttribute(
      'src',
      '/images/hero-img.png'
    );
  });

  it('follows the hero with the standout section', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Why Torque Flow stands out' })
    ).toBeInTheDocument();
  });

  it('runs the work marquee below standout', () => {
    renderPage();
    expect(screen.getByRole('region', { name: 'Recent work' })).toBeInTheDocument();
  });

  it('shows the results section with both comparisons', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Real work. Visible results.' })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('slider')).toHaveLength(2);
  });

  it('lists the service cards below results', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Premium Maintenance for Every Vehicle' })
    ).toBeInTheDocument();
  });

  it('closes with the process section', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 2, name: 'How we work' })
    ).toBeInTheDocument();
  });

  it('catches leftovers with the FAQ teaser', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Didn’t find what you’re looking for?' })
    ).toBeInTheDocument();
  });
});
