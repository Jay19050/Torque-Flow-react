import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ServiceFeature from './ServiceFeature';

const PROPS = {
  image: '/images/full-diagnostics.avif',
  alt: 'Dashboard lit with diagnostic warnings',
  title: 'Full Diagnostics',
  desc: 'Full system scan using advanced tools.',
};

const renderFeature = () =>
  render(
    <MemoryRouter>
      <ServiceFeature {...PROPS} />
    </MemoryRouter>
  );

describe('ServiceFeature', () => {
  it('heads the panel with the service name', () => {
    renderFeature();
    expect(screen.getByRole('heading', { level: 2, name: 'Full Diagnostics' })).toBeInTheDocument();
    expect(screen.getByText('Full system scan using advanced tools.')).toBeInTheDocument();
  });

  it('shows the service photo', () => {
    renderFeature();
    expect(screen.getByAltText('Dashboard lit with diagnostic warnings')).toHaveAttribute(
      'src',
      '/images/full-diagnostics.avif'
    );
  });

  it('sends booking intent to login', () => {
    renderFeature();
    expect(screen.getByRole('link', { name: 'Book a service' })).toHaveAttribute('href', '/login');
  });
});
