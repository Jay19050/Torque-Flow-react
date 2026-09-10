import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import FaqTeaser from './FaqTeaser';

describe('FaqTeaser', () => {
  const renderSection = () =>
    render(
      <MemoryRouter>
        <FaqTeaser />
      </MemoryRouter>
    );

  it('asks the catch-all question', () => {
    renderSection();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Didn’t find what you’re looking for?' })
    ).toBeInTheDocument();
    expect(screen.getByText('Send us your question and we’ll respond shortly.')).toBeInTheDocument();
  });

  it('links out to WhatsApp', () => {
    renderSection();
    const link = screen.getByRole('link', { name: 'Ask on WhatsApp' });
    expect(link).toHaveAttribute('href', 'https://www.whatsapp.com/');
  });
});
