import connectDB from '@/lib/db';
import Newsletter from '@/models/Newsletter';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const newsletters = await Newsletter.find({});
  return new Response(JSON.stringify(newsletters), { status: 200 });
}

export async function POST(request) {
  await connectDB();
  const { email } = await request.json();
  const newsletter = new Newsletter({
    email,
    createdAt: new Date(),
  });
  try {
    await newsletter.save();
    return new Response(JSON.stringify(newsletter), { status: 201 });
  } catch (error) {
    if (error.code === 11000) {
      return new Response('Email already subscribed', { status: 400 });
    }
    return new Response('Server error', { status: 500 });
  }
}

export async function PUT(request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const { id, ...data } = await request.json();
  const newsletter = await Newsletter.findByIdAndUpdate(id, data, { new: true });
  if (!newsletter) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(JSON.stringify(newsletter), { status: 200 });
}

export async function DELETE(request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const { id } = await request.json();
  const newsletter = await Newsletter.findByIdAndDelete(id);
  if (!newsletter) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(null, { status: 204 });
}