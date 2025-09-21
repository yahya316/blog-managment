// // app/page.js
// 'use client';
// import { useEffect, useState } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// import NewsletterForm from '@/components/NewsletterForm';
// import Header from '@/components/Header';
// import { FiArrowRight, FiCalendar, FiUser } from 'react-icons/fi';

// export default function Home() {
//   const [blogs, setBlogs] = useState([]);
//   const [guestBlogs, setGuestBlogs] = useState([]);
//   const [featuredBlog, setFeaturedBlog] = useState(null);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         setLoading(true);
        
//         // Fetch featured blog (limit to 1)
//         const featuredResponse = await fetch('/api/blogs?status=approved&featured=true&limit=1');
//         if (featuredResponse.ok) {
//           const featuredData = await featuredResponse.json();
//           if (featuredData.length > 0) {
//             setFeaturedBlog(featuredData[0]);
//           }
//         }

//         // Fetch regular blogs (approved, not guest posts, limit to 6)
//         const blogsResponse = await fetch('/api/blogs?status=approved&isGuestPost=false&limit=6');
//         if (blogsResponse.ok) {
//           const blogsData = await blogsResponse.json();
          
//           // Filter out the featured blog if it exists to avoid duplication
//           const nonFeaturedBlogs = featuredBlog 
//             ? blogsData.filter(blog => blog._id !== featuredBlog._id)
//             : blogsData;
            
//           setBlogs(nonFeaturedBlogs);
//         } else {
//           throw new Error('Failed to fetch blogs');
//         }

//         // Fetch approved guest blogs (limit to 3)
//         const guestResponse = await fetch('/api/blogs?status=approved&isGuestPost=true&limit=3');
//         if (guestResponse.ok) {
//           const guestData = await guestResponse.json();
//           setGuestBlogs(guestData);
//         }
//       } catch (err) {
//         console.error('Home: Fetch error:', err);
//         setError('Failed to fetch content');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex flex-col">
//         <Header />
//         <main className="container mx-auto p-4 pt-8 flex-grow flex items-center justify-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--accent)]"></div>
//         </main>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen flex flex-col">
//       <Header />
//       <main className="container mx-auto px-3 sm:px-4 pt-6 sm:pt-8 flex-grow">
//         <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center">Explore Our Content</h1>
        
//         {error && <p className="text-red-500 mb-4 text-center text-sm sm:text-base">{error}</p>}
        
//         {/* Featured Blog Section */}
//         {featuredBlog && (
//           <section className="mb-8 sm:mb-12">
//             <div className="flex items-center mb-3 sm:mb-4">
//               <h2 className="text-xl sm:text-2xl font-semibold">Featured Blog</h2>
//             </div>
            
//             <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
//               <Link href={`/blog/${featuredBlog.slug}`}>
//                 <div className="md:flex">
//                   {featuredBlog.thumbnail && (
//                     <div className="md:w-1/2 h-48 sm:h-64 md:h-auto relative">
//                       <Image
//                         src={featuredBlog.thumbnail}
//                         alt={featuredBlog.title}
//                         fill
//                         className="object-cover"
//                       />
//                     </div>
//                   )}
//                   <div className={`p-4 sm:p-6 ${featuredBlog.thumbnail ? 'md:w-2/2' : 'w-full'}`}>
//                     <div className="bg-[var(--accent)] text-white text-xs font-medium px-2 py-1 rounded-full inline-block mb-2 sm:mb-3">
//                       Featured
//                     </div>
//                     <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">{featuredBlog.title}</h3>
//                     <p className="text-[var(--text)] opacity-80 text-sm sm:text-base mb-3 sm:mb-4 line-clamp-3">
//                       {featuredBlog.content.slice(0, 150)}...
//                     </p>
                    
//                     <div className="flex items-center text-xs sm:text-sm text-[var(--text)] opacity-70 mb-3 sm:mb-4">
//                       <FiUser className="mr-1" size={12} />
//                       <span className="mr-3 sm:mr-4">By {featuredBlog.authorId?.name || 'Unknown'}</span>
//                       <FiCalendar className="mr-1" size={12} />
//                       <span>{new Date(featuredBlog.createdAt).toLocaleDateString()}</span>
//                     </div>
                    
//                     <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
//                       {featuredBlog.tags.slice(0, 3).map((tag, index) => (
//                         <span 
//                           key={index} 
//                           className="bg-[var(--accent)] bg-opacity-10 text-[var(--text)] text-xs px-2 py-1 rounded-full"
//                         >
//                           #{tag}
//                         </span>
//                       ))}
//                     </div>
                    
