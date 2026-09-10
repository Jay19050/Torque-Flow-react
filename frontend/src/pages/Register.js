import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/forms.css';

const nameRegex = /^[A-Za-z ]{2,50}$/;
const mobileRegex = /^[0-9]{10}$/;
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function Register() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setNotice(null);

    const x = {};
    if (name === '') x.name = 'Please enter your name.';
    else if (!nameRegex.test(name)) x.name = 'Please use letters only for your name.';
    if (address === '') x.address = 'Please enter your address.';
    if (city === '') x.city = 'Please enter your city.';
    else if (!nameRegex.test(city)) x.city = 'Please use letters only for your city.';
    if (mobile === '') x.mobile = 'Please enter your mobile number.';
    else if (!mobileRegex.test(mobile)) x.mobile = 'Mobile number must be 10 digits.';
    if (email === '') x.email = 'Please enter your email.';
    else if (!emailRegex.test(email)) x.email = 'Please enter a valid email.';
    if (pwd === '') x.pwd = 'Please enter your password.';
    else if (pwd.length < 6 || pwd.length > 10) x.pwd = 'Password must be 6 to 10 characters.';
    setErrors(x);

    const firstBad = ['name', 'address', 'city', 'mobile', 'email', 'pwd'].find((id) => x[id]);
    if (firstBad) {
      document.getElementById(firstBad)?.focus?.();
      return;
    }

    setBusy(true);
    try {
      const res = await (
        await fetch('http://localhost:5000/user_regis', {
          method: 'post',
          body: JSON.stringify({ name, add: address, city, mno: mobile, email, pwd }),
          headers: { 'Content-Type': 'application/json' },
        })
      ).json();

      if (res.user_name) {
        navigate('/login');
      } else {
        setNotice({ tone: 'error', text: res.message || 'Registration failed.' });
      }
    } catch {
      setNotice({ tone: 'error', text: 'Could not reach the server. Is the API running?' });
    } finally {
      setBusy(false);
    }
  };

  const field = (id, label, props, error) => (
    <div className="tf-field" key={id}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={id}
        value={props.value}
        onChange={props.onChange}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props.input}
      />
      {error ? <p className="tf-field__error" id={`${id}-error`}>{error}</p> : null}
    </div>
  );

  return (
    <main className="tf-auth">
      <div>
        <h1 className="tf-auth__title">Create an account</h1>
        <p className="tf-auth__lede">Join Torque Flow to book certified service centres.</p>
      </div>

      <form className="tf-form" onSubmit={submit} noValidate>
        {field('name', 'Full name', {
          value: name,
          onChange: (e) => setName(e.target.value),
          input: { type: 'text', autoComplete: 'name' },
        }, errors.name)}
        {field('address', 'Address', {
          value: address,
          onChange: (e) => setAddress(e.target.value),
          input: { type: 'text', autoComplete: 'street-address' },
        }, errors.address)}
        {field('city', 'City', {
          value: city,
          onChange: (e) => setCity(e.target.value),
          input: { type: 'text', autoComplete: 'address-level2' },
        }, errors.city)}
        {field('mobile', 'Mobile number', {
          value: mobile,
          onChange: (e) => setMobile(e.target.value),
          input: { type: 'tel', inputMode: 'numeric', autoComplete: 'tel' },
        }, errors.mobile)}
        {field('email', 'Email', {
          value: email,
          onChange: (e) => setEmail(e.target.value),
          input: { type: 'email', autoComplete: 'email', spellCheck: false },
        }, errors.email)}
        {field('pwd', 'Password', {
          value: pwd,
          onChange: (e) => setPwd(e.target.value),
          input: { type: 'password', autoComplete: 'new-password' },
        }, errors.pwd)}

        {notice ? (
          <p role={notice.tone === 'error' ? 'alert' : 'status'} className={`tf-notice tf-notice--${notice.tone}`}>
            {notice.text}
          </p>
        ) : null}

        <button className="tf-btn-dark" type="submit" disabled={busy}>
          {busy ? 'Registering…' : 'Register'}
        </button>

        <p className="tf-auth__swap">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </main>
  );
}

export default Register;
