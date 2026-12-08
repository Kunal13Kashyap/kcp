import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 text-center">
      <p className="eyebrow text-accent">Error 404</p>
      <h1 className="mt-6 font-display text-display-xl font-extrabold text-paper">PAGE NOT FOUND</h1>
      <p className="mt-4 max-w-md text-paper/60">The page you are looking for doesn&apos;t exist or has been moved.</p>
      <Link to="/" className="btn-primary mt-10">
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>
    </div>
  );
}
