import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ConfirmDialog from './ConfirmDialog';

const props = {
  title: 'Delete service type',
  message: 'Oil will be removed permanently.',
  onConfirm: jest.fn(),
  onCancel: jest.fn(),
};

const renderDialog = (open) =>
  render(
    <MemoryRouter>
      <ConfirmDialog {...props} open={open} />
    </MemoryRouter>
  );

describe('ConfirmDialog', () => {
  beforeEach(() => jest.clearAllMocks());

  it('renders nothing when closed', () => {
    const { container } = renderDialog(false);
    expect(container).toBeEmptyDOMElement();
  });

  it('asks with both actions and honours them', () => {
    renderDialog(true);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Oil will be removed permanently.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(props.onConfirm).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(props.onCancel).toHaveBeenCalledTimes(1);
  });

  it('cancels on Escape', () => {
    renderDialog(true);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(props.onCancel).toHaveBeenCalledTimes(1);
  });
});
