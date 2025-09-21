import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Newsletter from '@/models/Newsletter';

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const newsletter = await Newsletter.findByIdAndDelete(params.id);
  if (!newsletter) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(null, { status: 204 });
}