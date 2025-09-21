'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminAnalytics() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [analytics, setAnalytics] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user?.role === 'admin') {
      fetch('/api/analytics')
        .then((res) => res.json())
        .then(setAnalytics)
        .catch(() => setError('Failed to fetch analytics'));
    }
  }, [session]);

  if (status === 'loading' || session?.user?.role !== 'admin') return <div>Loading...</div>;

  const handleReset = async (id) => {
    setError('');
    const res = await fetch(`/api/analytics`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, views: 0, likes: 0, comments: 0 }),
    });
    if (res.ok) {
      const updatedAnalytics = await res.json();
      setAnalytics(analytics.map((a) => (a._id === id ? updatedAnalytics : a)));
    } else {
      setError('Failed to reset analytics');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Manage Analytics</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="grid grid-cols-1 gap-4">
        {analytics.map((analytic) => (
          <div key={analytic._id} className="border p-4 rounded-lg shadow">
            <p>Type: {analytic.type}</p>
            <p>Target ID: {analytic.targetId}</p>
            <p>Views: {analytic.views}</p>
            <p>Likes: {analytic.likes}</p>
            <p>Comments: {analytic.comments}</p>
            <p>Last Viewed: {new Date(analytic.lastViewedAt).toLocaleString()}</p>
            <button onClick={() => handleReset(analytic._id)} className="text-red-500">Reset Counts</button>
          </div>
        ))}
      </div>
    </div>
  );
}