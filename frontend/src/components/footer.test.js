import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from './Footer';

const renderFooter = () =>
  render(
    <MemoryRouter>
      <Footer />
    </MemoryRouter>
  );

describe('Footer', () => {
  it('signs the brand with its copyright', () => {
    renderFooter();
    expect(screen.getByText('Torque Flow')).toBeInTheDocument();
    expect(
      screen.getByText(`© ${new Date().getFullYear()} Torque Flow. All rights reserved.`)
    ).toBeInTheDocument();
  });

  it('links every footer destination', () => {
    renderFooter();
    const nav = screen.getByRole('navigation', { name: 'Footer' });
    const destinations = {
      Home: '/',
      Services: '/services',
      About: '/about',
      Contact: '/contact',
    };
    Object.entries(destinations).forEach(([name, to]) => {
      expect(within(nav).getByRole('link', { name })).toHaveAttribute('href', to);
    });
  });

  it('exposes real contact links plus hours', () => {
    renderFooter();
    expect(screen.getByRole('link', { name: '+91 9408663504' })).toHaveAttribute(
      'href',
      'tel:+919408663504'
    );
    expect(screen.getByRole('link', { name: 'contact@torqueflow.com' })).toHaveAttribute(
      'href',
      'mailto:contact@torqueflow.com'
    );
    expect(screen.getByText('Mon–Sat: 9:00 AM – 7:00 PM')).toBeInTheDocument();
  });

  it('keeps social links hoverable placeholders', () => {
    renderFooter();
    ['Instagram', 'Facebook', 'Linkedin'].forEach((name) => {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href', '#');
    });
  });

  it('seats the founders at the bottom left', () => {
    renderFooter();
    expect(screen.getByText(/Jay.*Swapnil.*Parthiv/)).toBeInTheDocument();
    expect(screen.getByText('Premium Vehicle Service')).toBeInTheDocument();
    expect(screen.getByText('India')).toBeInTheDocument();
  });
});
