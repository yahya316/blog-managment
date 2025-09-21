'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function AdminMessages() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user?.role === 'admin') {
      fetch('/api/messages')
        .then((res) => res.json())
        .then(setMessages);
    }
  }, [session]);

  if (status === 'loading' || session?.user?.role !== 'admin') return <div>Loading...</div>;

  const handleDelete = async (id) => {
    setError('');
    const res = await fetch(`/api/messages/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setMessages(messages.filter((m) => m._id !== id));
    } else {
      setError('Failed to delete message');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Manage Messages</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="grid grid-cols-1 gap-4">
        {messages.map((message) => (
          <div key={message._id} className="border p-4 rounded-lg shadow">
            <h2 className="text-xl font-semibold">From: {message.name}</h2>
            <p>Email: {message.email}</p>
            <p>{message.message.slice(0, 100)}...</p>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleDelete(message._id)}
                className="bg-red-500 text-white p-2 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}