import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Analytics from '@/models/Analytics';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const analytics = await Analytics.find({});
  return new Response(JSON.stringify(analytics), { status: 200 });
}

export async function PUT(request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const { id, ...data } = await request.json();
  const analytic = await Analytics.findByIdAndUpdate(id, data, { new: true });
  if (!analytic) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(JSON.stringify(analytic), { status: 200 });
}