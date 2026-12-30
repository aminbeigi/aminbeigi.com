import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../../src/AppRoutes';

describe('Not Found Page', () => {
  it('renders 404 page for an unknown route', () => {
    render(
      <MemoryRouter initialEntries={['/some-nonexistent-page']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { level: 1, name: 'Page not found' })
    ).toBeInTheDocument();
    expect(screen.getByText(/404/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.getByRole('link', { name: 'Read the blog' })).toHaveAttribute(
      'href',
      '/blog'
    );

    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});
