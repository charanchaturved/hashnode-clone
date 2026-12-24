import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

export default function TagPage() {
  const { slug } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api.get(`/tags/${slug}/posts`)
      .then(({ data }) => setPosts(Array.isArray(data) ? data : data.posts || []))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [slug]);

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <h2>Articles tagged with <span style={{ color: '#2563eb' }}>#{slug}</span></h2>
      {loading ? <p>Loading...</p> : posts.length === 0 ? <p>No published posts under this tag yet.</p> : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '1rem' }}>
          {posts.map((post) => (
            <article key={post._id} style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#fff' }}>
              <small style={{ color: '#64748b' }}>{post.author?.name} · {new Date(post.createdAt).toLocaleDateString()}</small>
              <h3 style={{ margin: '0.4rem 0' }}><Link to={`/post/${post.slug}`} style={{ textDecoration: 'none', color: '#0f172a' }}>{post.title}</Link></h3>
              <p style={{ color: '#475569' }}>{post.excerpt || `${post.content?.slice(0, 150)}...`}</p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}