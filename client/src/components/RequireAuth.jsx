import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { authApi, getToken, setToken } from '../lib/api.js';

export default function RequireAuth({ children }) {
  const location = useLocation();
  const [status, setStatus] = useState(() => (getToken() ? 'checking' : 'unauthenticated'));

  useEffect(() => {
    let active = true;
    if (getToken()) {
      authApi
        .me()
        .then(() => {
          if (active) setStatus('authenticated');
        })
        .catch(() => {
          setToken('');
          if (active) setStatus('unauthenticated');
        });
    }

    return () => {
      active = false;
    };
  }, []);

  if (status === 'checking') {
    return (
      <div className='container' style={{ padding: '4rem 1.25rem' }}>
        <p className='muted'>Verifying admin session...</p>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    return <Navigate to='/login' replace state={{ from: location.pathname }} />;
  }

  return children;
}
