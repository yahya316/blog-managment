export default function NotFound() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <p>
        <a href="/" className="text-blue-500">Return to Home</a> or{' '}
        <a href="/auth/login" className="text-blue-500">Log in</a>
      </p>
    </div>
  );
}