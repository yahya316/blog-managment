import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Like from '@/models/Like';
import Blog from '@/models/Blog';
import Project from '@/models/Project';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');

  await connectDB();
  const query = {};
  if (userId) query.userId = userId;

  const likes = await Like.find(query);
  return new Response(JSON.stringify(likes), { status: 200 });
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  await connectDB();
  const { type, targetId } = await request.json();

  const existingLike = await Like.findOne({
    userId: session?.user?.id || null,
    guestIP: !session ? request.headers.get('x-forwarded-for') : null,
    type,
    targetId,
  });

  if (existingLike) {
    await Like.findByIdAndDelete(existingLike._id);
    const Model = type === 'blog' ? Blog : Project;
    await Model.findByIdAndUpdate(targetId, { $inc: { likesCount: -1 } });
    return new Response(JSON.stringify({ liked: false }), { status: 200 });
  }

  const like = new Like({
    userId: session?.user?.id || null,
    guestIP: !session ? request.headers.get('x-forwarded-for') : null,
    type,
    targetId,
    createdAt: new Date(),
  });
  await like.save();

  const Model = type === 'blog' ? Blog : Project;
  await Model.findByIdAndUpdate(targetId, { $inc: { likesCount: 1 } });

  return new Response(JSON.stringify({ liked: true }), { status: 201 });
}