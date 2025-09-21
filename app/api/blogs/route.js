import connectDB from '@/lib/db';
import Blog from '@/models/Blog';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { generateUniqueSlug } from '@/lib/slugify';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const featured = searchParams.get('featured');
  const isGuestPost = searchParams.get('isGuestPost');
  const limit = parseInt(searchParams.get('limit')) || 0;

  await connectDB();

  try {
    // Build query object
    const query = {};
    
    if (status) query.status = status;
    
    if (featured !== null) {
      if (featured === 'true') {
        query.featured = true;
      } else if (featured === 'false') {
        query.$or = [
          { featured: false },
          { featured: { $exists: false } }
        ];
      }
    }
    
    if (isGuestPost !== null) {
      query.isGuestPost = isGuestPost === 'true';
    }
    
    let blogsQuery = Blog.find(query).populate('authorId', 'name');
    
    blogsQuery = blogsQuery.sort({ createdAt: -1 });
    
    if (limit > 0) {
      blogsQuery = blogsQuery.limit(limit);
    }
    
    const blogs = await blogsQuery.lean();
    
    const serializedBlogs = blogs.map(blog => ({
      ...blog,
      _id: blog._id.toString(),
      authorId: blog.authorId ? { 
        _id: blog.authorId._id.toString(), 
        name: blog.authorId.name 
      } : null,
      thumbnail: blog.thumbnail && !blog.thumbnail.startsWith('http') && !blog.thumbnail.startsWith('/')
        ? `/${blog.thumbnail}`
        : blog.thumbnail || '/default-image.jpg',
    }));
    
    return new Response(JSON.stringify(serializedBlogs), { 
      status: 200, 
      headers: { 'Content-Type': 'application/json' } 
    });
  } catch (error) {
    console.error('API: GET blogs error:', error.message);
    return new Response(JSON.stringify({ 
      error: 'Server error', 
      details: error.message 
    }), { 
      status: 500, 
      headers: { 'Content-Type': 'application/json' } 
    });
  }
}


// export async function GET(request) {
//     const { searchParams } = new URL(request.url);
//     const status = searchParams.get('status');
//     const featured = searchParams.get('featured');
//     const isGuestPost = searchParams.get('isGuestPost');
//     const limit = parseInt(searchParams.get('limit')) || 0;

//     // Check if the request is from an authenticated admin
//     const session = await getServerSession(authOptions);
//     const isAdmin = session && session.user.role === 'admin';

//     await connectDB();

//     try {
//         const query = {};

//         // If not an admin, restrict the query to only approved blogs
//         if (!isAdmin) {
//             query.status = 'approved';
//         } else {
//             // For admins, apply the status filter only if it's explicitly provided
//             if (status) {
//                 query.status = status;
//             }
//         }

//         if (featured !== null) {
//             if (featured === 'true') {
//                 query.featured = true;
//             } else if (featured === 'false') {
//                 query.$or = [{
//                     featured: false
//                 }, {
//                     featured: {
//                         $exists: false
//                     }
//                 }];
//             }
//         }

//         if (isGuestPost !== null) {
//             query.isGuestPost = isGuestPost === 'true';
//         }

//         let blogsQuery = Blog.find(query).populate('authorId', 'name');
//         blogsQuery = blogsQuery.sort({
//             createdAt: -1
//         });

//         if (limit > 0) {
//             blogsQuery = blogsQuery.limit(limit);
//         }

//         const blogs = await blogsQuery.lean();

//         const serializedBlogs = blogs.map(blog => ({
//             ...blog,
//             _id: blog._id.toString(),
//             authorId: blog.authorId ? {
//                 _id: blog.authorId._id.toString(),
//                 name: blog.authorId.name
//             } : null,
//             thumbnail: blog.thumbnail && !blog.thumbnail.startsWith('http') && !blog.thumbnail.startsWith('/') ?
//                 `/${blog.thumbnail}` :
//                 blog.thumbnail || '/default-image.jpg',
//         }));

