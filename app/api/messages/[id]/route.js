import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Message from '@/models/Message';

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const message = await Message.findByIdAndDelete(params.id);
  if (!message) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(null, { status: 204 });
}