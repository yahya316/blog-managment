'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FaPlus, FaEdit, FaTrash, FaSpinner, FaSave, FaTimes } from 'react-icons/fa';
import { MdErrorOutline, MdSearchOff } from 'react-icons/md';

export default function AdminBlogPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    const [view, setView] = useState('list');
    const [selectedBlog, setSelectedBlog] = useState(null);
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        tags: '',
        thumbnail: '',
        status: 'pending',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState(null);
    const [formSuccess, setFormSuccess] = useState(null);

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        } else if (status === 'authenticated') {
            fetchBlogs();
        }
    }, [status, router]);

    const fetchBlogs = async () => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch('/api/blogs');
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to fetch blogs');
            }
            const data = await res.json();
            setBlogs(data || []);
        } catch (err) {
            setError(err.message);
            setBlogs([]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (blogSlug, blogId) => {
        if (!confirm('Are you sure you want to delete this blog?')) {
            return;
        }

        try {
            const res = await fetch(`/api/blogs/${blogSlug}`, {
                method: 'DELETE',
            });
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to delete blog');
            }
            setBlogs(blogs.filter((blog) => blog._id !== blogId));
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEditClick = (blog) => {
        setSelectedBlog(blog);
        setFormData({
            title: blog.title || '',
            content: blog.content || '',
            tags: (blog.tags || []).join(', '),
            thumbnail: blog.thumbnail || '',
            status: blog.status || 'pending',
        });
        setView('edit');
    };

    const handleCreateClick = () => {
        setSelectedBlog(null);
        setFormData({
            title: '',
            content: '',
            tags: '',
            thumbnail: '',
            status: 'pending',
        });
        setView('create');
    };

    const handleCancel = () => {
        setFormError(null);
        setFormSuccess(null);
        setView('list');
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setFormError(null);
        setFormSuccess(null);

        // This is the corrected payload.
        // It explicitly creates an object with only the fields you intend to update.
        const updatePayload = {
            title: formData.title,
            content: formData.content,
            tags: formData.tags.split(',').map((tag) => tag.trim()).filter((tag) => tag),
            status: formData.status,
            thumbnail: formData.thumbnail,
        };

        const method = selectedBlog ? 'PUT' : 'POST';
        const url = selectedBlog ? `/api/blogs/${selectedBlog.slug}` : '/api/blogs';

        try {
            const res = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                // Send the new, clean payload
                body: JSON.stringify(updatePayload),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.error || 'Failed to save blog');
            }

            setFormSuccess(selectedBlog ? 'Blog updated successfully!' : 'Blog created successfully!');
            fetchBlogs();
            setTimeout(() => {
                handleCancel();
            }, 1500);
        } catch (err) {
            setFormError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    // ... rest of the component (no changes) ...
    
    if (status === 'loading' || loading) {
        return (
            <div className="flex items-center justify-center min-h-screen text-[var(--text)]">
                <FaSpinner className="animate-spin text-4xl text-[var(--accent)]" />
                <span className="ml-4 text-lg">Loading blogs...</span>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen text-center px-4">
                <MdErrorOutline className="text-6xl text-red-500 mb-4" />
                <h2 className="text-xl font-semibold text-[var(--text)] mb-2">Error</h2>
                <p className="text-[var(--text)] opacity-70">
                    {error}
                </p>
            </div>
        );
    }

    if (view === 'list') {
        return (
            <div className="container mx-auto px-4 py-8 md:py-12 max-w-6xl">
                <div className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-12">
                    <h1 className="text-3xl md:text-4xl font-bold text-[var(--text)] mb-4 sm:mb-0">
                        Manage Blogs
                    </h1>
                    <button
                        onClick={handleCreateClick}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-full text-white font-medium bg-[var(--accent)] hover:opacity-90 transition-opacity"
                    >
                        <FaPlus className="w-4 h-4" />
                        New Blog
                    </button>
                </div>

                {blogs.length === 0 ? (
                    <div className="text-center py-20 border border-[var(--card-border)] rounded-xl bg-[var(--card-background)]">
                        <MdSearchOff className="text-5xl text-[var(--accent)] mx-auto mb-4" />
                        <h2 className="text-xl font-semibold text-[var(--text)] mb-2">
                            No blogs found
                        </h2>
                        <p className="text-[var(--text)] opacity-70">
                            Start by creating a new one to see it here.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {blogs.map((blog) => (
                            <div key={blog._id} className="relative bg-[var(--card-background)] border border-[var(--card-border)] rounded-xl overflow-hidden shadow-sm transition-shadow hover:shadow-lg">
                                <Link href={`#`} className="block">
                                    <div className="p-4">
                                        <h2 className="text-lg font-semibold text-[var(--text)] mb-1 line-clamp-2">
                                            {blog.title}
                                        </h2>
                                        <p className="text-sm text-[var(--text)] opacity-70 line-clamp-3">
                                            {blog.content}
                                        </p>
                                        <p className="text-xs text-[var(--text)] opacity-50 mt-2">
                                            Published: {new Date(blog.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </Link>

                                <div className="absolute top-4 right-4 flex gap-2">
                                    <button
                                        onClick={() => handleEditClick(blog)}
                                        className="p-2 bg-[var(--accent)] text-white rounded-full hover:bg-opacity-80 transition-opacity"
                                        aria-label="Edit Blog"
                                    >
                                        <FaEdit className="w-4 h-4" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(blog.slug, blog._id)}
                                        className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                                        aria-label="Delete Blog"
                                    >
                                        <FaTrash className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-12 max-w-4xl">
            <form onSubmit={handleFormSubmit} className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-xl p-6 md:p-8 shadow-sm">
                <h2 className="text-2xl md:text-3xl font-bold text-[var(--text)] mb-6">
                    {view === 'edit' ? 'Edit Blog' : 'Create New Blog'}
                </h2>
                {formError && (
                    <div className="bg-red-500 bg-opacity-10 text-red-500 border border-red-500 border-opacity-30 rounded-lg p-3 mb-4 transition-all duration-300">
                        <p className="font-medium">Error: {formError}</p>
                    </div>
                )}
                {formSuccess && (
                    <div className="bg-green-500 bg-opacity-10 text-green-500 border border-green-500 border-opacity-30 rounded-lg p-3 mb-4 transition-all duration-300">
                        <p className="font-medium">{formSuccess}</p>
                    </div>
                )}
                <div className="grid gap-6 md:grid-cols-2 mb-6">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-[var(--text)] mb-2">
                            Title
                        </label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleFormChange}
                            className="w-full px-4 py-2 border border-[var(--card-border)] rounded-lg bg-[var(--background)] text-[var(--text)] focus:ring-2 focus:ring-[var(--accent)] outline-none transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="tags" className="block text-sm font-medium text-[var(--text)] mb-2">
                            Tags (comma-separated)
                        </label>
                        <input
                            type="text"
                            id="tags"
                            name="tags"
                            value={formData.tags}
                            onChange={handleFormChange}
                            className="w-full px-4 py-2 border border-[var(--card-border)] rounded-lg bg-[var(--background)] text-[var(--text)] focus:ring-2 focus:ring-[var(--accent)] outline-none transition-colors"
                        />
                    </div>
                </div>
                <div className="mb-6">
                    <label htmlFor="thumbnail" className="block text-sm font-medium text-[var(--text)] mb-2">
                        Thumbnail Image URL
                    </label>
                    <input
                        type="url"
                        id="thumbnail"
                        name="thumbnail"
                        value={formData.thumbnail}
                        onChange={handleFormChange}
                        className="w-full px-4 py-2 border border-[var(--card-border)] rounded-lg bg-[var(--background)] text-[var(--text)] focus:ring-2 focus:ring-[var(--accent)] outline-none transition-colors"
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="content" className="block text-sm font-medium text-[var(--text)] mb-2">
                        Content
                    </label>
                    <textarea
                        id="content"
                        name="content"
                        rows="10"
                        value={formData.content}
                        onChange={handleFormChange}
                        className="w-full px-4 py-2 border border-[var(--card-border)] rounded-lg bg-[var(--background)] text-[var(--text)] focus:ring-2 focus:ring-[var(--accent)] outline-none transition-colors"
                        required
                    ></textarea>
                </div>
                <div className="mb-6">
                    <label htmlFor="status" className="block text-sm font-medium text-[var(--text)] mb-2">
                        Status
                    </label>
                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleFormChange}
                        className="w-full px-4 py-2 border border-[var(--card-border)] rounded-lg bg-[var(--background)] text-[var(--text)] focus:ring-2 focus:ring-[var(--accent)] outline-none transition-colors"
                    >
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-white font-medium bg-[var(--accent)] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? (
                            <FaSpinner className="animate-spin" />
                        ) : (
                            <FaSave />
                        )}
                        {view === 'edit' ? 'Update Blog' : 'Create Blog'}
                    </button>
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-[var(--text)] bg-[var(--card-border)] hover:bg-red-500 hover:text-white transition-colors"
                    >
                        <FaTimes />
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}