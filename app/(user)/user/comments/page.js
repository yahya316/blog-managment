'use client';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function UserComments() {
  const { data: session, status } = useSession({ required: true, onUnauthenticated: () => redirect('/auth/login') });
  const [comments, setComments] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user) {
      fetch(`/api/comments?authorId=${session.user.id}`)
        .then((res) => {
          if (!res.ok) throw new Error('Fetch failed');
          return res.json();
        })
        .then((data) => {
          console.log('UserComments: Comments data:', data); // Debug
          setComments(data.map(comment => ({
            ...comment,
            _id: comment._id.toString(),
            authorId: comment.authorId ? { _id: comment.authorId._id.toString(), name: comment.authorId.name } : null,
          })));
        })
        .catch((err) => {
          console.error('UserComments: Fetch error:', err);
          setError('Failed to fetch comments');
        });
    }
  }, [session]);

  if (status === 'loading') return <div>Loading...</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">My Comments</h1>
      <Link href="/user" className="text-blue-500 hover:underline mb-4 inline-block">Back to Dashboard</Link>
      {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
      {comments.length === 0 && <p className="text-center text-gray-500">No comments found</p>}
      <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-4 text-left">Comment</th>
            <th className="p-4 text-left">Blog</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-left">Date</th>
          </tr>
        </thead>
        <tbody>
          {comments.map((comment) => (
            <tr key={comment._id} className="border-b">
              <td className="p-4">{comment.content.slice(0, 100) + '...'}</td>
              <td className="p-4">
                <Link href={`/blog/${comment.blogSlug}`} className="text-blue-500 hover:underline">
                  {comment.blogSlug}
                </Link>
              </td>
              <td className="p-4">{comment.status}</td>
              <td className="p-4">{new Date(comment.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}