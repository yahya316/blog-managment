import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const users = await User.find({});
  return new Response(JSON.stringify(users), { status: 200 });
}

export async function PUT(request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const { id, ...data } = await request.json();
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 10);
  }
  const user = await User.findByIdAndUpdate(id, data, { new: true });
  if (!user) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(JSON.stringify(user), { status: 200 });
}

export async function DELETE(request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const { id } = await request.json();
  const user = await User.findByIdAndDelete(id);
  if (!user) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(null, { status: 204 });
}