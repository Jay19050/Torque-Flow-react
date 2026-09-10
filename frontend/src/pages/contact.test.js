import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Contact from './Contact';

describe('Contact', () => {
  const renderPage = () =>
    render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>
    );

  it('leads with the contact headline', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Contact Us' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Get in touch with our team for diagnostics, repairs, and service inquiries.')
    ).toBeInTheDocument();
  });

  it('shows the BMW card', () => {
    renderPage();
    expect(screen.getByAltText('Black BMW front at night')).toHaveAttribute(
      'src',
      '/images/bmw.avif'
    );
  });

  it('follows with the contact info band', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Get in Touch' })
    ).toBeInTheDocument();
  });

  it('closes with the FAQ teaser', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Didn’t find what you’re looking for?' })
    ).toBeInTheDocument();
  });
});
