import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Section from '../components/Section';
import Eyebrow from '../components/Eyebrow';
import Field from '../components/Field';
import Button from '../components/Button';
import { useToast } from '../components/Toast';

function AdminAddType() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [type, setType] = useState('');
  const [desc, setDesc] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState({});

  /* Validation rules carried over unchanged from src/admin_add_type.js */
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

    if (price === '') x.price = 'Please Enter Price';
    else if (!m.test(price)) x.price = 'Price Should Contain Only Numbers';
    else x.price = '';

    setError(x);

    if (Object.values(x).some((message) => message !== '')) return;
    add_type();
  };

  const add_type = async () => {
    const result = await fetch('http://localhost:5000/add_type', {
      method: 'post',
      body: JSON.stringify({ type, desc, price }),
      headers: { 'Content-Type': 'application/json' },
    });

    const res = await result.json();

    if (res.service_type) {
      showToast('Service type saved', 'ok');
      navigate('/admin_view_type');
    } else {
      showToast('Check your data and try again', 'danger');
    }
  };

  return (
    <main>
      <Section tone="dark">
        <div className="tf-page-head">
          <Eyebrow>Admin</Eyebrow>
          <h1 className="tf-page-head__title">Add service type</h1>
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
            <Button type="submit">Save</Button>
            <Button variant="ghost-light" to="/admin_view_type">Cancel</Button>
          </div>
        </form>
      </Section>
    </main>
  );
}

export default AdminAddType;
