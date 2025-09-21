import connectDB from '@/lib/db';
import Message from '@/models/Message';

export async function POST(request) {
  await connectDB();
  const data = await request.json();
  const message = new Message({
    ...data,
    createdAt: new Date(),
  });
  await message.save();
  return new Response(JSON.stringify(message), { status: 201 });
}