//                     <div className="flex items-center text-[var(--accent)] font-medium text-sm sm:text-base">
//                       <span>Read More</span>
//                       <FiArrowRight className="ml-1" size={14} />
//                     </div>
//                   </div>
//                 </div>
//               </Link>
//             </div>
//           </section>
//         )}
        
//         {/* Regular Blogs Section */}
//         <section className="mb-8 sm:mb-12">
//           <div className="flex items-center justify-between mb-4 sm:mb-6">
//             <h2 className="text-xl sm:text-2xl font-semibold">Latest Blogs</h2>
//             <Link 
//               href="/blog" 
//               className="flex items-center text-[var(--accent)] hover:underline text-sm sm:text-base"
//             >
//               View More
//               <FiArrowRight className="ml-1" size={16} />
//             </Link>
//           </div>
//           {blogs.length === 0 ? (
//             <p className="text-center text-[var(--text)] opacity-70 py-6 sm:py-8 text-sm sm:text-base">No blogs available yet.</p>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
//               {blogs.slice(0, 6).map((blog) => (
//                 <BlogCard key={blog._id} blog={blog} />
//               ))}
//             </div>
//           )}
//         </section>
        
//         {/* Guest Blogs Section */}
//         <section className="mb-8 sm:mb-12">
//           <div className="flex items-center justify-between mb-4 sm:mb-6">
//             <h2 className="text-xl sm:text-2xl font-semibold">Guest Blogs</h2>
//             <Link 
//               href="/blog?filter=guest" 
//               className="flex items-center text-[var(--accent)] hover:underline text-sm sm:text-base"
//             >
//               View More
//               <FiArrowRight className="ml-1" size={16} />
//             </Link>
//           </div>
//           {guestBlogs.length === 0 ? (
//             <p className="text-center text-[var(--text)] opacity-70 py-6 sm:py-8 text-sm sm:text-base">No guest blogs available yet.</p>
//           ) : (
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
//               {guestBlogs.slice(0, 3).map((blog) => (
//                 <BlogCard 
//                   key={blog._id} 
//                   blog={blog} 
//                   isGuest={true}
//                 />
//               ))}
//             </div>
//           )}
//         </section>
        
//         {/* Newsletter Section */}
//         <section id="newsletter" className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-md">
//           <NewsletterForm />
//         </section>
//       </main>
//     </div>
//   );
// }

// // Blog Card Component for reusability
// function BlogCard({ blog, isGuest = false }) {
//   return (
//     <Link href={`/blog/${blog.slug}`}>
//       <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 h-full flex flex-col">
//         {blog.thumbnail && (
//           <div className="relative h-40 sm:h-48 w-full">
//             <Image
//               src={blog.thumbnail}
//               alt={blog.title}
//               fill
//               className="object-cover"
//             />
//           </div>
//         )}
//         <div className="p-3 sm:p-4 flex-grow">
//           <h3 className="text-base sm:text-lg font-semibold mb-2 line-clamp-2">{blog.title}</h3>
//           <p className="text-[var(--text)] opacity-80 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-3">
//             {blog.content.slice(0, 100)}...
//           </p>
//           <div className="mt-auto">
//             <p className="text-xs sm:text-sm text-[var(--text)] opacity-70">
//               By {isGuest ? (blog.authorId?.name || 'Guest Author') : (blog.authorId?.name || 'Unknown')}
//             </p>
//             {blog.tags && blog.tags.length > 0 && (
//               <div className="flex flex-wrap gap-1 mt-2">
//                 {blog.tags.slice(0, 2).map((tag, index) => (
//                   <span 
//                     key={index} 
//                     className="text-xs bg-[var(--card-border)] px-2 py-1 rounded"
//                   >
//                     #{tag}
//                   </span>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// }









