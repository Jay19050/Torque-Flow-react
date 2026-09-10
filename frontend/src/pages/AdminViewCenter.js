import { useCallback, useEffect, useState } from 'react';
import Section from '../components/Section';
import Eyebrow from '../components/Eyebrow';
import DataTable from '../components/DataTable';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../components/Toast';

function AdminViewCenter() {
  const [servicecenter, setServicecenter] = useState([]);
  const [pendingDelete, setPendingDelete] = useState(null);
  const { showToast } = useToast();

  const getservicecenter = useCallback(async () => {
    const result = await fetch('http://localhost:5000/fetch_servicecenter');
    const res = await result.json();
    setServicecenter(res);
  }, []);

  useEffect(() => { getservicecenter(); }, [getservicecenter]);

  const confirmDelete = async () => {
    const cid = pendingDelete.center_id;
    setPendingDelete(null);
    const result = await fetch(`http://localhost:5000/delete_center/${cid}`, { method: 'Delete' });
    const res = await result.json();
    if (res) {
      showToast('Service centre deleted', 'ok');
      getservicecenter();
    }
  };

  const columns = [
    { key: 'center_id', header: 'ID', variant: 'num' },
    { key: 'center_name', header: 'Centre name', variant: 'name' },
    { key: 'address', header: 'Address' },
    { key: 'city', header: 'City' },
    { key: 'mobile_no', header: 'Mobile', variant: 'num' },
    { key: 'email_id', header: 'Email id' },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (r) => (
        <div className="tf-row-actions">
          <Button size="sm" variant="ghost-dark" to={`/admin_edit_center/${r.center_id}`}>Edit</Button>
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
              <h1 className="tf-page-head__title">Service centres</h1>
            </div>
            <Button size="sm" to="/admin_manage_service_center">Add service centre</Button>
          </div>

          <DataTable
            columns={columns}
            rows={servicecenter}
            getRowKey={(row) => `center-${row.center_id}`}
            emptyMessage="No service centres yet"
            label="Service centres"
          />
        </div>
      </Section>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete service centre"
        message={pendingDelete
          ? `${pendingDelete.center_name} will be removed permanently.`
          : ''}
        onConfirm={confirmDelete}
        onCancel={() => setPendingDelete(null)}
      />
    </main>
  );
}

export default AdminViewCenter;
