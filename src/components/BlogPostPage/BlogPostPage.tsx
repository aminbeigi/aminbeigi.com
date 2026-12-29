import ReactMarkdown from 'react-markdown';
import hljs from 'highlight.js/lib/core';
import typescript from 'highlight.js/lib/languages/typescript';
import python from 'highlight.js/lib/languages/python';
import 'highlight.js/styles/github-dark.css';
import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { findPostBySlug, getReadingTime } from '../../blog-utils';

function BlogPostPage() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug?: string }>();

  useEffect(() => {
    hljs.registerLanguage('typescript', typescript);
    hljs.registerLanguage('python', python);
  }, []);

  const blogPost = slug ? findPostBySlug(slug) : null;

  useEffect(() => {
    if (!slug || !blogPost) {
      navigate('/blog', { replace: true });
    }
  }, [slug, blogPost, navigate]);

  useEffect(() => {
    if (blogPost) {
      hljs.highlightAll();
    }
  }, [blogPost]);

  if (!blogPost) {
    return null;
  }

  const readingTime = getReadingTime(blogPost.content);

  return (
    <article
      className="mx-auto max-w-2xl py-4 font-grotesk text-primary-white"
      id="post-page"
    >
      <header>
        <h1 className="text-3xl leading-[1.12] font-semibold tracking-tight text-balance sm:text-[42px]">
          {blogPost.title}
        </h1>
        <p className="mt-4 text-text-grey">
          {blogPost.created_date}, {readingTime} min read
        </p>
      </header>

      <div className="blog-post-prose prose prose-lg mt-10 max-w-none leading-relaxed prose-invert prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-primary-white prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-[26px] prose-a:text-primary-white prose-a:decoration-violet-400 prose-a:decoration-2 prose-a:underline-offset-4 hover:prose-a:text-violet-400 prose-li:marker:text-text-grey">
        <ReactMarkdown>{blogPost.content}</ReactMarkdown>
      </div>

      <footer className="mt-14 border-t border-white/10 pt-6">
        <Link
          to="/blog"
          className="text-text-grey underline decoration-white/25 underline-offset-4 hover:text-violet-400"
        >
          All posts
        </Link>
      </footer>
    </article>
  );
}

export default BlogPostPage;
