import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import User from '@/models/User';

export async function GET() {
  try {
    // Attempt to connect to the database.
    await connectDB();

    // Fetch all documents from the User collection.
    // The `.select('-password')` part ensures that sensitive password hashes are not sent in the response.
    const users = await User.find().select('-password');

    // Return a success message and the user data.
    return NextResponse.json({
      message: `Successfully connected and fetched data from the "users" collection.`,
      userCount: users.length,
      users: users
    });
  } catch (error) {
    console.error('Database operation failed:', error);
    return NextResponse.json({ error: 'Database operation failed.' }, { status: 500 });
  }
}
