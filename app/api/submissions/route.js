import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import connectDB from '@/lib/db';
import Submission from '@/models/Submission';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get('userId');
  const status = searchParams.get('status');
  const type = searchParams.get('type');

  await connectDB();
  const query = {};
  if (userId) query.userId = userId;
  if (status) query.status = status;
  if (type) query.type = type.split(',');

  try {
    const submissions = await Submission.find(query).populate('userId', 'name');
    return new Response(JSON.stringify(submissions), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('GET submissions error:', error);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  await connectDB();
  let data;
  try {
    data = await request.json();
  } catch (error) {
    console.error('Invalid JSON:', error);
    return new Response(JSON.stringify({ error: 'Invalid request body' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  if (!data.type || !data.title) {
    return new Response(JSON.stringify({ error: 'Missing required fields: type and title' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  const submissionData = {
    userId: session.user.id,
    type: data.type,
    title: data.title,
    status: 'pending',
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  // Validate and assign fields based on submission type
  if (data.type === 'guest_blog' || data.type === 'suggestion') {
    if (!data.content) {
      return new Response(JSON.stringify({ error: `Content is required for ${data.type}` }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    submissionData.content = data.content;
  } else if (data.type === 'community_project') {
    if (!data.description) {
      return new Response(JSON.stringify({ error: 'Description is required for community_project' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    submissionData.description = data.description;
    submissionData.links = Array.isArray(data.links) ? data.links.filter(link => link) : [];
  } else if (data.type === 'resource') {
    if (!data.description || !data.url || !data.category) {
      return new Response(JSON.stringify({ error: 'Description, URL, and category are required for resource' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    submissionData.description = data.description;
    submissionData.url = data.url;
    submissionData.category = data.category;
  } else {
    return new Response(JSON.stringify({ error: 'Invalid submission type' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  try {
    const submission = new Submission(submissionData);
    await submission.save();
    return new Response(JSON.stringify(submission), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('POST submission error:', error);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}