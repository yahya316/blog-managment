'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function UserDashboard() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user) {
      fetch(`/api/submissions?userId=${session.user.id}&type=suggestion`)
        .then((res) => {
          if (!res.ok) throw new Error('Fetch failed');
          return res.json();
        })
        .then((data) => {
          console.log('UserDashboard: Suggestions data:', data); // Debug
          setSuggestions(data.map(suggestion => ({
            ...suggestion,
            _id: suggestion._id.toString(),
            userId: suggestion.userId ? { _id: suggestion.userId._id.toString(), name: suggestion.userId.name } : null,
          })));
        })
        .catch((err) => {
          console.error('UserDashboard: Fetch suggestions error:', err);
          setError('Failed to fetch suggestions');
        });
    }
  }, [session]);

  if (status === 'loading') return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">User Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Link href="/submit" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Submit Content</h2>
          <p className="text-gray-600">Submit a guest blog, project, resource, or suggestion.</p>
        </Link>
        <Link href="/user/submissions" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">My Submissions</h2>
          <p className="text-gray-600">View your submitted content.</p>
        </Link>
        <Link href="/user/comments" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">My Comments</h2>
          <p className="text-gray-600">View your comments on blogs.</p>
        </Link>
      </div>
      <h2 className="text-2xl font-semibold mb-4">Your Suggestions</h2>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
      {suggestions.length === 0 && <p className="text-center text-gray-500">No suggestions found</p>}
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-4 text-left">Title</th>
            <th className="p-4 text-left">Content</th>
            <th className="p-4 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {suggestions.map((suggestion) => (
            <tr key={suggestion._id} className="border-b">
              <td className="p-4">{suggestion.title}</td>
              <td className="p-4">{suggestion.content ? suggestion.content.slice(0, 100) + '...' : 'N/A'}</td>
              <td className="p-4">{suggestion.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}