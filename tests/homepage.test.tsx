import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../src/AppRoutes';

describe('Homepage Integration', () => {
  it('renders the homepage without crashing and displays core content', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    // Check the intro says who, what and where
    const name = screen.getByRole('heading', { level: 1, name: 'Amin Beigi' });
    const intro = within(name.closest('header')!);
    expect(
      intro.getByText('Site Reliability Engineer at IAG')
    ).toBeInTheDocument();
    expect(intro.getByText('Sydney, Australia')).toBeInTheDocument();

    // Check the intro has contact links
    expect(intro.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
    expect(intro.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(intro.getByRole('link', { name: 'Email' })).toBeInTheDocument();

    // Check the social links at the bottom are still rendered
    expect(screen.getByRole('link', { name: 'Mail' })).toBeInTheDocument();

    // Check navigation is present
    expect(screen.getByRole('navigation')).toBeInTheDocument();

    // Check key sections are present
    expect(screen.getByText(/random facts/i)).toBeInTheDocument();
    expect(screen.getByText(/skills/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /^work$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /^blog$/i })
    ).toBeInTheDocument();

    // Blog loads posts in useEffect; wait for async state so React act() warning is avoided
    await screen.findByRole('link', { name: /all posts/i });

    // Check that page content is displayed (not showing error states)
    expect(screen.queryByText(/404/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/not found/i)).not.toBeInTheDocument();
  });
});
