import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Blog from '@/models/Blog';

export async function POST(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  await connectDB();
  const { slug } = await params; // Await params to access slug

  try {
    const blog = await Blog.findOneAndUpdate(
      { slug },
      { $inc: { likesCount: 1 }, updatedAt: new Date() },
      { new: true }
    );
    if (!blog) {
      return new Response(JSON.stringify({ error: 'Blog not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(JSON.stringify(blog), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}