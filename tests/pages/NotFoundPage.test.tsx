import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../../src/AppRoutes';

describe('Not Found Page', () => {
  it('renders 404 page for an unknown route', () => {
    render(
      <MemoryRouter initialEntries={['/some-nonexistent-page']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByText('Page Not Found')).toBeInTheDocument();
    expect(
      screen.getByText(
        "The page you're looking for doesn't exist or has been moved."
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to home/i })).toHaveAttribute(
      'href',
      '/'
    );

    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });
});
