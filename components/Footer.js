// // components/Footer.js
// 'use client';
// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import { FaTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';

// export default function Footer() {
//   const currentYear = new Date().getFullYear();
//   const [mounted, setMounted] = useState(false);

//   // State for the newsletter form
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   // Handle newsletter form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage('Subscribing...');
//     try {
//       const res = await fetch('/api/newsletter', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email }),
//       });
//       if (res.ok) {
//         setMessage('Subscribed successfully!');
//         setEmail('');
//       } else {
//         const errorData = await res.json();
//         setMessage(`Error: ${errorData.message || 'Something went wrong.'}`);
//       }
//     } catch (error) {
//       setMessage('Network error. Please try again.');
//     }
//   };

//   if (!mounted) {
//     return null;
//   }

//   return (
//     <footer className="bg-[var(--card-background)] text-[var(--text)] border-t border-[var(--card-border)] py-2 md:py-4">
//       <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
//         {/* Brand & About Section */}
//         <div className="md:col-span-2">
//           <Link href="/" className="text-2xl font-bold tracking-tight text-[var(--text)]">
//             My Platform
//           </Link>
//           <p className="mt-3 text-xs max-w-sm opacity-80">
//             Join our community to explore insightful blogs, share your ideas, and connect with creators.
//           </p>
//           <div className="mt-4 flex space-x-3">
//             <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-[var(--text)] opacity-60 hover:text-[var(--accent)] transition-colors duration-200">
//               <FaTwitter size={20} />
//             </a>
//             <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[var(--text)] opacity-60 hover:text-[var(--accent)] transition-colors duration-200">
//               <FaFacebookF size={20} />
//             </a>
//             <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[var(--text)] opacity-60 hover:text-[var(--accent)] transition-colors duration-200">
//               <FaLinkedinIn size={20} />
//             </a>
//           </div>
//         </div>

//         {/* Quick Links Section */}
//         <div>
//           <h3 className="text-base font-semibold mb-3 text-[var(--text)]">Quick Links</h3>
//           <ul className="space-y-2">
//             <li>
//               <Link href="/blog" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
//                 Blog
//               </Link>
//             </li>
//             <li>
//               <Link href="/submit" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
//                 Submit
//               </Link>
//             </li>
//             <li>
//               <Link href="/about" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
//                 About
//               </Link>
//             </li>
//             <li>
//               <Link href="/contact" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
//                 Contact
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Newsletter Signup Section */}
//         <div>
//           <h3 className="text-base font-semibold mb-3 text-[var(--text)]">Stay Updated</h3>
//           <p className="text-xs mb-3 opacity-80">
//             Subscribe to our newsletter for the latest articles and updates.
//           </p>
//           <form onSubmit={handleSubmit} className="flex flex-col items-center gap-2">
//             <input
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="Enter your email"
//               className="border border-[var(--text)] border-opacity-30 p-2 rounded w-full bg-[var(--card-background)] text-[var(--text)] text-xs"
//               required
//             />
//             <button
//               type="submit"
//               className="bg-[var(--accent)] text-white p-2 rounded hover:bg-opacity-90 transition-colors duration-200 w-full text-xs"
//             >
//               Subscribe
//             </button>
//           </form>
//           {message && <p className="mt-2 text-xs text-[var(--text)]">{message}</p>}
//         </div>
//       </div>
          
//       {/* Copyright */}
//       <div className="mt-8 text-center text-xs text-[var(--text)] opacity-60 pt-2 border-t border-[var(--card-border)] mx-4">
//         <p>&copy; {currentYear} My Platform. All rights reserved.</p>
//       </div>
//     </footer>
//   );
// }











// components/Footer.js
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaTwitter, FaFacebookF, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [mounted, setMounted] = useState(false);

  // State for the newsletter form
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle newsletter form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('Subscribing...');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setMessage('Subscribed successfully!');
        setEmail('');
      } else {
        const errorData = await res.json();
        setMessage(`Error: ${errorData.message || 'Something went wrong.'}`);
      }
    } catch (error) {
      setMessage('Network error. Please try again.');
    }
  };

  if (!mounted) {
    return null;
  }

  return (
    <footer className="bg-[var(--card-background)] text-[var(--text)] border-t border-[var(--card-border)] py-2 md:py-4">
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-4 gap-8 md:gap-12">
        {/* Brand & About Section */}
        <div className="lg:col-span-1">
          <Link href="/" className="text-2xl font-bold tracking-tight text-[var(--text)]">
            My Platform
          </Link>
          <p className="mt-3 text-xs max-w-sm opacity-80">
            Join our community to explore insightful blogs, share your ideas, and connect with creators.
          </p>
          <div className="mt-4 flex space-x-3">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="text-[var(--text)] opacity-60 hover:text-[var(--accent)] transition-colors duration-200">
              <FaTwitter size={20} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[var(--text)] opacity-60 hover:text-[var(--accent)] transition-colors duration-200">
              <FaFacebookF size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-[var(--text)] opacity-60 hover:text-[var(--accent)] transition-colors duration-200">
              <FaLinkedinIn size={20} />
            </a>
          </div>
        </div>

        {/* Links Container: Quick Links and Legal & Support */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 col-span-1 lg:col-span-2 gap-8 md:gap-12">
          {/* Quick Links Section */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-[var(--text)]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/submit" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
                  Submit
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Legal & Support Section */}
          <div>
            <h3 className="text-base font-semibold mb-3 text-[var(--text)]">Legal & Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-xs hover:text-[var(--accent)] transition-colors duration-200 opacity-80 hover:opacity-100">
                  Support
                </Link>
              </li>
            </ul>
          </div>
        </div>
          
        {/* Newsletter Signup Section */}
        <div>
          <h3 className="text-base font-semibold mb-3 text-[var(--text)]">Stay Updated</h3>
          <p className="text-xs mb-3 opacity-80">
            Subscribe to our newsletter for the latest articles and updates.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col items-center gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="border border-[var(--text)] border-opacity-30 p-2 rounded w-full bg-[var(--card-background)] text-[var(--text)] text-xs"
              required
            />
            <button
              type="submit"
              className="bg-[var(--accent)] text-white p-2 rounded hover:bg-opacity-90 transition-colors duration-200 w-full text-xs"
            >
              Subscribe
            </button>
          </form>
          {message && <p className="mt-2 text-xs text-[var(--text)]">{message}</p>}
        </div>
      </div>
          
      {/* Copyright */}
      <div className="mt-8 text-center text-xs text-[var(--text)] opacity-60 pt-2 border-t border-[var(--card-border)] mx-4">
        <p>&copy; {currentYear} My Platform. All rights reserved.</p>
      </div>
    </footer>
  );
}