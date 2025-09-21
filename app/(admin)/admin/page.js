import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { redirect } from 'next/navigation';
import connectDB from '@/lib/db';
import Project from '@/models/Project';
import Blog from '@/models/Blog';
import Submission from '@/models/Submission';
import Message from '@/models/Message';
import Comment from '@/models/Comment';
import User from '@/models/User';
import Analytics from '@/models/Analytics';
import Newsletter from '@/models/Newsletter';
import Link from 'next/link';

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    redirect('/auth/login');
  }

  await connectDB();
  const projectCount = await Project.countDocuments();
  const blogCount = await Blog.countDocuments();
  const guestBlogCount = await Submission.countDocuments({ type: 'guest_blog' });
  const resourceCount = await Submission.countDocuments({ type: { $in: ['resource', 'community_project', 'suggestion'] } });
  const messageCount = await Message.countDocuments();
  const commentCount = await Comment.countDocuments();
  const userCount = await User.countDocuments();
  const analyticsCount = await Analytics.countDocuments();
  const newsletterCount = await Newsletter.countDocuments();

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Link href="/admin/projects" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Projects</h2>
          <p className="text-2xl font-bold text-blue-500">{projectCount}</p>
        </Link>
        <Link href="/admin/blogs" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Blogs</h2>
          <p className="text-2xl font-bold text-blue-500">{blogCount}</p>
        </Link>
        <Link href="/admin/submissions" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Guest Blog Submissions</h2>
          <p className="text-2xl font-bold text-blue-500">{guestBlogCount}</p>
        </Link>
        <Link href="/admin/resources" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Resources & Suggestions</h2>
          <p className="text-2xl font-bold text-blue-500">{resourceCount}</p>
        </Link>
        <Link href="/admin/comments" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Comments</h2>
          <p className="text-2xl font-bold text-blue-500">{commentCount}</p>
        </Link>
        <Link href="/admin/messages" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Messages</h2>
          <p className="text-2xl font-bold text-blue-500">{messageCount}</p>
        </Link>
        <Link href="/admin/users" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Users</h2>
          <p className="text-2xl font-bold text-blue-500">{userCount}</p>
        </Link>
        <Link href="/admin/analytics" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Analytics</h2>
          <p className="text-2xl font-bold text-blue-500">{analyticsCount}</p>
        </Link>
        <Link href="/admin/newsletter" className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition-shadow">
          <h2 className="text-xl font-semibold text-gray-800">Newsletter</h2>
          <p className="text-2xl font-bold text-blue-500">{newsletterCount}</p>
        </Link>
      </div>
    </div>
  );
}