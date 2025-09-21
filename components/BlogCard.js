// 'use client';
// import { useState } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import { useSession } from 'next-auth/react';

// export default function BlogCard({ blog }) {

//   const { data: session } = useSession();
//   const [likes, setLikes] = useState(blog.likesCount);
//   const [error, setError] = useState('');
//   const [imageError, setImageError] = useState(false);

//   if (!blog.slug) {
//     return <div className="text-red-500">Error: Invalid blog data</div>;
//   }

//   const imageSrc = blog.thumbnail && !blog.thumbnail.startsWith('http') && !blog.thumbnail.startsWith('/')
//     ? `/${blog.thumbnail}`
//     : blog.thumbnail || '/default-image.jpg';

//   const handleLike = async () => {
//     if (!session) {
//       setError('Please log in to like this post');
//       return;
//     }

//     try {
//       const res = await fetch(`/api/blogs/${blog.slug}/like`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//       });
//       if (res.ok) {
//         setLikes(likes + 1);
//       } else {
//         const errorData = await res.json();
//         setError(errorData.error || 'Failed to like post');
//       }
//     } catch (err) {
//       console.error('Like fetch error:', err);
//       setError('Server error');
//     }
//   };

//   return (
//     <div className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow max-w-md mx-auto">
//       {blog.thumbnail && !imageError ? (
//         <Image
//           src={imageSrc}
//           alt={blog.title}
//           width={400}
//           height={200}
//           className="w-full h-48 object-cover rounded-t-lg"
//           onError={() => setImageError(true)}
//         />
//       ) : (
//         <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded-t-lg">
//           <span className="text-gray-500">No Image</span>
//         </div>
//       )}
//       <h2 className="text-2xl font-semibold text-gray-800 mt-4">{blog.title}</h2>
//       <p className="text-gray-600 mt-2">
//         {blog.content.length > 150 ? blog.content.slice(0, 150) + '...' : blog.content}
//       </p>
//       <div className="flex flex-wrap gap-2 mt-2">
//         {blog.tags.map((tag, index) => (
//           <span key={index} className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded">
//             {tag}
//           </span>
//         ))}
//       </div>
//       <p className="text-sm text-gray-500 mt-2">
//         By {blog.authorId?.name || 'Unknown Author'} | {new Date(blog.createdAt).toLocaleDateString()}
//       </p>
//       <div className="flex justify-between items-center mt-4">
//         <div className="flex items-center gap-4">
//           <button
//             onClick={handleLike}
//             className="flex items-center gap-1 text-gray-600 hover:text-blue-500"
//             disabled={!session}
//           >
//             <svg
//               className="w-5 h-5"
//               fill="currentColor"
//               viewBox="0 0 20 20"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933c-.8.733-1.6 1.4-2.8 1.4z" />
//             </svg>
//             {likes} Likes
//           </button>
//           <Link
//             href={`/blog/${blog.slug}`}
//             className="flex items-center gap-1 text-gray-600 hover:text-blue-500"
//           >
//             <svg
//               className="w-5 h-5"
//               fill="currentColor"
//               viewBox="0 0 20 20"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm3 2h10v2H5V7zm0 4h10v2H5v-2zm0 4h6v2H5v-2z" />
//             </svg>
//             {blog.commentsCount} Comments
//           </Link>
//         </div>
//         <Link
//           href={`/blog/${blog.slug}`}
//           className="text-blue-500 hover:underline"
//         >
//           Read More
//         </Link>
//       </div>
//       {error && <p className="text-red-500 mt-2">{error}</p>}
//     </div>
//   );
// }









'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
import { FaHeart, FaComment } from 'react-icons/fa';

export default function BlogCard({ blog }) {
  const { data: session } = useSession();
  const [likes, setLikes] = useState(blog.likesCount || 0);
  const [comments, setComments] = useState(blog.commentsCount || 0);
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!blog || !blog.slug) {
    return <div className="text-red-500 text-center">Error: Invalid blog data</div>;
  }

  const blogTitle = blog.title || 'Untitled Blog Post';
  const blogContent = blog.content || 'No content available.';
  const blogTags = blog.tags && Array.isArray(blog.tags) ? blog.tags : [];
  const authorName = blog.authorId?.name || 'Unknown Author';
  const formattedDate = blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : 'Date Unknown';

  const imageSrc = blog.thumbnail && !blog.thumbnail.startsWith('http') && !blog.thumbnail.startsWith('/')
    ? `/${blog.thumbnail}`
    : blog.thumbnail || '/default-image.jpg';

  const handleLike = async (e) => {
    e.preventDefault();
    if (!session) {
      setError('Please log in to like this post');
      return;
    }

    try {
      const res = await fetch(`/api/blogs/${blog.slug}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      if (res.ok) {
        setLikes(likes + 1);
        setError('');
      } else {
        const errorData = await res.json();
        setError(errorData.error || 'Failed to like post');
      }
    } catch (err) {
      console.error('Like fetch error:', err);
      setError('Server error');
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className="bg-[var(--card-background)] text-[var(--text)] border border-[var(--card-border)] rounded-2xl overflow-hidden flex flex-col h-full transition-shadow duration-300 hover:shadow-xl">
      <Link href={`/blog/${blog.slug}`}>
        <div className="relative">
          {blog.thumbnail && !imageError ? (
            <Image
              src={imageSrc}
              alt={blogTitle}
              width={600}
              height={300}
              className="w-full h-48 sm:h-56 object-cover transition-transform duration-300 hover:scale-105"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-48 sm:h-56 bg-[var(--card-border)] flex items-center justify-center">
              <span className="text-[var(--text)] opacity-60">No Image</span>
            </div>
          )}
          {/* Tags Section - Positioned as an overlay */}
          {blogTags.length > 0 && (
            <div className="absolute top-4 left-4 flex flex-wrap gap-1">
              {blogTags.slice(0, 3).map((tag, index) => (
                <span key={index} className="bg-[var(--accent)] text-white text-xs px-2 py-0.5 rounded-full backdrop-blur-sm bg-opacity-80">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-4 sm:p-6 flex flex-col justify-between flex-grow">
        <div className="flex-grow">
          <p className="text-xs text-[var(--text)] opacity-60 mb-1">
            By {authorName} | {formattedDate}
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[var(--text)] leading-tight mb-2">
            <Link href={`/blog/${blog.slug}`} className="hover:text-[var(--accent)] transition-colors line-clamp-2">
              {blogTitle}
            </Link>
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text)] opacity-80 line-clamp-3">
            {blogContent}
          </p>
        </div>
        
        <div className="mt-4 pt-4 border-t border-[var(--card-border)] flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className="flex items-center gap-1 text-[var(--text)] opacity-60 hover:text-[var(--accent)] transition-colors text-sm"
              disabled={!session}
            >
              <FaHeart className="w-4 h-4" />
              {likes}
            </button>
            <Link
              href={`/blog/${blog.slug}#comments`}
              className="flex items-center gap-1 text-[var(--text)] opacity-60 hover:text-[var(--accent)] transition-colors text-sm"
            >
              <FaComment className="w-4 h-4" />
              {comments}
            </Link>
          </div>
          <Link
            href={`/blog/${blog.slug}`}
            className="text-[var(--accent)] text-sm font-medium hover:underline flex items-center"
          >
            Read More
          </Link>
        </div>
      </div>

      {error && <p className="text-red-500 text-xs text-center mt-2">{error}</p>}
    </div>
  );
}