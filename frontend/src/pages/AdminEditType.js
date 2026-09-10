import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Section from '../components/Section';
import Eyebrow from '../components/Eyebrow';
import Field from '../components/Field';
import Button from '../components/Button';
import { useToast } from '../components/Toast';

function AdminEditType() {
  const navigate = useNavigate();
  const params = useParams();
  const { showToast } = useToast();

  const [type, setType] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState({});

  const fetchsingletype = useCallback(async () => {
    const result = await fetch(`http://localhost:5000/fetch_single_type/${params.tid}`);
    const res = await result.json();
    setType(res.service_type ?? '');
    setDesc(res.description ?? '');
    setPrice(res.price ?? '');
  }, [params.tid]);

  useEffect(() => { fetchsingletype(); }, [fetchsingletype]);

  /* Validation rules carried over unchanged from src/admin_edit_type.js */
  const handlevalidation = (e) => {
    e.preventDefault();

    const x = {};
    const v = /^[A-Za-z ]{2,50}$/;
    const m = /^[0-9]+$/;

    if (type === '') x.type = 'Please Enter Service type';
    else if (!v.test(type)) x.type = 'Please Enter Only Alphabets In Service type';
    else x.type = '';

    if (desc === '') x.desc = 'Please Enter Description';
    else x.desc = '';

    if (String(price) === '') x.price = 'Please Enter Price';
    else if (!m.test(String(price))) x.price = 'Price Should Contain Only Numbers';
    else x.price = '';

    setError(x);

    if (Object.values(x).some((message) => message !== '')) return;
    update_type();
  };

  const update_type = async () => {
    const result = await fetch(`http://localhost:5000/update_type/${params.tid}`, {
      method: 'post',
      body: JSON.stringify({ type, desc, price }),
      headers: { 'Content-Type': 'application/json' },
    });

    const res = await result.json();

    if (res.modifiedCount > 0 || res.acknowledged) {
      showToast('Service type updated', 'ok');
      navigate('/admin_view_type');
    } else {
      showToast('Nothing was changed', 'danger');
    }
  };

  return (
    <main>
      <Section tone="dark">
        <div className="tf-page-head">
          <Eyebrow>Admin / record {params.tid}</Eyebrow>
          <h1 className="tf-page-head__title">Edit service type</h1>
        </div>
      </Section>

      <Section tone="paper-2">
        <form className="tf-form-panel" onSubmit={handlevalidation} noValidate>
          <Field id="type" label="Service type" value={type}
                 onChange={(e) => setType(e.target.value)} error={error.type} />
          <Field id="desc" label="Description" as="textarea" value={desc}
                 onChange={(e) => setDesc(e.target.value)} error={error.desc} />
          <Field id="price" label="Price" inputMode="numeric" value={price}
                 onChange={(e) => setPrice(e.target.value)} error={error.price}
                 hint="Rupees, digits only" />

          <div className="tf-form-panel__actions">
            <Button type="submit">Update</Button>
            <Button variant="ghost-light" to="/admin_view_type">Cancel</Button>
          </div>
        </form>
      </Section>
    </main>
  );
}

export default AdminEditType;
