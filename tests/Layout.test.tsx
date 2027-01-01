import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import AppRoutes from '../src/AppRoutes';

function renderAt(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>
  );
  return within(screen.getByRole('navigation'));
}

describe('Navigation', () => {
  const scrollTo = vi.fn();

  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(scrollTo);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    scrollTo.mockClear();
  });

  it.each([
    ['/', 'Home'],
    ['/blog', 'Blog'],
    ['/blog/not-a-post', 'Blog'],
    ['/pgp-key', 'PGP'],
    // S3 adds a slash to the end when a page is opened directly
    ['/blog/', 'Blog'],
    ['/pgp-key/', 'PGP'],
  ])('marks the current page at %s', (path, label) => {
    const nav = renderAt(path);

    expect(nav.getAllByRole('link', { current: 'page' })).toEqual([
      nav.getByRole('link', { name: label }),
    ]);
  });

  it('opens a new page at the top', () => {
    const nav = renderAt('/');
    expect(scrollTo).not.toHaveBeenCalled();
    fireEvent.click(nav.getByRole('link', { name: 'Blog' }));

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith(0, 0);
  });

  it('returns to the old position when going back', () => {
    window.history.replaceState(null, '', '/');
    render(
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    );
    vi.stubGlobal('scrollY', 700);
    fireEvent.scroll(window);
    fireEvent.click(
      within(screen.getByRole('navigation')).getByRole('link', { name: 'Blog' })
    );
    expect(scrollTo).toHaveBeenLastCalledWith(0, 0);

    // The router reads the page to go back to from the URL and history state
    window.history.replaceState(null, '', '/');
    fireEvent.popState(window);
    expect(scrollTo).toHaveBeenLastCalledWith(0, 700);
  });
});
