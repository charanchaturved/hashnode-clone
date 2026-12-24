import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import MarkdownRenderer from '../components/MarkdownRenderer';

export default function Editor() {
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [title, setTitle] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('# Hello World\n\nWrite your article in **Markdown**...\n\n```js\nconsole.log("Syntax highlighting works!");\n```');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isEditing) return;
    api.get('/posts/mine')
      .then(({ data }) => {
        const list = Array.isArray(data) ? data : data.posts || [];
        const found = list.find((p) => p._id === id);
        if (found) {
          setTitle(found.title);
          setCoverImage(found.coverImage || '');
          setTags((found.tags || []).map((t) => (typeof t === 'string' ? t : t.name)).join(', '));
          setContent(found.content);
        }
      })
      .catch(() => setError('Could not load post for editing.'));
  }, [id, isEditing]);

  const handleSave = async (status) => {
    setError('');
    if (!title.trim() || !content.trim()) {
      setError('Title and content are required.');
      return;
    }
    try {
      const payload = {
        title,
        coverImage,
        content,
        tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
        status,
      };

      if (isEditing) {
        await api.put(`/posts/${id}`, payload);
      } else {
        await api.post('/posts', payload);
      }
      navigate(status === 'published' ? '/' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save post');
    }
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '2rem auto', padding: '0 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2>{isEditing ? 'Edit Article' : 'Write Article'}</h2>
        <div style={{ display: 'flex', gap: '0.8rem' }}>
          <button onClick={() => handleSave('draft')} style={{ padding: '0.6rem 1.2rem', border: '1px solid #cbd5e1', borderRadius: '6px', background: '#fff', cursor: 'pointer' }}>
            Save Draft
          </button>
          <button onClick={() => handleSave('published')} style={{ padding: '0.6rem 1.2rem', background: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
            Publish
          </button>
        </div>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <input
        type="text"
        placeholder="Article Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: '100%', padding: '0.8rem', fontSize: '1.2rem', marginBottom: '0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
      />
      <input
        type="text"
        placeholder="Cover Image URL (optional, e.g. https://...)"
        value={coverImage}
        onChange={(e) => setCoverImage(e.target.value)}
        style={{ width: '100%', padding: '0.6rem', marginBottom: '0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
      />
      <input
        type="text"
        placeholder="Tags (comma separated, e.g. react, nodejs, mongodb)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        style={{ width: '100%', padding: '0.6rem', marginBottom: '1rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
      />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', minHeight: '450px' }}>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write Markdown here..."
          style={{ width: '100%', padding: '1rem', fontFamily: 'monospace', fontSize: '0.95rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <div style={{ padding: '1rem', border: '1px solid #e2e8f0', borderRadius: '6px', background: '#fff', overflowY: 'auto' }}>
          <small style={{ color: '#94a3b8', display: 'block', marginBottom: '0.5rem' }}>LIVE PREVIEW</small>
          {coverImage && <img src={coverImage} alt="Cover preview" style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '6px', marginBottom: '1rem' }} />}
          <MarkdownRenderer content={content} />
        </div>
      </div>
    </div>
  );
}