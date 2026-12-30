import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../../src/AppRoutes';

// Previews are at most 150 characters
const LONGEST_PREVIEW = 'word '.repeat(29) + 'words';
// Character 150 is in the middle of "shortened"
const LONG_CONTENT = 'word '.repeat(28) + 'end, shortened from here';

const MOCK_BLOGS = [
  {
    id: 0,
    title: 'My First Post',
    created_date: '2024-01-01',
    content: 'Hello [world](https://example.com)\n\n## Summary\n\nThe end',
    slug: 'my-first-post',
  },
  {
    id: 1,
    title: 'Second Post',
    created_date: '2024-02-01',
    content: 'Another post',
    slug: 'second-post',
  },
  {
    id: 2,
    title: 'Post That Just Fits',
    created_date: '2024-03-01',
    content: LONGEST_PREVIEW,
    slug: 'post-that-just-fits',
  },
  {
    id: 3,
    title: 'Long Post',
    created_date: '2024-04-01',
    content: LONG_CONTENT,
    slug: 'long-post',
  },
];

vi.mock('../../src/blog-utils', () => ({
  getBlogPosts: () => MOCK_BLOGS,
  findPostBySlug: (slug: string) =>
    MOCK_BLOGS.find((p) => p.slug === slug) ?? null,
  getReadingTime: () => 4,
}));

describe('Blog Index Page', () => {
  it('lists each post with its date, reading time and a preview', () => {
    render(
      <MemoryRouter initialEntries={['/blog']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Blog' })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'My First Post' })).toHaveAttribute(
      'href',
      '/blog/my-first-post'
    );
    expect(screen.getByRole('link', { name: 'Second Post' })).toHaveAttribute(
      'href',
      '/blog/second-post'
    );

    expect(screen.getByText('2024-01-01 · 4 min read')).toBeInTheDocument();
    expect(screen.getByText('2024-02-01 · 4 min read')).toBeInTheDocument();

    // The preview is plain text, without the post's headings
    expect(screen.getByText('Hello world The end')).toBeInTheDocument();

    expect(screen.getByRole('navigation')).toBeInTheDocument();

    expect(screen.queryByText(/404/i)).not.toBeInTheDocument();
  });

  it('shortens long previews at the end of a word', () => {
    render(
      <MemoryRouter initialEntries={['/blog']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText(LONGEST_PREVIEW)).toBeInTheDocument();
    expect(screen.getByText('word '.repeat(28) + 'end...')).toBeInTheDocument();
  });
});
