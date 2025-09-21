'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminSubmissions() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [submissions, setSubmissions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user?.role === 'admin') {
      fetch('/api/submissions?type=guest_blog')
        .then((res) => {
          if (!res.ok) throw new Error('Fetch failed');
          return res.json();
        })
        .then(setSubmissions)
        .catch((err) => {
          console.error('Fetch submissions error:', err);
          setError('Failed to fetch submissions');
        });
    }
  }, [session]);

  if (status === 'loading' || session?.user?.role !== 'admin') return <div>Loading...</div>;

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
        setSubmissions(submissions.map((sub) => (sub._id === id ? updatedSubmission : sub)));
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

  const handleDelete = async (id) => {
    setError('');
    try {
      const res = await fetch(`/api/submissions/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        setSubmissions(submissions.filter((sub) => sub._id !== id));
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

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Manage Guest Blog Submissions</h1>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
      {submissions.length === 0 && <p className="text-center text-gray-500">No submissions found</p>}
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-4 text-left">Title</th>
            <th className="p-4 text-left">Content</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {submissions.map((submission) => (
            <tr key={submission._id} className="border-b">
              <td className="p-4">{submission.title}</td>
              <td className="p-4">{submission.content ? submission.content.slice(0, 100) + '...' : 'N/A'}</td>
              <td className="p-4">{submission.status}</td>
              <td className="p-4">
                <select
                  value={submission.status}
                  onChange={(e) => handleStatusChange(submission._id, e.target.value)}
                  className="border p-2 rounded mr-2"
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                <button onClick={() => handleDelete(submission._id)} className="text-red-500">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}