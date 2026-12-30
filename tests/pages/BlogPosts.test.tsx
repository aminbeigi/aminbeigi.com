import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../../src/AppRoutes';
import { getBlogPosts } from '../../src/blog-utils';

// The other blog page tests use made-up posts. These use the real ones.
describe('Published blog posts', () => {
  const posts = getBlogPosts().map(({ title, slug }) => [title, slug]);

  it.each(posts)('renders "%s"', (title, slug) => {
    render(
      <MemoryRouter initialEntries={[`/blog/${slug}`]}>
        <AppRoutes />
      </MemoryRouter>
    );

    const post = screen.getByRole('article');
    expect(
      within(post).getByRole('heading', { level: 1, name: title })
    ).toBeInTheDocument();
    expect(post.querySelector('.blog-post-prose')?.textContent).toBeTruthy();

    // Code is left plain if its language isn't registered in BlogPostPage
    const plainCode = post.querySelectorAll('pre code:not([data-highlighted])');
    expect([...plainCode].map((code) => code.className)).toEqual([]);
  });
});
