'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiArrowLeft } from 'react-icons/fi';

export default function Signup() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setSuccess('Signup successful! Redirecting to login...');
        setTimeout(() => router.push('/auth/login'), 2000);
      } else {
        const data = await res.json();
        setError(data.error || 'Signup failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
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
            <h1 className="text-3xl font-bold mb-2">Create Account</h1>
            <p className="opacity-90">Join us and start your journey</p>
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
                <FiUser style={{ color: 'var(--text)', opacity: 0.6 }} />
              </div>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Full Name"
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
                'Create Account'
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

          {success && (
            <div className="mt-4 p-3 rounded-lg" style={{
              backgroundColor: 'var(--card-background)',
              borderColor: '#22c55e',
              borderWidth: '1px',
              color: '#22c55e'
            }}>
              {success}
            </div>
          )}

          <div className="mt-6 text-center">
            <p style={{ color: 'var(--text)', opacity: 0.7 }}>
              Already have an account?{' '}
              <Link href="/auth/login" className="font-medium hover:underline" style={{ color: 'var(--accent)' }}>
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
