import { fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '../components/Toast';
import AdminViewCenter from './AdminViewCenter';

const CENTRES = [
  {
    center_id: 1,
    center_name: 'Apex Motor Works',
    address: '12 GIDC',
    city: 'Ahmedabad',
    mobile_no: '9825041188',
    email_id: 'apex@torqueflow.in',
  },
];

const renderPage = () =>
  render(
    <MemoryRouter>
      <ToastProvider>
        <AdminViewCenter />
      </ToastProvider>
    </MemoryRouter>
  );

describe('AdminViewCenter', () => {
  afterEach(() => jest.restoreAllMocks());

  it('lists service centres from the API', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({ json: async () => CENTRES });
    renderPage();
    expect(await screen.findByText('Apex Motor Works')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Service centres' })).toBeInTheDocument();
  });

  it('deletes through the confirm dialog', async () => {
    const fetchSpy = jest
      .spyOn(global, 'fetch')
      .mockResolvedValueOnce({ json: async () => CENTRES })
      .mockResolvedValueOnce({ json: async () => ({ deletedCount: 1 }) })
      .mockResolvedValue({ json: async () => [] });
    renderPage();
    await screen.findByText('Apex Motor Works');

    const row = screen.getByText('Apex Motor Works').closest('tr');
    fireEvent.click(within(row).getByRole('button', { name: 'Delete' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Delete' }));
    expect(fetchSpy).toHaveBeenCalledWith(
      'http://localhost:5000/delete_center/1',
      expect.objectContaining({ method: 'Delete' })
    );
    expect(await screen.findByText('Service centre deleted')).toBeInTheDocument();
  });
});
