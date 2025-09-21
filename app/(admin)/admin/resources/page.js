'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaEdit, FaTrash, FaSpinner, FaFileSignature, FaExternalLinkAlt, FaGithub, FaLightbulb, FaPlus, FaTimes, FaArrowLeft } from 'react-icons/fa';

const STATUS_COLORS = {
  pending: 'bg-yellow-500',
  approved: 'bg-green-500',
  rejected: 'bg-red-500',
};

export default function AdminResources() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [submissions, setSubmissions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ type: 'resource', title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('table');
  const [isFormExpanded, setIsFormExpanded] = useState(false);

  useEffect(() => {
    if (session?.user?.role === 'admin') {
      setIsLoading(true);
      fetch('/api/submissions?type=resource,community_project,suggestion,guest_blog')
        .then((res) => {
          if (!res.ok) throw new Error('Fetch failed');
          return res.json();
        })
        .then(setSubmissions)
        .catch((err) => {
          console.error('Fetch submissions error:', err);
          setError('Failed to fetch submissions');
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [session]);

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen text-[var(--text)]">
        <FaSpinner className="animate-spin text-4xl mr-2" /> Loading...
      </div>
    );
  }
  if (session?.user?.role !== 'admin') {
    return redirect('/auth/login');
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const submissionData = { type: formData.type, title: formData.title };
    if (formData.type === 'resource') {
      submissionData.description = formData.description;
      submissionData.url = formData.url;
      submissionData.category = formData.category;
    } else if (formData.type === 'community_project') {
      submissionData.description = formData.description;
      submissionData.links = formData.links.filter(link => link);
    } else if (formData.type === 'suggestion' || formData.type === 'guest_blog') {
      submissionData.content = formData.content;
      if (formData.type === 'guest_blog') {
        submissionData.thumbnail = formData.thumbnail;
      }
    }

    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
      });
      if (res.ok) {
        const newSubmission = await res.json();
        setSubmissions([...submissions, newSubmission]);
        setFormData({ type: 'resource', title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' });
        setIsFormExpanded(false);
      } else {
        const errorData = await res.json();
        console.error('Add submission error:', errorData);
        setError(errorData.error || 'Failed to add submission');
      }
    } catch (err) {
      console.error('Add submission fetch error:', err);
      setError('Server error');
    }
  };

  const handleEdit = (submission) => {
    setEditingId(submission._id);
    setFormData({
      type: submission.type,
      title: submission.title,
      description: submission.description || '',
      url: submission.url || '',
      category: submission.category || '',
      content: submission.content || '',
      links: submission.links || [],
      thumbnail: submission.thumbnail || ''
    });
    setIsFormExpanded(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    const submissionData = { type: formData.type, title: formData.title };
    if (formData.type === 'resource') {
      submissionData.description = formData.description;
      submissionData.url = formData.url;
      submissionData.category = formData.category;
    } else if (formData.type === 'community_project') {
      submissionData.description = formData.description;
      submissionData.links = formData.links.filter(link => link);
    } else if (formData.type === 'suggestion' || formData.type === 'guest_blog') {
      submissionData.content = formData.content;
      if (formData.type === 'guest_blog') {
        submissionData.thumbnail = formData.thumbnail;
      }
    }

    try {
      const res = await fetch(`/api/submissions/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
      });
      if (res.ok) {
        const updatedSubmission = await res.json();
        setSubmissions(submissions.map((s) => (s._id === editingId ? updatedSubmission : s)));
        setEditingId(null);
        setFormData({ type: 'resource', title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' });
        setIsFormExpanded(false);
      } else {
        const errorData = await res.json();
        console.error('Update submission error:', errorData);
        setError(errorData.error || 'Failed to update submission');
      }
    } catch (err) {
      console.error('Update submission fetch error:', err);
      setError('Server error');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    if (!window.confirm("Are you sure you want to delete this submission?")) return;
    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        setSubmissions(submissions.filter((s) => s._id !== id));
      } else {
        const errorData = await res.json();
        console.error('Delete submission error:', errorData);
        setError(errorData.error || 'Failed to delete submission');
      }
    } catch (err) {
      console.error('Delete submission fetch error:', err);
      setError('Server error');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setError('');
    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        const updatedSubmission = await res.json();
        setSubmissions(submissions.map((s) => (s._id === id ? updatedSubmission : s)));
      } else {
        const errorData = await res.json();
        console.error('Status change error:', errorData);
        setError(errorData.error || 'Failed to update status');
      }
    } catch (err) {
      console.error('Status change fetch error:', err);
      setError('Server error');
    }
  };

  const addLink = () => setFormData({ ...formData, links: [...formData.links, ''] });
  const removeLink = (index) => {
    const newLinks = [...formData.links];
    newLinks.splice(index, 1);
    setFormData({ ...formData, links: newLinks });
  };
  const handleLinkChange = (index, value) => {
    const newLinks = [...formData.links];
    newLinks[index] = value;
    setFormData({ ...formData, links: newLinks });
  };
  
  const renderFormFields = () => {
    switch (formData.type) {
      case 'resource':
        return (
          <>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col">
                <label htmlFor="resource-desc" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Description</label>
                <textarea 
                  id="resource-desc" 
                  value={formData.description} 
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
                  placeholder="Enter a detailed description" 
                  className="input-field min-h-[100px] bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  required 
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="resource-url" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">URL</label>
                <input 
                  id="resource-url" 
                  type="url" 
                  value={formData.url} 
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })} 
                  placeholder="https://example.com" 
                  className="input-field bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent" 
                  required 
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="resource-category" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Category</label>
                <input 
                  id="resource-category" 
                  type="text" 
                  value={formData.category} 
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })} 
                  placeholder="e.g., Tutorial, Documentation, Tool" 
                  className="input-field bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent" 
                  required 
                />
              </div>
            </div>
          </>
        );
      case 'community_project':
        return (
          <>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col">
                <label htmlFor="project-desc" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Description</label>
                <textarea 
                  id="project-desc" 
                  value={formData.description} 
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })} 
                  placeholder="Describe the community project" 
                  className="input-field min-h-[100px] bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent" 
                  required 
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Project Links</label>
                {formData.links.map((link, index) => (
                  <div key={index} className="flex items-center gap-2 mb-2">
                    <input 
                      type="url" 
                      value={link} 
                      onChange={(e) => handleLinkChange(index, e.target.value)} 
                      placeholder="https://github.com/username/project" 
                      className="input-field flex-1 bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent" 
                    />
                    <button 
                      type="button" 
                      onClick={() => removeLink(index)} 
                      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
                <button 
                  type="button" 
                  onClick={addLink} 
                  className="button-secondary flex items-center justify-center gap-2 mt-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 py-2 px-4 rounded-lg transition-colors"
                >
                  <FaPlus className="text-xs" /> Add Link
                </button>
              </div>
            </div>
          </>
        );
      case 'suggestion':
        return (
          <>
            <div className="flex flex-col">
              <label htmlFor="suggestion-content" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Suggestion Content</label>
              <textarea 
                id="suggestion-content" 
                value={formData.content} 
                onChange={(e) => setFormData({ ...formData, content: e.target.value })} 
                placeholder="Enter your suggestion details" 
                className="input-field min-h-[150px] bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent" 
                required 
              />
            </div>
          </>
        );
      case 'guest_blog':
        return (
          <>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col">
                <label htmlFor="blog-content" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Blog Content</label>
                <textarea 
                  id="blog-content" 
                  value={formData.content} 
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })} 
                  placeholder="Write your blog content here..." 
                  className="input-field min-h-[200px] bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent" 
                  required 
                />
              </div>
              <div className="flex flex-col">
                <label htmlFor="blog-thumbnail" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Thumbnail URL</label>
                <input 
                  id="blog-thumbnail" 
                  type="url" 
                  value={formData.thumbnail} 
                  onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })} 
                  placeholder="https://example.com/image.jpg" 
                  className="input-field bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent" 
                  required 
                />
              </div>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  const renderSubmissionFields = (submission) => {
    switch (submission.type) {
      case 'resource':
        return (
          <>
            <td className="p-4">{submission.description ? submission.description.slice(0, 50) + '...' : 'N/A'}</td>
            <td className="p-4"><a href={submission.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">URL<FaExternalLinkAlt className="text-xs" /></a></td>
            <td className="p-4">{submission.category || 'N/A'}</td>
            <td className="p-4">-</td>
          </>
        );
      case 'community_project':
        return (
          <>
            <td className="p-4">{submission.description ? submission.description.slice(0, 50) + '...' : 'N/A'}</td>
            <td className="p-4">{submission.links && submission.links.length > 0 ? (
              <a href={submission.links[0]} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">Link<FaGithub className="text-xs" /></a>
            ) : 'N/A'}</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
          </>
        );
      case 'suggestion':
        return (
          <>
            <td className="p-4">{submission.content ? submission.content.slice(0, 50) + '...' : 'N/A'}</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4"><span className="flex items-center gap-1"><FaLightbulb className="text-yellow-500" />Suggestion</span></td>
          </>
        );
      case 'guest_blog':
        return (
          <>
            <td className="p-4">{submission.content ? submission.content.slice(0, 50) + '...' : 'N/A'}</td>
            <td className="p-4">{submission.thumbnail ? (
              <a href={submission.thumbnail} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">Thumbnail<FaExternalLinkAlt className="text-xs" /></a>
            ) : 'N/A'}</td>
            <td className="p-4">-</td>
            <td className="p-4">By {submission.userId?.name || 'Guest'}</td>
          </>
        );
      default:
        return (
          <>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
            <td className="p-4">-</td>
          </>
        );
    }
  };

  const skeletonRows = Array.from({ length: 5 }).map((_, index) => (
    <tr key={index} className="border-b border-[var(--card-border)] animate-pulse">
      <td className="p-4"><div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-20"></div></td>
      <td className="p-4"><div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-32"></div></td>
      <td className="p-4"><div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-40"></div></td>
      <td className="p-4"><div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-24"></div></td>
      <td className="p-4"><div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-20"></div></td>
      <td className="p-4"><div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-16"></div></td>
      <td className="p-4"><div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-24"></div></td>
      <td className="p-4"><div className="flex gap-2">
        <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-12"></div>
        <div className="h-8 bg-gray-300 dark:bg-gray-700 rounded w-12"></div>
      </div></td>
    </tr>
  ));

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8 min-h-screen text-[var(--text)] bg-[var(--background)]">
      <div className="text-center py-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[var(--text)]">
          Manage Submissions
        </h1>
        <p className="text-md text-gray-600 dark:text-gray-400 mt-2">Approve, reject, edit, or delete submitted resources, projects, and suggestions.</p>
      </div>

      {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-md" role="alert">{error}</div>}
      
      {/* Mobile View - Form as expandable section */}
      <div className="lg:hidden mb-6">
        <button 
          onClick={() => setIsFormExpanded(!isFormExpanded)}
          className="w-full button-primary flex items-center justify-between py-3 px-4 rounded-lg bg-[var(--accent)] hover:bg-[#B5675E] text-white font-medium"
        >
          <span>{editingId ? 'Edit Submission' : 'Add New Submission'}</span>
          <FaPlus className={`transform transition-transform ${isFormExpanded ? 'rotate-45' : ''}`} />
        </button>
        
        {isFormExpanded && (
          <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-4 shadow-lg mt-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-[var(--text)]">{editingId ? 'Edit Submission' : 'Add New Submission'}</h2>
              <button 
                onClick={() => {
                  setIsFormExpanded(false);
                  setEditingId(null);
                  setFormData({ type: 'resource', title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' });
                }}
                className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                <FaTimes />
              </button>
            </div>
            
            <form onSubmit={editingId ? handleUpdate : handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="flex flex-col">
                  <label htmlFor="mobile-type-select" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Type</label>
                  <select
                    id="mobile-type-select"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value, title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' })}
                    className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  >
                    <option value="resource">Resource</option>
                    <option value="community_project">Community Project</option>
                    <option value="suggestion">Suggestion</option>
                    <option value="guest_blog">Guest Blog</option>
                  </select>
                </div>
                <div className="flex flex-col">
                  <label htmlFor="mobile-title-input" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Title</label>
                  <input
                    id="mobile-title-input"
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="Enter title"
                    className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                    required={formData.type !== 'suggestion'}
                  />
                </div>
              </div>
              
              {renderFormFields()}
              
              <div className="flex gap-2 mt-2">
                <button type="submit" className="button-primary flex-1 py-2 px-4 bg-[var(--accent)] hover:bg-[#B5675E] text-white font-medium rounded-lg">
                  {editingId ? 'Update' : 'Add'}
                </button>
                {editingId && (
                  <button 
                    type="button" 
                    onClick={() => {
                      setEditingId(null);
                      setFormData({ type: 'resource', title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' });
                    }} 
                    className="button-secondary py-2 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium rounded-lg"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>

      {/* Desktop View - Side by side layout */}
      <div className="hidden lg:flex gap-6">
        {/* Form Section */}
        <div className="w-1/3 bg-[var(--card-background)] border border-[var(--card-border)] rounded-2xl p-6 shadow-lg">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[var(--text)]">{editingId ? 'Edit Submission' : 'Add New Submission'}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Fill in the details for the new submission.</p>
          </div>
          
          <form onSubmit={editingId ? handleUpdate : handleSubmit} className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex flex-col">
                <label htmlFor="type-select" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Type</label>
                <select
                  id="type-select"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value, title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' })}
                  className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                >
                  <option value="resource">Resource</option>
                  <option value="community_project">Community Project</option>
                  <option value="suggestion">Suggestion</option>
                  <option value="guest_blog">Guest Blog</option>
                </select>
              </div>
              <div className="flex flex-col">
                <label htmlFor="title-input" className="text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Title</label>
                <input
                  id="title-input"
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Enter title"
                  className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-3 focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent"
                  required={formData.type !== 'suggestion'}
                />
              </div>
            </div>
            
            <div className="border-t border-[var(--card-border)] pt-6">
              <h3 className="text-lg font-semibold mb-4 text-[var(--text)]">Details</h3>
              {renderFormFields()}
            </div>
            
            <div className="flex gap-4 mt-4">
              <button type="submit" className="button-primary flex-1 py-2 px-4 bg-[var(--accent)] hover:bg-[#B5675E] text-white font-medium rounded-lg">
                {editingId ? 'Update Submission' : 'Add Submission'}
              </button>
              {editingId && (
                <button 
                  type="button" 
                  onClick={() => {
                    setEditingId(null);
                    setFormData({ type: 'resource', title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' });
                  }} 
                  className="button-secondary py-2 px-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-medium rounded-lg"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Table Section */}
        <div className="w-2/3 bg-[var(--card-background)] border border-[var(--card-border)] rounded-2xl shadow-lg overflow-x-auto">
          <div className="p-4 flex justify-between items-center bg-gray-100 dark:bg-gray-700">
            <h2 className="text-lg font-semibold text-[var(--text)]">All Submissions</h2>
            <button 
              onClick={() => {
                setEditingId(null);
                setFormData({ type: 'resource', title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' });
              }} 
              className="button-primary flex items-center gap-2 text-sm py-2 px-4 bg-[var(--accent)] hover:bg-[#B5675E] text-white font-medium rounded-lg"
            >
              <FaPlus /> New
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-left">
              <thead className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold uppercase text-sm">
                <tr>
                  <th className="p-4">Type</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Details</th>
                  <th className="p-4">Link/URL</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  skeletonRows
                ) : submissions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-gray-500 dark:text-gray-400">
                      <FaFileSignature className="text-5xl mx-auto mb-4 opacity-50" />
                      No submissions found.
                    </td>
                  </tr>
                ) : (
                  submissions.map((submission, index) => (
                    <tr key={submission._id} className={`${index % 2 === 0 ? 'bg-[var(--card-background)]' : 'bg-[var(--background)]'} border-b border-[var(--card-border)] hover:bg-gray-100 dark:hover:bg-gray-700`}>
                      <td className="p-4 text-sm font-medium capitalize">{submission.type.replace('_', ' ')}</td>
                      <td className="p-4 text-sm font-semibold max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">{submission.title || 'N/A'}</td>
                      <td className="p-4 text-sm">{submission.description ? submission.description.slice(0, 30) + '...' : 'N/A'}</td>
                      <td className="p-4 text-sm">
                        {submission.url ? (
                          <a href={submission.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1">
                            Link
                            <FaExternalLinkAlt className="text-xs" />
                          </a>
                        ) : 'N/A'}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${STATUS_COLORS[submission.status]}`}>
                          {submission.status}
                        </span>
                      </td>
                      <td className="p-4 flex items-center gap-2">
                        <button onClick={() => handleEdit(submission)} className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors p-1 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30" title="Edit">
                          <FaEdit className="w-4 h-4" />
                        </button>
                        <button onClick={() => handleDelete(submission._id)} className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/30" title="Delete">
                          <FaTrash className="w-4 h-4" />
                        </button>
                        <select
                          value={submission.status}
                          onChange={(e) => handleStatusChange(submission._id, e.target.value)}
                          className="text-sm bg-[var(--card-background)] text-[var(--text)] border border-[var(--card-border)] rounded-lg py-1 px-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                        >
                          <option value="pending">Pending</option>
                          <option value="approved">Approve</option>
                          <option value="rejected">Reject</option>
                        </select>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Mobile Table View */}
      {/* Mobile Table View */}
      <div className="lg:hidden">
        {activeTab === 'table' && (
          <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg shadow-lg overflow-x-auto">
            <div className="p-4 flex justify-between items-center bg-gray-100 dark:bg-gray-700">
              <h2 className="text-lg font-semibold text-[var(--text)]">All Submissions</h2>
              <button 
                onClick={() => {
                  setActiveTab('form');
                  setEditingId(null);
                  setFormData({ type: 'resource', title: '', description: '', url: '', category: '', content: '', links: [], thumbnail: '' });
                }} 
                className="button-primary flex items-center gap-2 text-sm py-2 px-4 bg-[var(--accent)] hover:bg-[#B5675E] text-white font-medium rounded-lg"
              >
                <FaPlus /> New
              </button>
            </div>
            {isLoading ? (
              <div className="p-4">
                <FaSpinner className="animate-spin text-4xl mx-auto text-gray-500 dark:text-gray-400" />
              </div>
            ) : submissions.length === 0 ? (
              <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                <FaFileSignature className="text-5xl mx-auto mb-4 opacity-50" />
                No submissions found.
              </div>
            ) : (
              <ul className="divide-y divide-[var(--card-border)] p-4">
                {submissions.map((submission) => (
                  <li key={submission._id} className="py-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-semibold text-[var(--text)] capitalize">{submission.title || 'N/A'}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 capitalize mt-1">{submission.type.replace('_', ' ')}</div>
                        <div className="mt-2 flex items-center gap-2">
                          <span className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${STATUS_COLORS[submission.status]}`}>
                            {submission.status}
                          </span>
                          <select
                            value={submission.status}
                            onChange={(e) => handleStatusChange(submission._id, e.target.value)}
                            className="text-sm bg-[var(--card-background)] text-[var(--text)] border border-[var(--card-border)] rounded-lg py-1 px-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                          >
                            <option value="pending">Pending</option>
                            <option value="approved">Approve</option>
                            <option value="rejected">Reject</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex-shrink-0 flex items-center gap-2">
                        <button onClick={() => handleEdit(submission)} className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors p-2 rounded hover:bg-blue-100 dark:hover:bg-blue-900/30" title="Edit">
                          <FaEdit />
                        </button>
                        <button onClick={() => handleDelete(submission._id)} className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 transition-colors p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/30" title="Delete">
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}