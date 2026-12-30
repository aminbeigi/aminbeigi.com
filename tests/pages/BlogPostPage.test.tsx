import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../../src/AppRoutes';

const MOCK_BLOGS = [
  {
    id: 0,
    title: 'My First Post',
    created_date: '2024-01-01',
    content: 'Hello world from my blog',
    slug: 'my-first-post',
  },
];

vi.mock('../../src/blog-utils', () => ({
  getBlogPosts: () => MOCK_BLOGS,
  findPostBySlug: (slug: string) =>
    MOCK_BLOGS.find((p) => p.slug === slug) ?? null,
  getReadingTime: () => 1,
}));

describe('Blog Post Page', () => {
  it('renders a blog post with title, date, and content', () => {
    render(
      <MemoryRouter initialEntries={['/blog/my-first-post']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText('My First Post')).toBeInTheDocument();
    expect(screen.getByText(/2024-01-01/)).toBeInTheDocument();
    expect(screen.getByText(/1 min read/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'All posts' })).toHaveAttribute(
      'href',
      '/blog'
    );
    expect(screen.getByText('Hello world from my blog')).toBeInTheDocument();

    expect(screen.getByRole('navigation')).toBeInTheDocument();

    expect(screen.queryByText(/404/i)).not.toBeInTheDocument();
  });

  it('redirects an unknown blog post to the blog list', async () => {
    render(
      <MemoryRouter initialEntries={['/blog/does-not-exist']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      await screen.findByRole('link', { name: 'My First Post' })
    ).toHaveAttribute('href', '/blog/my-first-post');
  });
});
