import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Project from '@/models/Project';

export async function GET() {
  await connectDB();
  const projects = await Project.find({ status: 'approved' }).populate('authorId', 'name');
  return new Response(JSON.stringify(projects), { status: 200 });
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response('Unauthorized', { status: 401 });
  }

  await connectDB();
  const data = await request.json();
  const project = new Project({
    ...data,
    authorId: session.user.id,
    slug: data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  await project.save();
  return new Response(JSON.stringify(project), { status: 201 });
}