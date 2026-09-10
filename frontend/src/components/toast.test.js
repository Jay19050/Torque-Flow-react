import { act, render, screen } from '@testing-library/react';
import { ToastProvider, useToast } from './Toast';

function Raiser({ message, tone }) {
  const { showToast } = useToast();
  return <button type="button" onClick={() => showToast(message, tone)}>Raise</button>;
}

describe('Toast', () => {
  it('mounts the live region and shows raised toasts with tone', () => {
    render(
      <ToastProvider>
        <Raiser message="Saved" tone="ok" />
      </ToastProvider>
    );
    expect(screen.getByRole('status')).toBeInTheDocument();
    act(() => {
      screen.getByRole('button', { name: 'Raise' }).click();
    });
    const toast = screen.getByText('Saved');
    expect(toast).toHaveClass('tf-toast--ok');
  });
});
