import { getServerSession } from 'next-auth/next';
import connectDB from '@/lib/db';
import mongoose from 'mongoose';
import { authOptions } from '@/lib/auth';

const CommentSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['blog'] },
  blogSlug: { type: String, required: true },
  content: { type: String, required: true },
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
});

const Comment = mongoose.models.Comment || mongoose.model('Comment', CommentSchema);

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  const blogSlug = searchParams.get('blogSlug');
  const status = searchParams.get('status');
  const authorId = searchParams.get('authorId');

  await connectDB();
  const query = {};
  if (type) query.type = type;
  if (blogSlug) query.blogSlug = blogSlug;
  if (status) query.status = status;
  if (authorId) query.authorId = authorId;

  try {
    const comments = await Comment.find(query).populate('authorId', 'name').lean();
    const serializedComments = comments.map(comment => ({
      ...comment,
      _id: comment._id.toString(),
      authorId: comment.authorId ? { _id: comment.authorId._id.toString(), name: comment.authorId.name } : null,
    }));
    console.log('API: Comments fetched:', serializedComments.length);
    return new Response(JSON.stringify(serializedComments), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('API: GET comments error:', error.message);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    console.log('API: Unauthorized comment creation attempt');
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  await connectDB();

  try {
    const data = await request.json();
    if (!data.type || !data.blogSlug || !data.content) {
      console.log('API: Missing required fields for comment');
      return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    const comment = new Comment({
      type: data.type,
      blogSlug: data.blogSlug,
      content: data.content,
      authorId: session.user.id,
      status: 'pending',
    });
    await comment.save();
    console.log('API: Comment created:', { _id: comment._id.toString(), blogSlug: data.blogSlug, content: data.content });
    return new Response(JSON.stringify({
      ...comment.toObject(),
      _id: comment._id.toString(),
      authorId: { _id: session.user.id, name: session.user.name },
    }), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('API: POST comment error:', error.message);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}