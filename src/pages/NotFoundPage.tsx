import { Link } from 'react-router-dom';
import goose from '../assets/goose.png';

const LINK_CLASS_NAME =
  'underline decoration-white/25 underline-offset-4 hover:text-violet-400';

function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl py-12 font-grotesk text-primary-white sm:py-20">
      <div className="flex items-end gap-3 border-b border-white/15 sm:gap-6 sm:pl-6">
        {/* Flipped to face its speech bubble, with its feet on the line */}
        <img
          src={goose}
          alt="A goose"
          className="-mb-[3px] size-32 shrink-0 -scale-x-100 sm:-mb-[5px] sm:size-56"
        />
        <div className="mb-16 rounded-3xl rounded-bl-none bg-primary-white px-5 py-4 text-background-black sm:mb-28 sm:px-8 sm:py-6">
          <p className="text-2xl font-semibold tracking-tight sm:text-5xl">
            Honk. 404.
          </p>
        </div>
      </div>
      <h1 className="mt-8 text-3xl font-semibold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 text-lg leading-relaxed text-text-grey">
        The goose looked everywhere. This page doesn't exist or has been moved.
      </p>
      <div className="mt-6 flex gap-7 text-lg">
        <Link to="/" className={LINK_CLASS_NAME}>
          Back to home
        </Link>
        <Link to="/blog" className={LINK_CLASS_NAME}>
          Read the blog
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
