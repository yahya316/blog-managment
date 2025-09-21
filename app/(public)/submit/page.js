'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';

export default function Submit() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [type, setType] = useState('guest_blog');
  const [formData, setFormData] = useState({ title: '', content: '', description: '', url: '', category: '', links: [] });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (status === 'loading') return <div>Loading...</div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Client-side validation
    if (!formData.title) {
      setError('Title is required');
      return;
    }
    if ((type === 'guest_blog' || type === 'suggestion') && !formData.content) {
      setError('Content is required');
      return;
    }
    if (type === 'community_project' && !formData.description) {
      setError('Description is required');
      return;
    }
    if (type === 'resource' && (!formData.description || !formData.url || !formData.category)) {
      setError('Description, URL, and category are required');
      return;
    }

    const submissionData = { type, title: formData.title };
    if (type === 'guest_blog' || type === 'suggestion') {
      submissionData.content = formData.content;
    } else if (type === 'community_project') {
      submissionData.description = formData.description;
      submissionData.links = formData.links.filter(link => link);
    } else if (type === 'resource') {
      submissionData.description = formData.description;
      submissionData.url = formData.url;
      submissionData.category = formData.category;
    }

    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
      });
      const result = await res.json();
      if (res.ok) {
        setSuccess('Submission successful');
        setFormData({ title: '', content: '', description: '', url: '', category: '', links: [] });
      } else {
        console.error('Submission error:', result);
        setError(result.error || 'Failed to submit');
      }
    } catch (err) {
      console.error('Submission fetch error:', err);
      setError('Server error');
    }
  };

  const addLink = () => setFormData({ ...formData, links: [...formData.links, ''] });

  const handleLinkChange = (index, value) => {
    const newLinks = [...formData.links];
    newLinks[index] = value;
    setFormData({ ...formData, links: newLinks });
  };

  const renderFields = () => {
    switch (type) {
      case 'guest_blog':
      case 'suggestion':
        return (
          <>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Title"
              className="border p-2 rounded w-full"
              required
            />
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder={type === 'guest_blog' ? 'Blog Content' : 'Suggestion Content'}
              className="border p-2 rounded w-full"
              required
            />
          </>
        );
      case 'community_project':
        return (
          <>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Title"
              className="border p-2 rounded w-full"
              required
            />
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Description"
              className="border p-2 rounded w-full"
              required
            />
            <div>
              <label>Links (optional):</label>
              {formData.links.map((link, index) => (
                <input
                  key={index}
                  type="url"
                  value={link}
                  onChange={(e) => handleLinkChange(index, e.target.value)}
                  placeholder="URL"
                  className="border p-2 rounded w-full mb-2"
                />
              ))}
              <button type="button" onClick={addLink} className="bg-blue-500 text-white p-2 rounded">Add Link</button>
            </div>
          </>
        );
      case 'resource':
        return (
          <>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Title"
              className="border p-2 rounded w-full"
              required
            />
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Description"
              className="border p-2 rounded w-full"
              required
            />
            <input
              type="url"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="URL"
              className="border p-2 rounded w-full"
              required
            />
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              placeholder="Category (e.g., Tutorial, Tool)"
              className="border p-2 rounded w-full"
              required
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Submit Your Content</h1>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
      {success && <p className="text-green-500 mb-4 text-center">{success}</p>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md mx-auto bg-white shadow-md rounded-lg p-6">
        <select
          value={type}
          onChange={(e) => {
            setType(e.target.value);
            setFormData({ title: '', content: '', description: '', url: '', category: '', links: [] });
          }}
          className="border p-2 rounded w-full"
        >
          <option value="guest_blog">Guest Blog</option>
          <option value="community_project">Community Project</option>
          <option value="resource">Resource</option>
          <option value="suggestion">Suggestion</option>
        </select>
        {renderFields()}
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Submit</button>
      </form>
    </div>
  );
}