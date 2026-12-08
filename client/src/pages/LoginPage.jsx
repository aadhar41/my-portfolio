import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authApi, setToken } from '../lib/api.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/admin';

  const [username, setUsername] = useState('aadhar41');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const data = await authApi.login({ username, password });
      setToken(data.token);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className='section'>
      <div className='container' style={{ maxWidth: '28rem' }}>
        <div className='card'>
          <h1 style={{ fontSize: '1.6rem', marginBottom: '0.35rem' }}>Admin Sign In</h1>
          <p className='muted' style={{ marginTop: 0, marginBottom: '1.25rem' }}>
            Manage portfolio profile, skills, experience, and projects.
          </p>

          {error && (
            <div
              role='alert'
              style={{
                background: '#fee2e2',
                color: '#991b1b',
                padding: '0.65rem 0.85rem',
                borderRadius: '0.5rem',
                marginBottom: '1rem',
                fontSize: '0.9rem',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className='stack' style={{ gap: '0.9rem' }}>
            <label style={{ display: 'grid', gap: '0.35rem', fontWeight: 500 }}>
              Username
              <input
                type='text'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete='username'
                style={inputStyle}
              />
            </label>

            <label style={{ display: 'grid', gap: '0.35rem', fontWeight: 500 }}>
              Password
              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete='current-password'
                style={inputStyle}
              />
            </label>

            <div className='actions' style={{ marginTop: '0.4rem' }}>
              <button type='submit' className='btn' disabled={submitting}>
                {submitting ? 'Signing in...' : 'Sign in'}
              </button>
              <Link to='/' className='btn secondary'>
                Back to portfolio
              </Link>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.6rem 0.75rem',
  borderRadius: '0.5rem',
  border: '1px solid #d1d5db',
  font: 'inherit',
  background: '#fff',
};
