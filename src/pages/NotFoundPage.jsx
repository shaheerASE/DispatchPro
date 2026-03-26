import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-bg-primary flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-8xl font-bold font-mono text-text-tertiary mb-4">404</h1>
      <h2 className="text-xl font-semibold text-text-primary mb-2">Page not found</h2>
      <p className="text-text-secondary mb-8 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard">
        <Button variant="primary">
          <ArrowLeft size={16} />
          Go to Dashboard
        </Button>
      </Link>
    </div>
  );
}
