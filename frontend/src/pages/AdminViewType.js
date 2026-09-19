import { useCallback, useEffect, useState } from 'react';
import Section from '../components/Section';
import Eyebrow from '../components/Eyebrow';
import DataTable from '../components/DataTable';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../components/Toast';

function AdminViewType() {
  const [type, setType] = useState([]);
  const [pendingDelete, setPendingDelete] = useState(null);
  const { showToast } = useToast();

  const getType = useCallback(async () => {
    const result = await fetch('http://localhost:5000/fetch_type');
    const res = await result.json();
    setType(res);
  }, []);

  useEffect(() => { getType(); }, [getType]);

  const confirmDelete = async () => {
    const tid = pendingDelete.type_id;
    setPendingDelete(null);
    const result = await fetch(`http://localhost:5000/delete_type/${tid}`, { method: 'Delete' });
    const res = await result.json();
    if (res) {
      showToast('Service type deleted', 'ok');
      getType();
    }
  };

  const columns = [
    { key: 'type_id', header: 'ID', variant: 'num' },
    { key: 'service_type', header: 'Service type', variant: 'name' },
    { key: 'description', header: 'Description' },
    { key: 'price', header: 'Price', variant: 'num', render: (r) => `₹${r.price}` },
    {
      key: 'type_img',
      header: 'Image',
      render: (r) => r.type_img
        ? <img src={`http://localhost:5000/type_img/${r.type_img}`} alt={r.service_type} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
        : <span style={{ color: 'var(--fg-light-mu)' }}>No image</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (r) => (
        <div className="tf-row-actions">
          <Button size="sm" variant="ghost-dark" to={`/admin_edit_type/${r.type_id}`}>Edit</Button>
          <Button size="sm" variant="danger" onClick={() => setPendingDelete(r)}>Delete</Button>
        </div>
      ),
    },
  ];

  return (
    <main>
      <Section tone="dark">
        <div className="tf-stack">
          <div className="tf-toolbar">
            <div className="tf-stack--tight">
              <Eyebrow>Admin</Eyebrow>
              <h1 className="tf-page-head__title">Service types</h1>
            </div>
            <Button size="sm" to="/admin_add_type">Add service type</Button>
          </div>

          <DataTable
            columns={columns}
            rows={type}
            getRowKey={(row) => `type-${row.type_id}`}
            emptyMessage="No service types yet"
            label="Service types"
          />
        </div>
      </Section>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete service type"
        message={pendingDelete
          ? `${pendingDelete.service_type} will be removed permanently.`
          : ''}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </main>
  );
}

export default AdminViewType;
