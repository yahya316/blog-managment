import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Submission from '@/models/Submission';
import Blog from '@/models/Blog';
import { generateUniqueSlug } from '@/lib/slugify';

export async function GET(request, { params }) {
  await connectDB();
  const { id } = await params;
  try {
    const submission = await Submission.findById(id).populate('userId', 'name');
    if (!submission) {
      return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }
    if (submission.status !== 'approved' && submission.type !== 'suggestion') {
      const session = await getServerSession(authOptions);
      if (!session || (session.user.id !== submission.userId.toString() && session.user.role !== 'admin')) {
        return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
      }
    }
    return new Response(JSON.stringify(submission), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('GET submission error:', error);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}

export async function PUT(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  await connectDB();
  const { id } = await params;
  let data;
  try {
    data = await request.json();
  } catch (error) {
    console.error('Invalid JSON:', error);
    return new Response(JSON.stringify({ error: 'Invalid request body' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  try {
    const submissionData = { updatedAt: new Date() };
    if (data.status) submissionData.status = data.status;
    if (data.type) submissionData.type = data.type;
    if (data.title) submissionData.title = data.title;
    if (data.type === 'guest_blog' || data.type === 'suggestion') {
      submissionData.content = data.content || '';
    } else if (data.type === 'community_project') {
      submissionData.description = data.description || '';
      submissionData.links = Array.isArray(data.links) ? data.links.filter(link => link) : [];
    } else if (data.type === 'resource') {
      submissionData.description = data.description || '';
      submissionData.url = data.url || '';
      submissionData.category = data.category || '';
    }
    if (data.type === 'guest_blog' && data.thumbnail) {
      submissionData.thumbnail = data.thumbnail;
    }

    const submission = await Submission.findByIdAndUpdate(id, submissionData, { new: true });
    if (!submission) {
      return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }

    // If guest_blog is approved, create a Blog entry
    if (submissionData.type === 'guest_blog' && submissionData.status === 'approved') {
      const slug = await generateUniqueSlug(submission.title);
      await Blog.create({
        title: submission.title,
        slug,
        content: submission.content,
        authorId: submission.userId,
        isGuestPost: true,
        status: 'approved',
        thumbnail: submission.thumbnail || '/img.jpg',
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    return new Response(JSON.stringify(submission), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('PUT submission error:', error);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}

export async function DELETE(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  await connectDB();
  const { id } = await params;
  try {
    const submission = await Submission.findByIdAndDelete(id);
    if (!submission) {
      return new Response(JSON.stringify({ error: 'Not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error('DELETE submission error:', error);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}