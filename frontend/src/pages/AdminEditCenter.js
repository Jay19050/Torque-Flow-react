import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Section from '../components/Section';
import Eyebrow from '../components/Eyebrow';
import Field from '../components/Field';
import Button from '../components/Button';
import { useToast } from '../components/Toast';

function AdminEditCenter() {
  const navigate = useNavigate();
  const params = useParams();
  const { showToast } = useToast();

  const [name, setName] = useState('');
  const [add, setAdd] = useState('');
  const [city, setCity] = useState('');
  const [mno, setMno] = useState('');
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState({});

  const fetchsinglecenter = useCallback(async () => {
    const result = await fetch(`http://localhost:5000/fetch_single_servicecenter/${params.cid}`);
    const res = await result.json();
    setName(res.center_name ?? '');
    setAdd(res.address ?? '');
    setCity(res.city ?? '');
    setMno(res.mobile_no ?? '');
    setEmail(res.email_id ?? '');
    setPwd(res.pwd ?? '');
  }, [params.cid]);

  useEffect(() => { fetchsinglecenter(); }, [fetchsinglecenter]);

  /* Validation rules carried over unchanged */
  const handlevalidation = (e) => {
    e.preventDefault();

    const x = {};
    const v = /^[A-Za-z ]{2,50}$/;
    const m = /^[0-9]{10}$/;
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    if (name === '') x.name = "Please Enter Service Center's Name";
    else if (!v.test(name)) x.name = "Please Enter Only Alphabets In Service Center's Name";
    else x.name = '';

    if (add === '') x.add = "Please Enter Service Center's Address";
    else x.add = '';

    if (city === '') x.city = "Please Enter Service Center's city";
    else if (!v.test(city)) x.city = "Please Enter Only Alphabets In Service Center's City";
    else x.city = '';

    if (String(mno) === '') x.mno = "Please Enter Service Center's Mobile Number";
    else if (!m.test(String(mno))) x.mno = 'Mobile Number Must Be 10 Digits And Should Contain Only Numbers';
    else x.mno = '';

    if (email === '') x.email = "Please Enter Service Center's Email";
    else if (!emailRegex.test(email)) x.email = 'Please Enter A Valid Email';
    else x.email = '';

    if (pwd === '') x.pwd = 'Please Enter Password';
    else if (pwd.length < 6 || pwd.length > 10) x.pwd = 'Password Cannot Be Longer Than 10 And Shorter Than 6';
    else x.pwd = '';

    setError(x);

    if (Object.values(x).some((message) => message !== '')) return;
    update_service_center();
  };

  /* The backend takes the id in the body as `cid`, not in the URL. */
  const update_service_center = async () => {
    const result = await fetch('http://localhost:5000/update_service_center', {
      method: 'post',
      body: JSON.stringify({ cid: params.cid, name, add, city, mno, email, pwd }),
      headers: { 'Content-Type': 'application/json' },
    });

    const res = await result.json();

    if (res.modifiedCount > 0 || res.acknowledged) {
      showToast('Service centre updated', 'ok');
      navigate('/admin_view_center');
    } else {
      showToast('Nothing was changed', 'danger');
    }
  };

  return (
    <main>
      <Section tone="dark">
        <div className="tf-page-head">
          <Eyebrow>Admin / record {params.cid}</Eyebrow>
          <h1 className="tf-page-head__title">Edit service centre</h1>
        </div>
      </Section>

      <Section tone="paper-2">
        <form className="tf-form-panel" onSubmit={handlevalidation} noValidate>
          <Field id="name" label="Centre name" value={name}
                 onChange={(e) => setName(e.target.value)} error={error.name} />
          <Field id="add" label="Address" as="textarea" value={add}
                 onChange={(e) => setAdd(e.target.value)} error={error.add} />
          <Field id="city" label="City" value={city}
                 onChange={(e) => setCity(e.target.value)} error={error.city} />
          <Field id="mno" label="Mobile no" inputMode="numeric" value={mno}
                 onChange={(e) => setMno(e.target.value)} error={error.mno} />
          <Field id="email" label="Email id" type="email" value={email}
                 onChange={(e) => setEmail(e.target.value)} error={error.email} />
          <Field id="pwd" label="Password" type="password" value={pwd}
                 onChange={(e) => setPwd(e.target.value)} error={error.pwd} />

          <div className="tf-form-panel__actions">
            <Button type="submit">Update</Button>
            <Button variant="ghost-light" to="/admin_view_center">Cancel</Button>
          </div>
        </form>
      </Section>
    </main>
  );
}

export default AdminEditCenter;
