import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import About from './About';

describe('About', () => {
  const renderPage = () =>
    render(
      <MemoryRouter>
        <About />
      </MemoryRouter>
    );

  it('leads with the brand story', () => {
    renderPage();
    expect(
      screen.getByRole('heading', { level: 1, name: 'About Torque Flow' })
    ).toBeInTheDocument();
  });

  it('shows the workshop image and the numbers', () => {
    renderPage();
    expect(screen.getByAltText('Red Ferrari bodywork')).toHaveAttribute('src', '/images/ferrari.avif');
    expect(screen.getByText('Partner centres')).toBeInTheDocument();
    expect(screen.getByText('48H')).toBeInTheDocument();
  });

  it('closes by converting through login', () => {
    renderPage();
    expect(screen.getByRole('link', { name: 'Book a service' })).toHaveAttribute('href', '/login');
  });
});
