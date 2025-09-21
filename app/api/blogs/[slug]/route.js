import connectDB from '@/lib/db';
import Blog from '@/models/Blog';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/auth';
import { generateUniqueSlug } from '@/lib/slugify';



// export async function PUT(request, { params }) {
//     const { slug } = params;
//     console.log('API: Updating blog with slug:', slug);

//     if (!slug) {
//         console.error('API: Slug is undefined');
//         return new Response(JSON.stringify({ error: 'Invalid slug' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
//     }

//     const session = await getServerSession(authOptions);
//     if (!session || session.user.role !== 'admin') {
//         console.log('API: Unauthorized update attempt for slug:', slug);
//         return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
//     }

//     await connectDB();

//     try {
//         const updateData = await request.json();

//         delete updateData.createdAt;
//         delete updateData.updatedAt;
//         delete updateData._id;

//         const { title, content, tags, status, thumbnail } = updateData;
        
//         if (!['pending', 'approved', 'rejected'].includes(status)) {
//             console.log('API: Invalid status:', status);
//             return new Response(JSON.stringify({ error: 'Invalid status' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
//         }
        
//         const blog = await Blog.findOne({ slug });
//         if (!blog) {
//             console.log('API: Blog not found for slug:', slug);
//             return new Response(JSON.stringify({ error: 'Blog not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
//         }
        
//         blog.title = title;
//         blog.content = content;
//         blog.tags = tags;
//         blog.status = status;
//         blog.thumbnail = thumbnail || blog.thumbnail;
        
//         if (blog.title !== title) {
//             blog.slug = generateUniqueSlug(title);
//         }

//         await blog.save();

//         const serializedBlog = {
//             ...blog.toObject(),
//             _id: blog._id.toString(),
//             authorId: blog.authorId ? { _id: blog.authorId.toString(), name: session.user.name } : null,
//         };

//         console.log('API: Blog updated:', serializedBlog);
//         return new Response(JSON.stringify(serializedBlog), { status: 200, headers: { 'Content-Type': 'application/json' } });
//     } catch (error) {
//         console.error('API: Update blog error:', error.message);
//         return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
//     }
// }



