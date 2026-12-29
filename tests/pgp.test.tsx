import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../src/AppRoutes';

describe('PGP Page', () => {
  it('shows the public key', () => {
    render(
      <MemoryRouter initialEntries={['/pgp-key']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByText(/BEGIN PGP PUBLIC KEY BLOCK/)).toBeInTheDocument();
  });
});
