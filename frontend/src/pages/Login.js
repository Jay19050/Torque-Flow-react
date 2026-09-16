import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/forms.css';

const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setNotice(null);

    const x = {};
    if (email === '') x.email = 'Please enter your email.';
    else if (!emailRegex.test(email)) x.email = 'Please enter a valid email.';
    if (pwd === '') x.pwd = 'Please enter your password.';
    else if (pwd.length < 6 || pwd.length > 10) x.pwd = 'Password must be 6 to 10 characters.';
    setErrors(x);

    const firstBad = ['email', 'pwd'].find((id) => x[id]);
    if (firstBad) {
      document.getElementById(firstBad)?.focus?.();
      return;
    }

    setBusy(true);
    try {
      const res = await (
        await fetch('http://localhost:5000/user_login', {
          method: 'post',
          body: JSON.stringify({ email, pwd }),
          headers: { 'Content-Type': 'application/json' },
        })
      ).json();

      if (res.user_name) {
        localStorage.setItem('userid', res.user_id);
        navigate('/cust_view_service_type');
      } else if (res.admin_id) {
        localStorage.setItem('adminemail', email);
        navigate('/admin_view_type');
      } else if (res.center_name) {
        localStorage.setItem('centerid', res.center_id);
        navigate('/center_view_new_booking');
      } else {
        setNotice({ tone: 'error', text: res.message || 'Sign in failed.' });
      }
    } catch {
      setNotice({ tone: 'error', text: 'Could not reach the server. Is the API running?' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="tf-auth">
      <div>
        <h1 className="tf-auth__title">Log in</h1>
        <p className="tf-auth__lede">Welcome back — sign in to manage your services.</p>
      </div>

      <form className="tf-form" onSubmit={submit} noValidate>
        <div className="tf-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email ? <p className="tf-field__error" id="email-error">{errors.email}</p> : null}
        </div>

        <div className="tf-field">
          <label htmlFor="pwd">Password</label>
          <input
            id="pwd"
            name="password"
            type="password"
            autoComplete="current-password"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            aria-invalid={errors.pwd ? 'true' : 'false'}
            aria-describedby={errors.pwd ? 'pwd-error' : undefined}
          />
          {errors.pwd ? <p className="tf-field__error" id="pwd-error">{errors.pwd}</p> : null}
        </div>

        {notice ? (
          <p role={notice.tone === 'error' ? 'alert' : 'status'} className={`tf-notice tf-notice--${notice.tone}`}>
            {notice.text}
          </p>
        ) : null}

        <button className="tf-btn-dark" type="submit" disabled={busy}>
          {busy ? 'Logging in…' : 'Log in'}
        </button>

        <p className="tf-auth__swap">
          New here? <Link to="/registration">Create an account</Link>
        </p>
      </form>
    </main>
  );
}

export default Login;
