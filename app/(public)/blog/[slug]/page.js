import connectDB from '@/lib/db';
import Blog from '@/models/Blog';
import Comment from '@/models/Comment';
import Image from 'next/image';
import Link from 'next/link';
import CommentSection from '@/components/CommentSection';
// Import React Icons
import { FaFacebook, FaTwitter, FaLinkedin } from 'react-icons/fa';
import { BiSolidUser, BiSolidCalendar, BiSolidMessageAlt } from 'react-icons/bi';
import { IoIosArrowBack } from 'react-icons/io';
import { MdErrorOutline, MdSearchOff } from 'react-icons/md';
import { FaRegNewspaper } from 'react-icons/fa6';


export default async function BlogDetail({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  if (!slug) {
    return (
      <div className="container mx-auto px-4 py-8 text-center min-h-screen flex items-center justify-center">
        <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-6 max-w-sm mx-auto">
          <div className="text-5xl mb-4 text-[var(--accent)]">
            <FaRegNewspaper className="mx-auto" />
          </div>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-2">Invalid Blog URL</h2>
          <p className="text-[var(--text)] opacity-70 mb-4">No slug provided</p>
          <Link
            href="/blog"
            className="inline-block px-4 py-2 bg-[var(--accent)] text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  await connectDB();

  let blog;
  try {
    blog = await Blog.findOne({ slug }).populate('authorId', 'name').lean();
    if (!blog) {
      return (
        <div className="container mx-auto px-4 py-8 text-center min-h-screen flex items-center justify-center">
          <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-6 max-w-sm mx-auto">
            <div className="text-5xl mb-4 text-[var(--accent)]">
              <MdSearchOff className="mx-auto" />
            </div>
            <h2 className="text-xl font-semibold text-[var(--text)] mb-2">Blog Not Found</h2>
            <p className="text-[var(--text)] opacity-70 mb-4">No blog found for slug: {slug}</p>
            <Link
              href="/blog"
              className="inline-block px-4 py-2 bg-[var(--accent)] text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              Back to Blogs
            </Link>
          </div>
        </div>
      );
    }
    blog._id = blog._id.toString();
    blog.authorId = blog.authorId ? { _id: blog.authorId._id.toString(), name: blog.authorId.name } : null;
    if (blog.thumbnail && !blog.thumbnail.startsWith('http') && !blog.thumbnail.startsWith('/')) {
      blog.thumbnail = `/${blog.thumbnail}`;
    }
  } catch (error) {
    return (
      <div className="container mx-auto px-4 py-8 text-center min-h-screen flex items-center justify-center">
        <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-6 max-w-sm mx-auto">
          <div className="text-5xl mb-4 text-[var(--accent)]">
            <MdErrorOutline className="mx-auto" />
          </div>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-2">Error Loading Blog</h2>
          <p className="text-[var(--text)] opacity-70 mb-4">An unexpected error occurred. Please try again.</p>
          <Link
            href="/blog"
            className="inline-block px-4 py-2 bg-[var(--accent)] text-white rounded-lg hover:opacity-90 transition-opacity"
          >
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  let comments;
  try {
    comments = await Comment.find({ type: 'blog', blogSlug: slug, status: 'approved' })
      .populate('authorId', 'name')
      .sort({ createdAt: -1 })
      .lean();
    comments = comments.map(comment => ({
      ...comment,
      _id: comment._id.toString(),
      authorId: comment.authorId ? { _id: comment.authorId._id.toString(), name: comment.authorId.name } : null,
    }));
  } catch (error) {
    comments = [];
  }

  const imageSrc = blog.thumbnail || '/default-image.jpg';

  return (
    <div className="container mx-auto px-2 py-6 md:px-4 md:py-10 max-w-5xl">
      {/* Back Button */}
      <div className="mb-6">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm font-medium text-[var(--text)] opacity-70 hover:text-[var(--accent)] transition-colors"
        >
          <IoIosArrowBack className="w-4 h-4 mr-1" />
          Back to Blogs
        </Link>
      </div>

      <article className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-2xl overflow-hidden shadow-lg">
        {/* Featured Image */}
        {blog.thumbnail ? (
          <div className="relative h-56 md:h-80 w-full overflow-hidden">
            <Image
              src={imageSrc}
              alt={blog.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        ) : (
          <div className="w-full h-56 md:h-80 bg-gradient-to-r from-[var(--accent)]/20 to-[var(--card-border)] flex items-center justify-center">
            <span className="text-[var(--text)] opacity-40 text-lg">No Image</span>
          </div>
        )}

        {/* Article Content and Meta */}
        <div className="p-4 md:p-8 lg:p-12">
          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 md:gap-2 mb-4">
              {blog.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-[var(--accent)] bg-opacity-10 text-[var(--text)] text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border border-[var(--accent)] border-opacity-20"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[var(--text)] mb-3 leading-tight">
            {blog.title}
          </h1>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-x-4 md:gap-x-6 gap-y-2 mb-6 text-xs sm:text-sm text-[var(--text)] opacity-70 border-b border-[var(--card-border)] pb-3">
            <div className="flex items-center">
              <BiSolidUser className="w-4 h-4 mr-1 text-[var(--accent)]" />
              <span>{blog.authorId?.name || 'Unknown Author'}</span>
            </div>
            <div className="flex items-center">
              <BiSolidCalendar className="w-4 h-4 mr-1 text-[var(--accent)]" />
              <span>
                {new Date(blog.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
            <div className="flex items-center">
              <BiSolidMessageAlt className="w-4 h-4 mr-1 text-[var(--accent)]" />
              <span className="text-xs sm:text-sm">{comments.length} Comments</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="prose max-w-none text-[var(--text)] mb-8 md:mb-10 leading-relaxed text-sm sm:text-base">
            <div dangerouslySetInnerHTML={{ __html: blog.content }} />
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-3 pt-4 border-t border-[var(--card-border)]">
            <span className="text-sm font-semibold text-[var(--text)] opacity-70">Share:</span>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`http://localhost:3000/blog/${blog.slug}`)}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[var(--background)] hover:bg-[var(--accent)] hover:text-white transition-colors">
              <FaFacebook className="w-5 h-5" />
            </a>
            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`http://localhost:3000/blog/${blog.slug}`)}&text=${encodeURIComponent(blog.title)}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[var(--background)] hover:bg-[var(--accent)] hover:text-white transition-colors">
              <FaTwitter className="w-5 h-5" />
            </a>
            <a href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(`http://localhost:3000/blog/${blog.slug}`)}&title=${encodeURIComponent(blog.title)}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-[var(--background)] hover:bg-[var(--accent)] hover:text-white transition-colors">
              <FaLinkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </article>

      {/* Comments Section */}
      <div className="mt-8 md:mt-10 lg:mt-12">
        <CommentSection blog={blog} comments={comments} slug={slug} />
      </div>
    </div>
  );
}