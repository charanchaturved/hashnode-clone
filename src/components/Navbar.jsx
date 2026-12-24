import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const userId = user?._id || user?.id;

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', borderBottom: '1px solid #e2e8f0', background: '#fff' }}>
      <Link to="/" style={{ fontSize: '1.4rem', fontWeight: 'bold', textDecoration: 'none', color: '#2563eb' }}>
        HashnodeClone
      </Link>
      <div style={{ display: 'flex', gap: '1.2rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {user ? (
          <>
            <Link to="/editor/new" style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', borderRadius: '6px', textDecoration: 'none', fontWeight: '500' }}>
              Write
            </Link>
            <Link to="/dashboard" style={{ textDecoration: 'none', color: '#334155' }}>
              Dashboard
            </Link>
            {userId && (
              <Link to={`/profile/${userId}`} style={{ textDecoration: 'none', color: '#334155' }}>
                Profile
              </Link>
            )}
            <Link to="/settings" style={{ textDecoration: 'none', color: '#334155' }}>
              Settings
            </Link>
            <button onClick={handleLogout} style={{ padding: '0.4rem 0.8rem', border: '1px solid #cbd5e1', borderRadius: '6px', background: 'transparent', cursor: 'pointer' }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ textDecoration: 'none', color: '#334155' }}>Log In</Link>
            <Link to="/register" style={{ padding: '0.5rem 1rem', background: '#2563eb', color: '#fff', borderRadius: '6px', textDecoration: 'none' }}>
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}