'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function UserSubmissions() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user) {
      fetch(`/api/submissions?userId=${session.user.id}`)
        .then((res) => {
          if (!res.ok) throw new Error('Fetch failed');
          return res.json();
        })
        .then((data) => {
          console.log('UserSubmissions: Submissions data:', data); // Debug
          setSubmissions(data.map(submission => ({
            ...submission,
            _id: submission._id.toString(),
            userId: submission.userId ? { _id: submission.userId._id.toString(), name: submission.userId.name } : null,
          })));
        })
        .catch((err) => {
          console.error('UserSubmissions: Fetch error:', err);
          setError('Failed to fetch submissions');
        });
    }
  }, [session]);

  if (status === 'loading') return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">My Submissions</h1>
      <Link href="/user" className="text-blue-500 hover:underline mb-4 inline-block">Back to Dashboard</Link>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
      {submissions.length === 0 && <p className="text-center text-gray-500">No submissions found</p>}
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-4 text-left">Title</th>
            <th className="p-4 text-left">Type</th>
            <th className="p-4 text-left">Content</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Link</th>
          </tr>
        </thead>
        <tbody>
          {submissions.map((submission) => (
            <tr key={submission._id} className="border-b">
              <td className="p-4">{submission.title}</td>
              <td className="p-4">{submission.type}</td>
              <td className="p-4">{submission.content ? submission.content.slice(0, 100) + '...' : 'N/A'}</td>
              <td className="p-4">{submission.status}</td>
              <td className="p-4">
                {submission.type === 'guest_blog' && submission.status === 'approved' && submission.slug ? (
                  <Link href={`/blog/${submission.slug}`} className="text-blue-500 hover:underline">
                    View Blog
                  </Link>
                ) : 'N/A'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}