'use client';
import { useState } from 'react';
import { useSession } from 'next-auth/react';

export default function CommentSection({ blog, comments: initialComments, slug }) {
  const { data: session } = useSession();
  const [likes, setLikes] = useState(blog.likesCount);
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState('');
  const [error, setError] = useState('');

  const handleLike = async () => {
    if (!session) {
      setError('Please log in to like this post');
      return;
    }

    try {
      const res = await fetch(`/api/blogs/${slug}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        setLikes(likes + 1);
      } else {
        const errorData = await res.json();
        setError(errorData.error || 'Failed to like post');
      }
    } catch (err) {
      console.error('Like fetch error:', err);
      setError('Server error');
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!session) {
      setError('Please log in to comment');
      return;
    }
    if (!newComment.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'blog', blogSlug: slug, content: newComment }),
      });
      if (res.ok) {
        const newCommentData = await res.json();
        setComments([...comments, newCommentData]);
        setNewComment('');
      } else {
        const errorData = await res.json();
        setError(errorData.error || 'Failed to submit comment');
      }
    } catch (err) {
      console.error('Comment fetch error:', err);
      setError('Server error');
    }
  };

  return (
    <div>
      <div className="flex items-center gap-4 mb-4">
        <button
          onClick={handleLike}
          className="flex items-center gap-1 text-gray-600 hover:text-blue-500"
          disabled={!session}
        >
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933c-.8.733-1.6 1.4-2.8 1.4z" />
          </svg>
          {likes} Likes
        </button>
        <span className="flex items-center gap-1 text-gray-600">
          <svg
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 2h10v2H5V7zm0 4h10v2H5v-2zm0 4h6v2H5v-2z" />
          </svg>
          {blog.commentsCount} Comments
        </span>
      </div>
      <h2 className="text-2xl font-semibold mt-6 mb-4">Comments</h2>
      {comments.length === 0 ? (
        <p className="text-gray-500">No comments yet.</p>
      ) : (
        <ul className="space-y-4">
          {comments.map((comment) => (
            <li key={comment._id} className="border-b pb-4">
              <p className="text-gray-600">{comment.content}</p>
              <p className="text-sm text-gray-500">
                By {comment.authorId?.name || 'Anonymous'} | {new Date(comment.createdAt).toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      )}
      <form onSubmit={handleCommentSubmit} className="mt-6">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Add a comment..."
          className="w-full border p-2 rounded mb-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Submit Comment
        </button>
      </form>
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}