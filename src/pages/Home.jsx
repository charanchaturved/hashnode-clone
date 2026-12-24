import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchPosts = async (query = '') => {
    setLoading(true);
    try {
      const params = query.trim() ? { search: query.trim() } : {};
      const { data } = await api.get('/posts', { params });
      setPosts(Array.isArray(data) ? data : data.posts || []);
    } catch (err) {
      console.error('Failed to load posts:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPosts(search);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Search developer articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ flex: 1, padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <button type="submit" style={{ padding: '0.6rem 1.2rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
          Search
        </button>
        {search && (
          <button
            type="button"
            onClick={() => { setSearch(''); fetchPosts(''); }}
            style={{ padding: '0.6rem 1rem', border: '1px solid #cbd5e1', borderRadius: '6px', background: '#fff', cursor: 'pointer' }}
          >
            Clear
          </button>
        )}
      </form>

      {loading ? (
        <p>Loading articles...</p>
      ) : posts.length === 0 ? (
        <p>No articles found. Be the first to write one!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          {posts.map((post) => (
            <article key={post._id} style={{ padding: '1.5rem', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#fff' }}>
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  style={{ width: '100%', maxHeight: '240px', objectFit: 'cover', borderRadius: '6px', marginBottom: '0.8rem' }}
                />
              )}
              <small style={{ color: '#64748b' }}>
                {post.author?._id ? (
                  <Link to={`/profile/${post.author._id}`} style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '500' }}>
                    {post.author.name}
                  </Link>
                ) : (
                  'Developer'
                )}{' '}
                · {new Date(post.createdAt).toLocaleDateString()}
              </small>
              <h2 style={{ margin: '0.4rem 0' }}>
                <Link to={`/post/${post.slug}`} style={{ textDecoration: 'none', color: '#0f172a' }}>
                  {post.title}
                </Link>
              </h2>
              <p style={{ color: '#475569', marginBottom: '0.8rem' }}>
                {post.excerpt || `${post.content?.slice(0, 160)}...`}
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {post.tags?.map((tag, idx) => {
                  const tagName = typeof tag === 'string' ? tag : tag.name;
                  const tagSlug = typeof tag === 'string' ? tag : tag.slug || tag.name;
                  return (
                    <Link
                      key={idx}
                      to={`/tag/${tagSlug}`}
                      style={{ padding: '0.25rem 0.6rem', background: '#eff6ff', color: '#2563eb', textDecoration: 'none', borderRadius: '999px', fontSize: '0.85rem' }}
                    >
                      #{tagName}
                    </Link>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}