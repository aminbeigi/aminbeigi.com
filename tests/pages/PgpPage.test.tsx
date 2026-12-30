import { createHash } from 'node:crypto';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppRoutes from '../../src/AppRoutes';
import pgpKey from '../../src/assets/pgp_public_key.txt?raw';

function renderPage() {
  render(
    <MemoryRouter initialEntries={['/pgp-key']}>
      <AppRoutes />
    </MemoryRouter>
  );
}

// A fingerprint is the SHA-1 of the key's first packet: a 3 byte header, whose
// last 2 bytes are the length, then the body
function getFingerprint(armoredKey: string) {
  const base64 = armoredKey.split(/\r?\n\r?\n/)[1].split(/\n[=-]/)[0];
  const bytes = Buffer.from(base64, 'base64');
  const packet = bytes.subarray(0, 3 + bytes.readUInt16BE(1));
  return createHash('sha1').update(packet).digest('hex').toUpperCase();
}

describe('PGP Page', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows the public key', () => {
    renderPage();

    expect(screen.getByText(/BEGIN PGP PUBLIC KEY BLOCK/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Download' })).toHaveAttribute(
      'download',
      'amin-beigi.asc'
    );
  });

  it('shows the fingerprint of that key', () => {
    renderPage();

    const heading = screen.getByRole('heading', { name: 'Fingerprint' });
    expect(heading.nextElementSibling).toHaveTextContent(
      getFingerprint(pgpKey)
    );
  });

  it('copies the key', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Copy key' }));

    expect(await screen.findByText('Copied')).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledExactlyOnceWith(pgpKey);
  });

  it('says so when the key could not be copied', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('Not allowed'));
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    renderPage();
    fireEvent.click(screen.getByRole('button', { name: 'Copy key' }));

    expect(await screen.findByText("Couldn't copy")).toBeInTheDocument();
  });
});
