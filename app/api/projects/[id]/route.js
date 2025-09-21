import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Project from '@/models/Project';

export async function GET(request, { params }) {
  await connectDB();
  const project = await Project.findById(params.id).populate('authorId', 'name');
  if (!project || project.status !== 'approved') {
    return new Response('Not found', { status: 404 });
  }
  return new Response(JSON.stringify(project), { status: 200 });
}

export async function PUT(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const data = await request.json();
  const project = await Project.findByIdAndUpdate(
    params.id,
    { ...data, updatedAt: new Date() },
    { new: true }
  );
  if (!project) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(JSON.stringify(project), { status: 200 });
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const project = await Project.findByIdAndDelete(params.id);
  if (!project) {
    return new Response('Not found', { status: 404 });
  }
  return new Response(null, { status: 204 });
}