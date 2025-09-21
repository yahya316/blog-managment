'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminNewsletter() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [newsletters, setNewsletters] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user?.role === 'admin') {
      fetch('/api/newsletter')
        .then((res) => res.json())
        .then(setNewsletters)
        .catch(() => setError('Failed to fetch subscriptions'));
    }
  }, [session]);

  if (status === 'loading' || session?.user?.role !== 'admin') return <div>Loading...</div>;

  const handleVerify = async (id, verified) => {
    setError('');
    const res = await fetch(`/api/newsletter`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, verified }),
    });
    if (res.ok) {
      const updatedNewsletter = await res.json();
      setNewsletters(newsletters.map((n) => (n._id === id ? updatedNewsletter : n)));
    } else {
      setError('Failed to update subscription');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    const res = await fetch(`/api/newsletter`, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setNewsletters(newsletters.filter((n) => n._id !== id));
    } else {
      setError('Failed to delete subscription');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Manage Newsletter Subscriptions</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="grid grid-cols-1 gap-4">
        {newsletters.map((newsletter) => (
          <div key={newsletter._id} className="border p-4 rounded-lg shadow">
            <p>Email: {newsletter.email}</p>
            <p>Verified: {newsletter.verified ? 'Yes' : 'No'}</p>
            <p>Subscribed At: {new Date(newsletter.createdAt).toLocaleString()}</p>
            <button
              onClick={() => handleVerify(newsletter._id, !newsletter.verified)}
              className="text-blue-500 mr-2"
            >
              {newsletter.verified ? 'Unverify' : 'Verify'}
            </button>
            <button onClick={() => handleDelete(newsletter._id)} className="text-red-500">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}