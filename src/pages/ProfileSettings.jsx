import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api/axios';

export default function ProfileSettings() {
  const { user } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const { data } = await api.put('/users/me', { name, bio, avatarUrl });
      localStorage.setItem('user', JSON.stringify(data.user || data));
      setMessage('Profile updated! Refresh to see updated navbar info.');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed.');
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '3rem auto', padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#fff' }}>
      <h2>Edit Profile</h2>
      {message && <p style={{ color: '#2563eb' }}>{message}</p>}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        <input type="text" placeholder="Display Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: '0.6rem' }} />
        <input type="text" placeholder="Avatar URL (https://...)" value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} style={{ padding: '0.6rem' }} />
        <textarea placeholder="Short bio (max 200 chars)" maxLength={200} rows={3} value={bio} onChange={(e) => setBio(e.target.value)} style={{ padding: '0.6rem' }} />
        <button type="submit" style={{ padding: '0.7rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Save Changes
        </button>
      </form>
    </div>
  );
}