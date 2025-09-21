'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function GuestBlogPage() {
  const { id } = useParams();
  const [submission, setSubmission] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/submissions/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'approved' && data.type === 'guest_blog') {
          setSubmission(data);
        } else {
          setError('This guest blog is not available');
        }
      })
      .catch(() => setError('Failed to fetch guest blog'));
  }, [id]);

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <p className="text-red-500 text-center">{error}</p>
        <Link href="/blog" className="text-blue-500 hover:underline">Back to Blogs</Link>
      </div>
    );
  }

  if (!submission) return <div className="container mx-auto p-4">Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-4">{submission.title}</h1>
      <p className="text-gray-600 mb-4">{submission.content}</p>
      <p className="text-sm text-gray-500">By {submission.userId?.name || 'Unknown'}</p>
      <p className="text-sm text-green-500">Status: {submission.status}</p>
      <Link href="/blog" className="text-blue-500 hover:underline">Back to Blogs</Link>
    </div>
  );
}