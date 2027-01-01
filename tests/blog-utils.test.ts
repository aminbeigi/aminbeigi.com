import { describe, it, expect, vi, afterEach } from 'vitest';
import { getBlogPosts, getReadingTime } from '../src/blog-utils';

describe('blog utils', () => {
  const posts = getBlogPosts();

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('loads every post with a title, content, valid date and unique slug', () => {
    expect(posts.length).toBeGreaterThan(0);

    for (const post of posts) {
      expect(post.title).toBeTruthy();
      expect(post.content, post.title).toBeTruthy();
      expect(post.slug, post.title).toBeTruthy();
      expect(Date.parse(post.created_date), post.title).not.toBeNaN();
    }

    expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
  });

  it('sorts posts newest first', () => {
    const dates = posts.map((post) => Date.parse(post.created_date));

    expect(dates).toEqual([...dates].sort((a, b) => b - a));
  });

  it('shows the same dates in every timezone', async () => {
    const getDatesIn = async (timezone: string) => {
      vi.stubEnv('TZ', timezone);
      vi.resetModules(); // dates are formatted when the module loads
      const blogUtils = await import('../src/blog-utils');
      return blogUtils.getBlogPosts().map((post) => post.created_date);
    };

    expect(await getDatesIn('America/New_York')).toEqual(
      await getDatesIn('Australia/Sydney')
    );
  });

  it('rounds reading time up, with a minimum of 1 minute', () => {
    expect(getReadingTime('')).toBe(1);
    expect(getReadingTime('word '.repeat(200))).toBe(1);
    expect(getReadingTime('word '.repeat(201))).toBe(2);
  });
});
