'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function UserLikes() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [likes, setLikes] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user) {
      fetch(`/api/likes?userId=${session.user.id}`)
        .then((res) => {
          if (!res.ok) throw new Error('Fetch failed');
          return res.json();
        })
        .then((data) => {
          console.log('UserLikes: Likes data:', data); // Debug
          setLikes(data.map(like => ({
            ...like,
            _id: like._id.toString(),
            userId: like.userId ? { _id: like.userId._id.toString(), name: like.userId.name } : null,
          })));
        })
        .catch((err) => {
          console.error('UserLikes: Fetch error:', err);
          setError('Failed to fetch likes');
        });
    }
  }, [session]);

  if (status === 'loading') return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">My Likes</h1>
      <Link href="/user" className="text-blue-500 hover:underline mb-4 inline-block">Back to Dashboard</Link>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
      {likes.length === 0 && <p className="text-center text-gray-500">No likes found</p>}
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-4 text-left">Type</th>
            <th className="p-4 text-left">Target</th>
            <th className="p-4 text-left">Date</th>
          </tr>
        </thead>
        <tbody>
          {likes.map((like) => (
            <tr key={like._id} className="border-b">
              <td className="p-4">{like.type}</td>
              <td className="p-4">
                {like.type === 'blog' ? (
                  <Link href={`/blog/${like.targetSlug || like.targetId}`} className="text-blue-500 hover:underline">
                    Blog
                  </Link>
                ) : (
                  like.targetId
                )}
              </td>
              <td className="p-4">{new Date(like.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}