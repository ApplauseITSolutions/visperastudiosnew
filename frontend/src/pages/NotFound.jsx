import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center text-white px-4 text-center">
      <h1 className="text-8xl font-black text-[#fc8806] mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-6">Page Not Found</h2>
      <p className="text-white/60 max-w-md mb-8">
        The page you are looking for doesn't exist or has been moved.
      </p>
      <Link 
        to="/"
        className="px-8 py-3 bg-[#431C53] hover:bg-[#8E44AD] rounded-full text-sm font-bold uppercase tracking-wider transition-colors"
      >
        Go Back Home
      </Link>
    </div>
  );
}
