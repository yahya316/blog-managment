'use client';
import { useState, useEffect } from 'react';
import BlogCard from '@/components/BlogCard';

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('/api/blogs?status=approved')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch blogs');
        return res.json();
      })
      .then((data) => {
        console.log('BlogPage: Blogs data:', data);
        setBlogs(data.map(blog => ({
          ...blog,
          thumbnail: blog.thumbnail && !blog.thumbnail.startsWith('http') && !blog.thumbnail.startsWith('/')
            ? `/${blog.thumbnail}`
            : blog.thumbnail || '/default-image.jpg'
        })));
      })
      .catch((err) => {
        console.error('BlogPage: Fetch blogs error:', err);
        setError('Failed to load blogs');
      });
  }, []);

  if (error) return <div className="container mx-auto p-4 text-red-500 text-center">{error}</div>;
  if (!blogs.length) return <div className="container mx-auto p-4 text-center">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Blog Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <BlogCard key={blog._id} blog={blog} />
        ))}
      </div>
    </div>
  );
}