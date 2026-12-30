import { Link } from 'react-router-dom';

function Classic() {
  return (
    <div className="flex flex-col items-center py-16 text-center font-grotesk text-primary-white sm:py-24">
      <p className="text-[128px] leading-none font-semibold tracking-tighter text-violet-400 sm:text-[200px]">
        404
      </p>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-4xl">
        Page not found
      </h1>
      <p className="mt-3 max-w-sm text-lg leading-relaxed text-balance text-text-grey">
        This page doesn't exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-primary-white px-5 py-2 font-medium text-background-black transition-colors hover:bg-white"
        >
          Back to home
        </Link>
        <Link
          to="/blog"
          className="rounded-full border border-white/15 px-5 py-2 transition-colors hover:border-white/40"
        >
          Read the blog
        </Link>
      </div>
    </div>
  );
}

export default Classic;
