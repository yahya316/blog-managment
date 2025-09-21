'use client';
import { useSearchParams } from 'next/navigation';

export default function AuthError() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Authentication Error</h1>
      <p className="text-red-500">
        {error || 'An unknown error occurred during authentication.'}
      </p>
      <p className="mt-4">
        <a href="/auth/login" className="text-blue-500 hover:underline">Return to Login</a>
      </p>
      <p>
        <a href="/" className="text-blue-500 hover:underline">Go to Homepage</a>
      </p>
    </div>
  );
}