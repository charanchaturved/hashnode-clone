import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import MarkdownRenderer from '../components/MarkdownRenderer';

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/posts/${slug}`)
      .then(({ data }) => setPost(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Loading...</p>;
  if (!post) return <p style={{ textAlign: 'center', marginTop: '3rem' }}>Article not found.</p>;

  return (
    <article style={{ maxWidth: '760px', margin: '2rem auto', padding: '2rem', border: '1px solid #e2e8f0', borderRadius: '8px', background: '#fff' }}>
      {post.coverImage && (
        <img
          src={post.coverImage}
          alt={post.title}
          style={{ width: '100%', maxHeight: '320px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1.2rem' }}
        />
      )}
      <h1 style={{ marginTop: 0 }}>{post.title}</h1>
      <p style={{ color: '#64748b', marginBottom: '1rem' }}>
        By{' '}
        {post.author?._id ? (
          <Link to={`/profile/${post.author._id}`} style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>
            {post.author.name}
          </Link>
        ) : (
          <strong>Developer</strong>
        )}{' '}
        · {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {post.tags?.map((tag, i) => {
          const tagName = typeof tag === 'string' ? tag : tag.name;
          const tagSlug = typeof tag === 'string' ? tag : tag.slug || tag.name;
          return (
            <Link key={i} to={`/tag/${tagSlug}`} style={{ padding: '0.2rem 0.6rem', background: '#eff6ff', color: '#2563eb', textDecoration: 'none', borderRadius: '999px', fontSize: '0.85rem' }}>
              #{tagName}
            </Link>
          );
        })}
      </div>
      <MarkdownRenderer content={post.content} />
    </article>
  );
}