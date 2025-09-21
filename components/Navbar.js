// 'use client';
// import Link from 'next/link';
// import { useSession, signOut } from 'next-auth/react';

// export default function Navbar() {
//   const { data: session } = useSession();

//   return (
//     <nav className="bg-gray-800 text-white p-4">
//       <div className="container mx-auto flex justify-between">
//         <div className="space-x-4">
//           <Link href="/" className="hover:underline">Home</Link>
//           <Link href="/portfolio" className="hover:underline">Portfolio</Link>
//           <Link href="/blog" className="hover:underline">Blog</Link>
//           <Link href="/about" className="hover:underline">About</Link>
//           <Link href="/contact" className="hover:underline">Contact</Link>
//           <Link href="/resources" className="hover:underline">Resources</Link>
//           <Link href="/submit" className="hover:underline">Submit</Link>
//         </div>
//         <div className="space-x-4">
//           {session ? (
//             <>
//               <Link href="/user" className="hover:underline">Dashboard</Link>
//               {session.user.role === 'admin' && <Link href="/admin" className="hover:underline">Admin</Link>}
//               <button onClick={() => signOut()} className="hover:underline">Logout</button>
//             </>
//           ) : (
//             <>
//               <Link href="/auth/login" className="hover:underline">Login</Link>
//               <Link href="/auth/signup" className="hover:underline">Sign Up</Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }




























'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri';
import { MdOutlineLightMode, MdOutlineDarkMode } from 'react-icons/md';

