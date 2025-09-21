'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminProjects() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '', techStack: '', githubLink: '', demoLink: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user?.role === 'admin') {
      fetch('/api/projects')
        .then((res) => res.json())
        .then(setProjects)
        .catch(() => setError('Failed to fetch projects'));
    }
  }, [session]);

  if (status === 'loading' || session?.user?.role !== 'admin') return <div>Loading...</div>;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const techStackArray = formData.techStack.split(',').map((tech) => tech.trim());
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, techStack: techStackArray }),
    });
    if (res.ok) {
      const newProject = await res.json();
      setProjects([...projects, newProject]);
      setFormData({ title: '', description: '', techStack: '', githubLink: '', demoLink: '' });
    } else {
      setError('Failed to add project');
    }
  };

  const handleEdit = (project) => {
    setEditingId(project._id);
    setFormData({
      title: project.title,
      description: project.description,
      techStack: project.techStack.join(', '),
      githubLink: project.githubLink,
      demoLink: project.demoLink,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    const techStackArray = formData.techStack.split(',').map((tech) => tech.trim());
    const res = await fetch(`/api/projects/${editingId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, techStack: techStackArray }),
    });
    if (res.ok) {
      const updatedProject = await res.json();
      setProjects(projects.map((p) => (p._id === editingId ? updatedProject : p)));
      setEditingId(null);
    } else {
      setError('Failed to update project');
    }
  };

  const handleDelete = async (id) => {
    const res = await fetch(`/api/projects/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setProjects(projects.filter((p) => p._id !== id));
    } else {
      setError('Failed to delete project');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Manage Projects</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <form onSubmit={editingId ? handleUpdate : handleSubmit} className="flex flex-col gap-4 max-w-md mb-6">
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Title"
          className="border p-2 rounded"
          required
        />
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          placeholder="Description"
          className="border p-2 rounded"
          required
        />
        <input
          type="text"
          value={formData.techStack}
          onChange={(e) => setFormData({ ...formData, techStack: e.target.value })}
          placeholder="Tech Stack (comma-separated)"
          className="border p-2 rounded"
        />
        <input
          type="text"
          value={formData.githubLink}
          onChange={(e) => setFormData({ ...formData, githubLink: e.target.value })}
          placeholder="GitHub Link"
          className="border p-2 rounded"
        />
        <input
          type="text"
          value={formData.demoLink}
          onChange={(e) => setFormData({ ...formData, demoLink: e.target.value })}
          placeholder="Demo Link"
          className="border p-2 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">{editingId ? 'Update' : 'Add'} Project</button>
        {editingId && <button type="button" onClick={() => setEditingId(null)} className="bg-gray-500 text-white p-2 rounded">Cancel</button>}
      </form>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((project) => (
          <div key={project._id} className="border p-4 rounded-lg shadow">
            <h2 className="text-xl font-semibold">{project.title}</h2>
            <p>{project.description.slice(0, 100)}...</p>
            <button onClick={() => handleEdit(project)} className="text-blue-500 mr-2">Edit</button>
            <button onClick={() => handleDelete(project._id)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}