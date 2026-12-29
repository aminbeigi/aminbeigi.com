import { Link } from 'react-router-dom';
import { TBlogPost } from '../../types';
import { getBlogPosts, getReadingTime } from '../../blog-utils';

const EXCERPT_MAX_LENGTH = 150;

interface TPostProps {
  created_date: string;
  title: string;
  slug: string;
  content: string;
}

function stripMarkdown(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^#{1,6}\s.*$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\n+/g, ' ')
    .trim();
}

function getExcerpt(content: string): string {
  const stripped = stripMarkdown(content);
  if (stripped.length <= EXCERPT_MAX_LENGTH) {
    return stripped;
  }
  // Cut at the end of a word, without any punctuation left hanging
  return (
    stripped.slice(0, EXCERPT_MAX_LENGTH).replace(/[\s,;:.]+\S*$/, '') + '...'
  );
}

function Post({ created_date, title, slug, content }: TPostProps) {
  const readingTime = getReadingTime(content);
  const excerpt = getExcerpt(content);

  return (
    <li className="group relative grid gap-x-12 gap-y-1 border-b border-white/10 py-6 lg:grid-cols-[1fr_auto]">
      <h2 className="text-xl font-medium group-hover:text-violet-400 sm:text-2xl">
        {/* The ::after covers the whole row, so all of it can be clicked */}
        <Link to={`/blog/${slug}`} className="after:absolute after:inset-0">
          {title}
        </Link>
      </h2>
      <p className="text-text-grey lg:pt-1">
        {created_date} &middot; {readingTime} min read
      </p>
      <p className="max-w-2xl leading-relaxed text-text-grey">{excerpt}</p>
    </li>
  );
}

function BlogIndexPage() {
  const blogPosts = getBlogPosts();

  return (
    <div className="pt-4 pb-8 font-grotesk text-primary-white">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Blog
      </h1>
      <ul className="mt-8 border-t border-white/10">
        {blogPosts.map((blogPost: TBlogPost) => (
          <Post
            key={blogPost.id}
            title={blogPost.title}
            created_date={blogPost.created_date}
            slug={blogPost.slug}
            content={blogPost.content}
          />
        ))}
      </ul>
    </div>
  );
}

export default BlogIndexPage;
