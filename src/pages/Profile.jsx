import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

export default function Profile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/users/${id}`)
      .then(({ data }) => {
        setProfile(data.user || data);
        setPosts(data.posts || []);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Loading profile...</p>;
  if (!profile) return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Author not found.</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <div style={{ padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#fff', marginBottom: '2rem', textAlign: 'center' }}>
        {profile.avatarUrl && <img src={profile.avatarUrl} alt={profile.name} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', marginBottom: '0.8rem' }} />}
        <h2 style={{ margin: 0 }}>{profile.name}</h2>
        <p style={{ color: '#475569', marginTop: '0.5rem' }}>{profile.bio || 'Developer & technical writer.'}</p>
      </div>

      <h3>Published Articles ({posts.length})</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
        {posts.map((post) => (
          <article key={post._id} style={{ padding: '1.2rem', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#fff' }}>
            <Link to={`/post/${post.slug}`} style={{ fontSize: '1.2rem', fontWeight: 'bold', textDecoration: 'none', color: '#0f172a' }}>{post.title}</Link>
            <p style={{ color: '#64748b', margin: '0.4rem 0 0' }}>{new Date(post.createdAt).toLocaleDateString()}</p>
          </article>
        ))}
      </div>
    </div>
  );
}