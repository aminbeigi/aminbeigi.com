import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../../../src/AppRoutes';

describe('Homepage Integration', () => {
  it('renders the homepage without crashing and displays core content', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    // Check the intro says who, what and where
    const name = screen.getByRole('heading', { level: 1, name: 'Amin Beigi' });
    const intro = within(name.closest('header')!);
    expect(intro.getByText(/^Site Reliability Engineer/)).toHaveTextContent(
      'Site Reliability Engineer at IAG'
    );
    expect(intro.getByText('Sydney, Australia')).toBeInTheDocument();

    // Check the intro has contact links
    expect(intro.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
    expect(intro.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(intro.getByRole('link', { name: 'Email' })).toBeInTheDocument();

    // Check navigation is present
    expect(screen.getByRole('navigation')).toBeInTheDocument();

    // Check key sections are present
    expect(
      screen.getByRole('heading', { name: /^work$/i })
    ).toBeInTheDocument();

    // Check the goose signs off with a way to keep going
    expect(screen.getByRole('img', { name: 'A goose' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Read the blog' })).toHaveAttribute(
      'href',
      '/blog'
    );
    expect(screen.getByRole('link', { name: 'Say hello' })).toHaveAttribute(
      'href',
      'mailto:me@aminbeigi.com'
    );

    // Check that page content is displayed (not showing error states)
    expect(screen.queryByText(/404/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/not found/i)).not.toBeInTheDocument();
  });
});
