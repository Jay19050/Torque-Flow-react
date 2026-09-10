import { render, screen, within } from '@testing-library/react';
import ContactInfo from './ContactInfo';

describe('ContactInfo', () => {
  it('heads the band with its promise', () => {
    render(<ContactInfo />);
    expect(
      screen.getByRole('heading', { level: 2, name: 'Get in Touch' })
    ).toBeInTheDocument();
  });

  it('lists all four contact points', () => {
    render(<ContactInfo />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(4);
    expect(within(items[0]).getByRole('heading', { level: 3, name: 'Location' })).toBeInTheDocument();
    expect(within(items[0]).getByText('40+ cities in India')).toBeInTheDocument();
    expect(within(items[3]).getByRole('heading', { level: 3, name: 'Working Hours' })).toBeInTheDocument();
  });

  it('links phone and email', () => {
    render(<ContactInfo />);
    expect(screen.getByRole('link', { name: '+91 9408663504' })).toHaveAttribute(
      'href',
      'tel:+919408663504'
    );
    expect(screen.getByRole('link', { name: 'contact@torqueflow.com' })).toHaveAttribute(
      'href',
      'mailto:contact@torqueflow.com'
    );
  });
});
