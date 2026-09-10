import { fireEvent, render, screen } from '@testing-library/react';
import CompareSlider from './CompareSlider';

const BEFORE = { src: '/images/before.png' };
const AFTER = { src: '/images/after.png', alt: 'Finished service work' };

const renderSlider = () => render(<CompareSlider before={BEFORE} after={AFTER} />);

describe('CompareSlider', () => {
  it('shows the after image with its description', () => {
    renderSlider();
    expect(screen.getByAltText('Finished service work')).toHaveAttribute('src', '/images/after.png');
  });

  it('labels both halves', () => {
    renderSlider();
    expect(screen.getByText('Before')).toBeInTheDocument();
    expect(screen.getByText('After')).toBeInTheDocument();
  });

  it('starts centred and moves with the keyboard', () => {
    renderSlider();
    const handle = screen.getByRole('slider');
    expect(handle).toHaveAttribute('aria-valuenow', '50');
    fireEvent.keyDown(handle, { key: 'ArrowRight' });
    expect(handle).toHaveAttribute('aria-valuenow', '54');
    fireEvent.keyDown(handle, { key: 'ArrowLeft' });
    fireEvent.keyDown(handle, { key: 'ArrowLeft' });
    expect(handle).toHaveAttribute('aria-valuenow', '46');
  });

  it('never drags past its stops', () => {
    renderSlider();
    const handle = screen.getByRole('slider');
    fireEvent.keyDown(handle, { key: 'Home' });
    expect(handle).toHaveAttribute('aria-valuenow', '4');
    fireEvent.keyDown(handle, { key: 'End' });
    expect(handle).toHaveAttribute('aria-valuenow', '96');
  });
});
