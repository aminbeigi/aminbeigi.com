import { Link, useSearchParams } from 'react-router-dom';
import Classic from './not-found-designs/Classic';
import Goose from './not-found-designs/Goose';
import Helpful from './not-found-designs/Helpful';

// Prototype: preview a design with ?design=1, 2 or 3. Delete once one is picked.
function NotFoundPage() {
  const [searchParams] = useSearchParams();
  const design = searchParams.get('design');
  if (design === '1') {
    return <Classic />;
  }
  if (design === '2') {
    return <Goose />;
  }
  if (design === '3') {
    return <Helpful />;
  }

  return (
    <div className="flex flex-col items-center justify-center pb-8">
      <h1 className="text-9xl font-bold text-primary-white tracking-tighter">
        404
      </h1>
      <p className="text-2xl text-text-grey mt-4">Page Not Found</p>
      <p className="text-text-grey mt-2">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 text-accent-purple hover:underline transition-colors"
      >
        &larr; Back to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
