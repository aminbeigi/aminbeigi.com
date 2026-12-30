import { Link, useLocation } from 'react-router-dom';
import { getBlogPosts } from '../../blog-utils';

const RECENT_POST_COUNT = 3;

function Helpful() {
  const { pathname } = useLocation();
  const recentPosts = getBlogPosts().slice(0, RECENT_POST_COUNT);

  return (
    <div className="grid gap-x-16 gap-y-14 py-8 font-grotesk text-primary-white sm:py-16 lg:grid-cols-2">
      <div>
        <p className="text-2xl font-medium text-violet-400">404</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-text-grey">
          There's nothing at{' '}
          <span className="break-all text-primary-white">{pathname}</span>. It
          may have been moved, or the link may be wrong.
        </p>
        <Link
          to="/"
          className="mt-8 inline-block rounded-full bg-primary-white px-5 py-2 font-medium text-background-black transition-colors hover:bg-white"
        >
          Back to home
        </Link>
      </div>

      <section>
        <h2 className="border-b border-white/10 pb-3 text-text-grey">
          Recent posts
        </h2>
        <ul>
          {recentPosts.map(({ slug, title, created_date }) => (
            <li
              key={slug}
              className="group relative border-b border-white/10 py-4"
            >
              {/* The ::after covers the whole row, so all of it can be clicked */}
              <Link
                to={`/blog/${slug}`}
                className="text-lg font-medium group-hover:text-violet-400 after:absolute after:inset-0"
              >
                {title}
              </Link>
              <p className="mt-0.5 text-sm text-text-grey">{created_date}</p>
            </li>
          ))}
        </ul>
        <Link
          to="/blog"
          className="mt-5 inline-block text-text-grey underline decoration-white/25 underline-offset-4 hover:text-violet-400"
        >
          All posts
        </Link>
      </section>
    </div>
  );
}

export default Helpful;