// app/page.js
'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import NewsletterForm from '@/components/NewsletterForm';
import Header from '@/components/Header';
import { FiArrowRight, FiCalendar, FiUser, FiTwitter, FiLinkedin, FiGlobe, FiBook } from 'react-icons/fi';

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [guestBlogs, setGuestBlogs] = useState([]);
  const [featuredBlog, setFeaturedBlog] = useState(null);
  const [topAuthors, setTopAuthors] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if device is mobile
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch featured blog
        const featuredResponse = await fetch('/api/blogs?status=approved&featured=true&limit=1');
        if (featuredResponse.ok) {
          const featuredData = await featuredResponse.json();
          if (featuredData.length > 0) {
            setFeaturedBlog(featuredData[0]);
          }
        }

        // Fetch regular blogs
        const blogsResponse = await fetch('/api/blogs?status=approved&isGuestPost=false&limit=20');
        if (blogsResponse.ok) {
          const blogsData = await blogsResponse.json();
          const nonFeaturedBlogs = featuredBlog 
            ? blogsData.filter(blog => blog._id !== featuredBlog._id)
            : blogsData;
            
          setBlogs(nonFeaturedBlogs);
          
          // Calculate top authors from all blogs
          const authorStats = {};
          
          // Process all blogs to count author posts
          blogsData.forEach(blog => {
            if (blog.authorId && blog.authorId._id) {
              const authorId = blog.authorId._id;
              if (!authorStats[authorId]) {
                authorStats[authorId] = {
                  id: authorId,
                  name: blog.authorId.name || 'Unknown Author',
                  postCount: 0,
                  avatar: blog.authorId.avatar,
                  bio: blog.authorId.bio,
                  socialLinks: blog.authorId.socialLinks
                };
              }
              authorStats[authorId].postCount += 1;
            }
          });
          
          // Convert to array and sort by post count
          const authorsArray = Object.values(authorStats);
          authorsArray.sort((a, b) => b.postCount - a.postCount);
          
          // Take top 3 authors
          setTopAuthors(authorsArray.slice(0, 3));
        } else {
          throw new Error('Failed to fetch blogs');
        }

        // Fetch approved guest blogs
        const guestResponse = await fetch('/api/blogs?status=approved&isGuestPost=true&limit=3');
        if (guestResponse.ok) {
          const guestData = await guestResponse.json();
          setGuestBlogs(guestData);
        }
      } catch (err) {
        console.error('Home: Fetch error:', err);
        setError('Failed to fetch content');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="container mx-auto p-4 pt-8 flex-grow flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--accent)]"></div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="container mx-auto px-3 sm:px-4 pt-6 sm:pt-8 flex-grow">
        <h1 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 text-center">Explore Our Content</h1>
        
        {error && <p className="text-red-500 mb-4 text-center text-sm sm:text-base">{error}</p>}
        
        {/* Featured Blog Section */}
        {featuredBlog && (
          <section className="mb-8 sm:mb-12">
            <div className="flex items-center mb-3 sm:mb-4">
              <h2 className="text-xl sm:text-2xl font-semibold">Featured Blog</h2>
            </div>
            
            <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <Link href={`/blog/${featuredBlog.slug}`}>
                <div className="md:flex">
                  {featuredBlog.thumbnail && (
                    <div className="md:w-1/2 h-48 sm:h-64 md:h-auto relative">
                      <Image
                        src={featuredBlog.thumbnail}
                        alt={featuredBlog.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className={`p-4 sm:p-6 ${featuredBlog.thumbnail ? 'md:w-2/2' : 'w-full'}`}>
                    <div className="bg-[var(--accent)] text-white text-xs font-medium px-2 py-1 rounded-full inline-block mb-2 sm:mb-3">
                      Featured
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">{featuredBlog.title}</h3>
                    <p className="text-[var(--text)] opacity-80 text-sm sm:text-base mb-3 sm:mb-4 line-clamp-3">
                      {featuredBlog.content.slice(0, 150)}...
                    </p>
                    
                    <div className="flex items-center text-xs sm:text-sm text-[var(--text)] opacity-70 mb-3 sm:mb-4">
                      <FiUser className="mr-1" size={12} />
                      <span className="mr-3 sm:mr-4">By {featuredBlog.authorId?.name || 'Unknown'}</span>
                      <FiCalendar className="mr-1" size={12} />
                      <span>{new Date(featuredBlog.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                      {featuredBlog.tags.slice(0, 3).map((tag, index) => (
                        <span 
                          key={index} 
                          className="bg-[var(--accent)] bg-opacity-10 text-[var(--text)] text-xs px-2 py-1 rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center text-[var(--accent)] font-medium text-sm sm:text-base">
                      <span>Read More</span>
                      <FiArrowRight className="ml-1" size={14} />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </section>
        )}
        
        {/* Regular Blogs Section */}
        <section className="mb-8 sm:mb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold">Latest Blogs</h2>
            <Link 
              href="/blog" 
              className="flex items-center text-[var(--accent)] hover:underline text-sm sm:text-base"
            >
              View More
              <FiArrowRight className="ml-1" size={16} />
            </Link>
          </div>
          {blogs.length === 0 ? (
            <p className="text-center text-[var(--text)] opacity-70 py-6 sm:py-8 text-sm sm:text-base">No blogs available yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {blogs.slice(0, isMobile ? 3 : 6).map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
            </div>
          )}
        </section>
        
        {/* Guest Blogs Section */}
        <section className="mb-8 sm:mb-12">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold">Guest Blogs</h2>
            <Link 
              href="/blog?filter=guest" 
              className="flex items-center text-[var(--accent)] hover:underline text-sm sm:text-base"
            >
              View More
              <FiArrowRight className="ml-1" size={16} />
            </Link>
          </div>
          {guestBlogs.length === 0 ? (
            <p className="text-center text-[var(--text)] opacity-70 py-6 sm:py-8 text-sm sm:text-base">No guest blogs available yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {guestBlogs.slice(0, isMobile ? 1 : 3).map((blog) => (
                <BlogCard 
                  key={blog._id} 
                  blog={blog} 
                  isGuest={true}
                />
              ))}
            </div>
          )}
        </section>
        
        {/* Top Authors Section */}
        {topAuthors.length > 0 && (
          <section className="mb-8 sm:mb-12">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-xl sm:text-2xl font-semibold">Meet Our Top Authors</h2>
              <Link 
                href="/authors" 
                className="flex items-center text-[var(--accent)] hover:underline text-sm sm:text-base"
              >
                View All
                <FiArrowRight className="ml-1" size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {topAuthors.map((author) => (
                <AuthorCard key={author.id} author={author} />
              ))}
            </div>
          </section>
        )}
        
        {/* Newsletter Section */}
        <section id="newsletter" className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-xl p-4 sm:p-6 mb-6 sm:mb-8 shadow-md">
          <NewsletterForm />
        </section>
      </main>
    </div>
  );
}

// Blog Card Component
function BlogCard({ blog, isGuest = false }) {
  return (
    <Link href={`/blog/${blog.slug}`}>
      <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 h-full flex flex-col">
        {blog.thumbnail && (
          <div className="relative h-40 sm:h-48 w-full">
            <Image
              src={blog.thumbnail}
              alt={blog.title}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="p-3 sm:p-4 flex-grow">
          <h3 className="text-base sm:text-lg font-semibold mb-2 line-clamp-2">{blog.title}</h3>
          <p className="text-[var(--text)] opacity-80 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-3">
            {blog.content.slice(0, 100)}...
          </p>
          <div className="mt-auto">
            <p className="text-xs sm:text-sm text-[var(--text)] opacity-70">
              By {isGuest ? (blog.authorId?.name || 'Guest Author') : (blog.authorId?.name || 'Unknown')}
            </p>
            {blog.tags && blog.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {blog.tags.slice(0, 2).map((tag, index) => (
                  <span 
                    key={index} 
                    className="text-xs bg-[var(--card-border)] px-2 py-1 rounded"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}

// Author Card Component
function AuthorCard({ author }) {
  return (
    <div className="bg-[var(--card-background)] border border-[var(--card-border)] rounded-lg p-4 sm:p-6 flex flex-col items-center text-center hover:shadow-lg transition-all duration-200">
      <div className="relative w-20 h-20 mb-4 rounded-full overflow-hidden border-2 border-[var(--accent)]">
        {author.avatar ? (
          <Image
            src={author.avatar}
            alt={author.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full bg-[var(--accent)] flex items-center justify-center">
            <FiUser className="text-white" size={32} />
          </div>
        )}
      </div>
      
      <h3 className="text-lg font-semibold mb-1">{author.name}</h3>
      
      <div className="flex items-center text-sm text-[var(--text)] opacity-70 mb-3">
        <FiBook className="mr-1" size={14} />
        <span>{author.postCount} {author.postCount === 1 ? 'Post' : 'Posts'}</span>
      </div>
      
      {author.bio && (
        <p className="text-sm text-[var(--text)] opacity-80 mb-4 line-clamp-3">
          {author.bio.length > 100 ? `${author.bio.substring(0, 100)}...` : author.bio}
        </p>
      )}
      
      <div className="flex space-x-3 mt-auto">
        {author.socialLinks?.twitter && (
          <a 
            href={author.socialLinks.twitter} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[var(--text)] opacity-70 hover:text-[var(--accent)] hover:opacity-100 transition-colors"
            aria-label={`Follow ${author.name} on Twitter`}
          >
            <FiTwitter size={18} />
          </a>
        )}
        
        {author.socialLinks?.linkedin && (
          <a 
            href={author.socialLinks.linkedin} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[var(--text)] opacity-70 hover:text-[var(--accent)] hover:opacity-100 transition-colors"
            aria-label={`Connect with ${author.name} on LinkedIn`}
          >
            <FiLinkedin size={18} />
          </a>
        )}
        
        {author.socialLinks?.website && (
          <a 
            href={author.socialLinks.website} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[var(--text)] opacity-70 hover:text-[var(--accent)] hover:opacity-100 transition-colors"
            aria-label={`Visit ${author.name}'s website`}
          >
            <FiGlobe size={18} />
          </a>
        )}
      </div>
    </div>
  );
}