export default function Navbar() {
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [mounted, setMounted] = useState(false); // New state for hydration

  const menuRef = useRef(null);
  const megaMenuRef = useRef(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    setMounted(true); // Set to true after hydration
  }, []);

  useEffect(() => {
    // Close menus when clicking outside
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  const toggleMegaMenu = () => setIsMegaMenuOpen(!isMegaMenuOpen);
  const closeMegaMenu = () => setIsMegaMenuOpen(false);

  // Return a null or static version on the server to prevent hydration issues
  if (!mounted) {
    return null; // or a static component that doesn't rely on state
  }

  return (
    <nav className="bg-[var(--card-background)] text-[var(--text)] border-b border-[var(--card-border)] sticky top-0 z-50 transition-all duration-300 backdrop-blur-sm bg-opacity-95">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Brand Name */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-tight text-[var(--text)] transition-transform duration-200 hover:scale-105"
        >
          My Platform
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className="font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            href="/blog"
            className="font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
          >
            Blog
          </Link>

          {/* Mega Menu Button */}
          <div className="relative" ref={megaMenuRef}>
            <button
              onClick={toggleMegaMenu}
              className="font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200 flex items-center"
            >
              More
              <svg
                className={`h-4 w-4 ml-1 transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {isMegaMenuOpen && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 p-6 bg-[var(--card-background)] text-[var(--text)] shadow-xl rounded-lg border border-[var(--card-border)] w-80 backdrop-blur-md bg-opacity-80">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text)] opacity-60 uppercase tracking-wider mb-2">My Work</h3>
                    <Link
                      href="/portfolio"
                      className="block px-3 py-2 text-[var(--text)] hover:bg-[var(--card-border)] rounded-md transition-colors duration-200"
                      onClick={closeMegaMenu}
                    >
                      Portfolio
                    </Link>
                    <Link
                      href="/resources"
                      className="block px-3 py-2 text-[var(--text)] hover:bg-[var(--card-border)] rounded-md transition-colors duration-200"
                      onClick={closeMegaMenu}
                    >
                      Resources
                    </Link>
                    <Link
                      href="/submit"
                      className="block px-3 py-2 text-[var(--text)] hover:bg-[var(--card-border)] rounded-md transition-colors duration-200"
                      onClick={closeMegaMenu}
                    >
                      Submit
                    </Link>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[var(--text)] opacity-60 uppercase tracking-wider mb-2">Connect</h3>
                    <Link
                      href="/about"
                      className="block px-3 py-2 text-[var(--text)] hover:bg-[var(--card-border)] rounded-md transition-colors duration-200"
                      onClick={closeMegaMenu}
                    >
                      About
                    </Link>
                    <Link
                      href="/contact"
                      className="block px-3 py-2 text-[var(--text)] hover:bg-[var(--card-border)] rounded-md transition-colors duration-200"
                      onClick={closeMegaMenu}
                    >
                      Contact
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Conditional links for authenticated users */}
          {status === 'authenticated' && (
            <>
              <Link
                href="/user"
                className="font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
              >
                Dashboard
              </Link>
              {session?.user.role === 'admin' && (
                <Link
                  href="/admin"
                  className="font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  Admin
                </Link>
              )}
            </>
          )}

          {/* Auth & Theme Toggles */}
          <div className="flex items-center space-x-2">
            {status === 'authenticated' ? (
              <button
                onClick={() => signOut()}
                className="bg-[var(--accent)] hover:bg-opacity-80 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
              >
                Logout
              </button>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  href="/auth/signup"
                  className="bg-[var(--accent)] hover:bg-opacity-80 text-white font-semibold px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-lg"
                >
                  Sign Up
                </Link>
              </>
            )}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-[var(--text)] hover:bg-[var(--card-border)] transition-colors duration-200"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <MdOutlineLightMode size={24} /> : <MdOutlineDarkMode size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu & Theme Toggles */}
        <div className="md:hidden flex items-center space-x-2">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg text-[var(--text)] hover:bg-[var(--card-border)] transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <MdOutlineLightMode size={24} /> : <MdOutlineDarkMode size={24} />}
          </button>
          <button
            onClick={toggleMenu}
            className="p-2 rounded-lg text-[var(--text)] hover:bg-[var(--card-border)] transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <RiCloseLine size={24} /> : <RiMenu3Line size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Content */}
      <div
        ref={menuRef}
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-screen' : 'max-h-0'}`}
      >
        <div className="flex flex-col space-y-2 p-4 border-t border-[var(--card-border)]">
          <Link
            href="/"
            className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            href="/blog"
            className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
            onClick={closeMenu}
          >
            Blog
          </Link>
          <div className="border-t border-[var(--card-border)] my-2"></div>
          <p className="px-4 text-sm font-semibold text-[var(--text)] opacity-60 uppercase tracking-wider">More Links</p>
          <Link
            href="/portfolio"
            className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
            onClick={closeMenu}
          >
            Portfolio
          </Link>
          <Link
            href="/resources"
            className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
            onClick={closeMenu}
          >
            Resources
          </Link>
          <Link
            href="/submit"
            className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
            onClick={closeMenu}
          >
            Submit
          </Link>
          <Link
            href="/about"
            className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
            onClick={closeMenu}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
            onClick={closeMenu}
          >
            Contact
          </Link>

          {/* Conditional links for authenticated users */}
          {status === 'authenticated' && (
            <>
              <Link
                href="/user"
                className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
                onClick={closeMenu}
              >
                Dashboard
              </Link>
              {session?.user.role === 'admin' && (
                <Link
                  href="/admin"
                  className="px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
                  onClick={closeMenu}
                >
                  Admin
                </Link>
              )}
            </>
          )}

          <div className="border-t border-[var(--card-border)] my-2"></div>
          {status === 'authenticated' ? (
            <button
              onClick={() => { signOut(); closeMenu(); }}
              className="w-full text-left px-4 py-2 font-medium text-[var(--accent)] hover:text-opacity-80 rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="w-full text-left px-4 py-2 font-medium text-[var(--text)] hover:text-[var(--accent)] rounded-lg transition-colors duration-200 hover:bg-[var(--card-border)]"
                onClick={closeMenu}
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="w-full px-4 py-2 font-medium bg-[var(--accent)] hover:bg-opacity-80 text-white rounded-lg transition-all duration-200 text-center"
                onClick={closeMenu}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}