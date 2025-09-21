'use client';
import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (res.ok) {
      setMessage('Subscribed successfully!');
      setEmail('');
    } else {
      setMessage('Error subscribing. Try again.');
    }
  };

  return (
    <div className="text-center">
      <h2 className="text-2xl font-semibold mb-4">Subscribe to Newsletter</h2>
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="border border-[var(--text)] border-opacity-30 p-2 rounded w-64 bg-[var(--card-background)] text-[var(--text)]"
          required
        />
        <button type="submit" className="bg-[var(--accent)] text-white p-2 rounded hover:bg-opacity-90 transition-colors duration-200">
          Subscribe
        </button>
      </form>
      {message && <p className="mt-2 text-[var(--text)]">{message}</p>}
    </div>
  );
}