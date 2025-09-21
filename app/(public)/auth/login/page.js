'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react'; // Import the signIn function
import Link from 'next/link';
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi';

export default function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Use the signIn function provided by next-auth/react
      const result = await signIn('credentials', {
        redirect: false, // Prevents automatic redirect on successful login
        email: formData.email,
        password: formData.password,
      });

      // Handle the result from the signIn call
      if (result.ok) {
        // If login is successful, NextAuth will handle the redirect based on your authOptions
        // No manual redirect is needed here.
        // You can add logic here to redirect or perform other actions.
        router.push('/dashboard');
      } else {
        // Handle login failure
        setError(result.error || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      console.error(err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: 'var(--background)' }}>
      <div className="rounded-2xl shadow-xl overflow-hidden w-full max-w-md" style={{
        backgroundColor: 'var(--card-background)',
        color: 'var(--text)',
        borderColor: 'var(--card-border)'
      }}>
        <div className="relative h-48 flex items-center justify-center p-4" style={{ backgroundColor: 'var(--accent)' }}>
          <div className="text-center p-4" style={{ color: 'var(--card-background)' }}>
            <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
            <p className="opacity-90">Sign in to continue</p>
          </div>
          <Link
            href="/"
            className="absolute top-4 left-4 text-white bg-black bg-opacity-20 p-2 rounded-full hover:bg-opacity-30 transition-all"
          >
            <FiArrowLeft size={20} />
          </Link>
        </div>

        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiMail style={{ color: 'var(--text)', opacity: 0.6 }} />
              </div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Email Address"
                className="w-full pl-10 pr-4 py-3 rounded-lg focus:ring-2 focus:border-transparent transition-all"
                style={{
                  backgroundColor: 'var(--background)',
                  borderColor: 'var(--card-border)',
                  color: 'var(--text)',
                  outline: 'none',
                  borderWidth: '1px',
                  '--tw-ring-color': 'var(--accent)'
                }}
                required
              />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiLock style={{ color: 'var(--text)', opacity: 0.6 }} />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Password"
                className="w-full pl-10 pr-12 py-3 rounded-lg focus:ring-2 focus:border-transparent transition-all"
                style={{
                  backgroundColor: 'var(--background)',
                  borderColor: 'var(--card-border)',
                  color: 'var(--text)',
                  outline: 'none',
                  borderWidth: '1px',
                  '--tw-ring-color': 'var(--accent)'
                }}
                required
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
                style={{ color: 'var(--text)', opacity: 0.6 }}
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full text-white py-3 rounded-lg font-medium transition-all flex items-center justify-center"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--card-background)',
                opacity: isLoading ? 0.5 : 1
              }}
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2" style={{ borderColor: 'var(--card-background)' }}></div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-3 rounded-lg" style={{
              backgroundColor: 'var(--card-background)',
              borderColor: '#ef4444',
              borderWidth: '1px',
              color: '#ef4444'
            }}>
              {error}
            </div>
          )}

          <div className="mt-6 text-center">
            <p style={{ color: 'var(--text)', opacity: 0.7 }}>
              Don't have an account?{' '}
              <Link href="/auth/signup" className="font-medium hover:underline" style={{ color: 'var(--accent)' }}>
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
