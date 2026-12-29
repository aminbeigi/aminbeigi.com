import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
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

    // Check main heading
    expect(screen.getByText('amin beigi')).toBeInTheDocument();

    // Check location and job info
    expect(screen.getByText(/sydney, australia/i)).toBeInTheDocument();
    expect(screen.getByText(/insurance australia group/i)).toBeInTheDocument();

    // Check social links are rendered
    expect(screen.getByRole('link', { name: /github/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /linkedin/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^mail$/i })).toBeInTheDocument();

    // Check navigation is present
    expect(screen.getByRole('navigation')).toBeInTheDocument();

    // Check key sections are present
    expect(screen.getByText(/random facts/i)).toBeInTheDocument();
    expect(screen.getByText(/skills/i)).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /^work$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /^projects$/i })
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
