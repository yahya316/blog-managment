import { getServerSession } from 'next-auth/next';
import connectDB from '@/lib/db';
import Comment from '@/models/Comment';
import { authOptions } from '@/lib/auth';

export async function PUT(request, { params }) {
  const { id } = await params; // Await params
  console.log('API: Updating comment with id:', id);

  const session = await getServerSession(authOptions);
  await connectDB();

  try {
    const comment = await Comment.findById(id);
    if (!comment) {
      console.log('API: Comment not found for id:', id);
      return new Response('Not found', { status: 404 });
    }

    if (!session || (session.user.id !== comment.authorId.toString() && session.user.role !== 'admin')) {
      console.log('API: Unauthorized update attempt for comment:', id);
      return new Response('Unauthorized', { status: 401 });
    }

    const { status } = await request.json();
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      console.log('API: Invalid status:', status);
      return new Response('Invalid status', { status: 400 });
    }

    comment.status = status;
    await comment.save();
    console.log('API: Comment updated:', { id, status });
    return new Response(JSON.stringify(comment), { status: 200 });
  } catch (error) {
    console.error('API: Update comment error:', error.message);
    return new Response('Server error', { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = await params; // Await params
  console.log('API: Deleting comment with id:', id);

  const session = await getServerSession(authOptions);
  await connectDB();

  try {
    const comment = await Comment.findById(id);
    if (!comment) {
      console.log('API: Comment not found for id:', id);
      return new Response('Not found', { status: 404 });
    }

    if (!session || (session.user.id !== comment.authorId.toString() && session.user.role !== 'admin')) {
      console.log('API: Unauthorized delete attempt for comment:', id);
      return new Response('Unauthorized', { status: 401 });
    }

    await comment.deleteOne();
    console.log('API: Comment deleted:', id);
    return new Response('Deleted', { status: 200 });
  } catch (error) {
    console.error('API: Delete comment error:', error.message);
    return new Response('Server error', { status: 500 });
  }
}