export async function GET(request, { params }) {
  const { slug } = await params;
  console.log('API: Fetching blog with slug:', slug);

  if (!slug) {
    console.error('API: Slug is undefined');
    return new Response(JSON.stringify({ error: 'Invalid slug' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  await connectDB();

  try {
    const blog = await Blog.findOne({ slug }).populate('authorId', 'name').lean();
    if (!blog) {
      console.log('API: Blog not found for slug:', slug);
      return new Response(JSON.stringify({ error: 'Blog not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }
    const serializedBlog = {
      ...blog,
      _id: blog._id.toString(),
      authorId: blog.authorId ? { _id: blog.authorId._id.toString(), name: blog.authorId.name } : null,
      thumbnail: blog.thumbnail && !blog.thumbnail.startsWith('http') && !blog.thumbnail.startsWith('/')
        ? `/${blog.thumbnail}`
        : blog.thumbnail || '/default-image.jpg',
    };
    console.log('API: Blog data:', serializedBlog);
    return new Response(JSON.stringify(serializedBlog), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (error) {
    console.error('API: GET blog error:', error.message);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}


export async function PUT(request, { params }) {
    try {
        const { slug } = params;
        console.log('API: Updating blog with slug:', slug);

        // 1. Validate slug
        if (!slug) {
            console.error('API: Slug is undefined');
            return new Response(JSON.stringify({ error: 'Invalid slug' }), { status: 400 });
        }

        // 2. Check for user authentication and authorization
        const session = await getServerSession(authOptions);
        if (!session || session.user.role !== 'admin') {
            console.log('API: Unauthorized update attempt for slug:', slug);
            return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
        }

        // 3. Connect to the database
        await connectDB();

        // 4. Get the request body
        const updateData = await request.json();

        // CRITICAL FIX: Explicitly remove createdAt and updatedAt to avoid validation errors
        // Mongoose will handle these fields automatically based on your schema
        delete updateData.createdAt;
        delete updateData.updatedAt;

        // 5. Find the blog post by its slug
        const blog = await Blog.findOne({ slug });
        if (!blog) {
            console.log('API: Blog not found for slug:', slug);
            return new Response(JSON.stringify({ error: 'Blog not found' }), { status: 404 });
        }

        // 6. Update the blog document using findOneAndUpdate
        // This is a more direct and efficient way to update the document
        const updatedBlog = await Blog.findOneAndUpdate(
            { slug: slug },
            {
                ...updateData,
                slug: updateData.title ? await generateUniqueSlug(updateData.title) : slug,
            },
            { new: true, runValidators: true }
        );

        if (!updatedBlog) {
            return new Response(JSON.stringify({ error: 'Blog not found after update' }), { status: 404 });
        }

        // 7. Return the serialized and updated blog document
        const serializedBlog = updatedBlog.toObject();
        serializedBlog._id = serializedBlog._id.toString();
        serializedBlog.authorId = serializedBlog.authorId ? { _id: serializedBlog.authorId.toString() } : null;

        console.log('API: Blog updated:', serializedBlog.slug);
        return new Response(JSON.stringify(serializedBlog), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
        });

    } catch (error) {
        console.error('API: Update blog error:', error.message);
        return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500 });
    }
}

export async function DELETE(request, { params }) {
  const { slug } = await params;
  console.log('API: Deleting blog with slug:', slug);

  if (!slug) {
    console.error('API: Slug is undefined');
    return new Response(JSON.stringify({ error: 'Invalid slug' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== 'admin') {
    console.log('API: Unauthorized delete attempt for slug:', slug);
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  await connectDB();

  try {
    const blog = await Blog.findOne({ slug });
    if (!blog) {
      console.log('API: Blog not found for slug:', slug);
      return new Response(JSON.stringify({ error: 'Blog not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
    }
    await blog.deleteOne();
    console.log('API: Blog deleted:', slug);
    return new Response('Deleted', { status: 200 });
  } catch (error) {
    console.error('API: Delete blog error:', error.message);
    return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}






// export async function PUT(request, { params }) {
//   const { slug } = await params;
//   console.log('API: Updating blog with slug:', slug);

//   if (!slug) {
//     console.error('API: Slug is undefined');
//     return new Response(JSON.stringify({ error: 'Invalid slug' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
//   }

//   const session = await getServerSession(authOptions);
//   if (!session || session.user.role !== 'admin') {
//     console.log('API: Unauthorized update attempt for slug:', slug);
//     return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
//   }

//   await connectDB();

//   try {
//     const { title, content, tags, status, thumbnail } = await request.json();
//     if (!['pending', 'approved', 'rejected'].includes(status)) {
//       console.log('API: Invalid status:', status);
//       return new Response(JSON.stringify({ error: 'Invalid status' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
//     }
//     const blog = await Blog.findOne({ slug });
//     if (!blog) {
//       console.log('API: Blog not found for slug:', slug);
//       return new Response(JSON.stringify({ error: 'Blog not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
//     }
//     blog.title = title;
//     blog.content = content;
//     blog.tags = tags;
//     blog.status = status;
//     blog.thumbnail = thumbnail || blog.thumbnail;
//     blog.slug = generateUniqueSlug(title); // Update slug if title changes
//     blog.updatedAt = new Date();
//     await blog.save();
//     const serializedBlog = {
//       ...blog.toObject(),
//       _id: blog._id.toString(),
//       authorId: { _id: blog.authorId.toString(), name: session.user.name },
//     };
//     console.log('API: Blog updated:', serializedBlog);
//     return new Response(JSON.stringify(serializedBlog), { status: 200, headers: { 'Content-Type': 'application/json' } });
//   } catch (error) {
//     console.error('API: Update blog error:', error.message);
//     return new Response(JSON.stringify({ error: 'Server error', details: error.message }), { status: 500, headers: { 'Content-Type': 'application/json' } });
//   }
// }