//         return new Response(JSON.stringify({ blogs: serializedBlogs }), {
//             status: 200,
//             headers: {
//                 'Content-Type': 'application/json'
//             }
//         });
//     } catch (error) {
//         return new Response(JSON.stringify({
//             error: 'Server error',
//             details: error.message
//         }), {
//             status: 500,
//             headers: {
//                 'Content-Type': 'application/json'
//             }
//         });
//     }
// }



// export async function GET(request) {
//     const { searchParams } = new URL(request.url);
//     const status = searchParams.get('status');
//     const featured = searchParams.get('featured');
//     const isGuestPost = searchParams.get('isGuestPost');
//     const limit = parseInt(searchParams.get('limit')) || 0;

//     const session = await getServerSession(authOptions);
//     const isAdmin = session && session.user.role === 'admin';

//     await connectDB();

//     try {
//         const query = {};

//         // Apply a status filter if one is provided in the URL.
//         // This is the main point of flexibility for both public and admin pages.
//         if (status) {
//             // Admins can request "all" blogs, which means no status filter is applied.
//             if (isAdmin && status === 'all') {
//                 // Do nothing to the query object, allowing all statuses to be fetched.
//             } else {
//                 // For all other cases (public users or admins requesting a specific status),
//                 // apply the status filter.
//                 query.status = status;
//             }
//         } else {
//             // If no status is provided, default to only fetching 'approved' blogs for everyone.
//             // This maintains your previous public-facing functionality.
//             query.status = 'approved';
//         }

//         if (featured !== null) {
//             if (featured === 'true') {
//                 query.featured = true;
//             } else if (featured === 'false') {
//                 query.$or = [{
//                     featured: false
//                 }, {
//                     featured: {
//                         $exists: false
//                     }
//                 }];
//             }
//         }

//         if (isGuestPost !== null) {
//             query.isGuestPost = isGuestPost === 'true';
//         }

//         let blogsQuery = Blog.find(query).populate('authorId', 'name');
//         blogsQuery = blogsQuery.sort({
//             createdAt: -1
//         });

//         if (limit > 0) {
//             blogsQuery = blogsQuery.limit(limit);
//         }

//         const blogs = await blogsQuery.lean();

//         const serializedBlogs = blogs.map(blog => ({
//             ...blog,
//             _id: blog._id.toString(),
//             authorId: blog.authorId ? {
//                 _id: blog.authorId._id.toString(),
//                 name: blog.authorId.name
//             } : null,
//             thumbnail: blog.thumbnail && !blog.thumbnail.startsWith('http') && !blog.thumbnail.startsWith('/') ?
//                 `/${blog.thumbnail}` :
//                 blog.thumbnail || '/default-image.jpg',
//         }));

//         return new Response(JSON.stringify({ blogs: serializedBlogs }), {
//             status: 200,
//             headers: {
//                 'Content-Type': 'application/json'
//             }
//         });
//     } catch (error) {
//         return new Response(JSON.stringify({
//             error: 'Server error',
//             details: error.message
//         }), {
//             status: 500,
//             headers: {
//                 'Content-Type': 'application/json'
//             }
//         });
//     }
// }

export async function POST(request) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    console.log('API: Unauthorized blog creation attempt');
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  await connectDB();

  try {
    const data = await request.json();
    if (!['pending', 'approved', 'rejected'].includes(data.status)) {
      console.log('API: Invalid status:', data.status);
      return new Response(JSON.stringify({ error: 'Invalid status' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }
    const blog = new Blog({
      ...data,
      slug: generateUniqueSlug(data.title),
      authorId: session.user.id,
    });
    await blog.save();
    const serializedBlog = {
      ...blog.toObject(),
      _id: blog._id.toString(),
      authorId: { _id: session.user.id, name: session.user.name },
    };
    console.log('API: Blog created:', serializedBlog);
    return new Response(JSON.stringify(serializedBlog), { status: 201, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('API: POST blog error:', error.message);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}