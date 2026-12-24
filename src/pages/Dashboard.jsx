import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Dashboard() {
  const [posts, setPosts] = useState([]);

  const fetchMyPosts = async () => {
    try {
      const { data } = await api.get('/posts/mine');
      setPosts(Array.isArray(data) ? data : data.posts || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMyPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post?')) return;
    await api.delete(`/posts/${id}`);
    fetchMyPosts();
  };

  const togglePublish = async (post) => {
    const newStatus = post.status === 'published' ? 'draft' : 'published';
    await api.put(`/posts/${post._id}`, { status: newStatus });
    fetchMyPosts();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
      <h2>My Posts &amp; Drafts</h2>
      {posts.length === 0 ? (
        <p>You haven&apos;t written any posts yet. <Link to="/write">Start writing!</Link></p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
          {posts.map((post) => (
            <div key={post._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#fff' }}>
              <div>
                <h3 style={{ margin: 0 }}>{post.title}</h3>
                <small style={{ color: post.status === 'published' ? '#16a34a' : '#d97706', fontWeight: 'bold' }}>
                  {post.status?.toUpperCase()}
                </small>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Link to={`/editor/${post._id}`} style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid #2563eb', color: '#2563eb', textDecoration: 'none' }}>
                  Edit
                </Link>
                <button onClick={() => togglePublish(post)} style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1', background: '#fff', cursor: 'pointer' }}>
                  {post.status === 'published' ? 'Unpublish' : 'Publish'}
                </button>
                <button onClick={() => handleDelete(post._id)} style={{ padding: '0.4rem 0.8rem', borderRadius: '6px', border: 'none', background: '#ef4444', color: '#fff', cursor: 'pointer' }}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}