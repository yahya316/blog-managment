'use client';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';

export default function AdminComments() {
  const { data: session } = useSession();
  const [comments, setComments] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (session?.user?.role === 'admin') {
      fetch('/api/comments')
        .then((res) => {
          if (!res.ok) throw new Error('Failed to fetch comments');
          return res.json();
        })
        .then((data) => {
          console.log('AdminComments: Comments data:', data); // Debug
          setComments(data.map(comment => ({
            ...comment,
            _id: comment._id.toString(),
            authorId: comment.authorId ? { _id: comment.authorId._id.toString(), name: comment.authorId.name } : null,
          })));
        })
        .catch((err) => {
          console.error('AdminComments: Fetch error:', err);
          setError('Failed to load comments');
        });
    }
  }, [session]);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await fetch(`/api/comments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setComments(comments.map((comment) =>
          comment._id === id ? { ...comment, status } : comment
        ));
        console.log('AdminComments: Status updated for comment:', id, status);
      } else {
        const errorData = await res.json();
        setError(errorData.error || 'Failed to update status');
      }
    } catch (err) {
      console.error('AdminComments: Update status error:', err);
      setError('Server error');
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/comments/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setComments(comments.filter((comment) => comment._id !== id));
        console.log('AdminComments: Comment deleted:', id);
      } else {
        const errorData = await res.json();
        setError(errorData.error || 'Failed to delete comment');
      }
    } catch (err) {
      console.error('AdminComments: Delete error:', err);
      setError('Server error');
    }
  };

  if (!session || session.user.role !== 'admin') {
    return <div className="container mx-auto p-4 text-red-500 text-center">Unauthorized</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Manage Comments</h1>
      {error && <p className="text-red-500 mb-4">{error}</p>}
      <div className="bg-white shadow-md rounded-lg p-4">
        {comments.length === 0 ? (
          <p>No comments available.</p>
        ) : (
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2">Content</th>
                <th className="p-2">Blog</th>
                <th className="p-2">Author</th>
                <th className="p-2">Status</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {comments.map((comment) => (
                <tr key={comment._id} className="border-b">
                  <td className="p-2">{comment.content.slice(0, 50)}...</td>
                  <td className="p-2">
                    <a href={`/blog/${comment.blogSlug}`} className="text-blue-500 hover:underline">
                      {comment.blogSlug}
                    </a>
                  </td>
                  <td className="p-2">{comment.authorId?.name || 'Unknown'}</td>
                  <td className="p-2">
                    <select
                      value={comment.status}
                      onChange={(e) => handleStatusChange(comment._id, e.target.value)}
                      className="border rounded p-1"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                  <td className="p-2">
                    <button
                      onClick={() => handleDelete(comment._id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}