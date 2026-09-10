import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ToastProvider } from '../components/Toast';
import AdminEditCenter from './AdminEditCenter';

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={['/admin_edit_center/1']}>
      <ToastProvider>
        <Routes>
          <Route path="/admin_edit_center/:cid" element={<AdminEditCenter />} />
          <Route path="/admin_view_center" element={<h1>Centres</h1>} />
        </Routes>
      </ToastProvider>
    </MemoryRouter>
  );

describe('AdminEditCenter', () => {
  afterEach(() => jest.restoreAllMocks());

  it('prefills the form from the API', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      json: async () => ({
        center_name: 'Apex Motor Works',
        address: '12 GIDC',
        city: 'Ahmedabad',
        mobile_no: '9825041188',
        email_id: 'apex@torqueflow.in',
        pwd: 'secret1',
      }),
    });
    renderPage();
    expect(await screen.findByDisplayValue('Apex Motor Works')).toBeInTheDocument();
    expect(screen.getByDisplayValue('apex@torqueflow.in')).toBeInTheDocument();
  });

  it('posts the update with the id in the body', async () => {
    const fetchSpy = jest
      .spyOn(global, 'fetch')
      .mockResolvedValueOnce({
        json: async () => ({
          center_name: 'Apex Motor Works',
          address: '12 GIDC',
          city: 'Ahmedabad',
          mobile_no: '9825041188',
          email_id: 'apex@torqueflow.in',
          pwd: 'secret1',
        }),
      })
      .mockResolvedValue({ json: async () => ({ acknowledged: true, modifiedCount: 1 }) });
    renderPage();
    await screen.findByDisplayValue('Apex Motor Works');
    fireEvent.click(screen.getByRole('button', { name: 'Update' }));

    expect(fetchSpy).toHaveBeenCalledWith(
      'http://localhost:5000/update_service_center',
      expect.objectContaining({
        method: 'post',
        body: expect.stringContaining('"cid":"1"'),
      })
    );
    expect(await screen.findByRole('heading', { name: 'Centres' })).toBeInTheDocument();
    expect(await screen.findByText('Service centre updated')).toBeInTheDocument();
  });
});
