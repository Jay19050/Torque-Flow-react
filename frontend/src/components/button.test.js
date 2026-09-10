import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Button from './Button';

const renderButton = (props, children = 'Save') =>
  render(
    <MemoryRouter>
      <Button {...props}>{children}</Button>
    </MemoryRouter>
  );

describe('Button', () => {
  it('renders the primary button by default', () => {
    renderButton({ type: 'submit' });
    const btn = screen.getByRole('button', { name: 'Save' });
    expect(btn).toHaveClass('tf-btn', 'tf-btn--primary');
    expect(btn).toHaveAttribute('type', 'submit');
  });

  it('applies variants and sizes', () => {
    renderButton({ variant: 'danger', size: 'sm', onClick: () => {} });
    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass('tf-btn--danger', 'tf-btn--sm');
  });

  it('renders a router link for to and an anchor for href', () => {
    renderButton({ to: '/admin_view_type' });
    expect(screen.getByRole('link', { name: 'Save' })).toHaveAttribute('href', '/admin_view_type');
  });

  it('passes through disabled', () => {
    renderButton({ disabled: true });
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled();
  });
});
