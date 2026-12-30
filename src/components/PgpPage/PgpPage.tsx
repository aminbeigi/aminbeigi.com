import { useEffect, useState } from 'react';
import { FiCheck, FiCopy, FiDownload } from 'react-icons/fi';
import pgpKey from '../../assets/pgp_public_key.txt?raw';
import pgpKeyUrl from '../../assets/pgp_public_key.txt?url';

// From `gpg --show-keys --fingerprint`. Update it along with the key.
const FINGERPRINT = '8DA0 0273 AB58 9E0B 0CAB 3A35 F86D D16E 6A99 917F';

const COPY_LABELS = {
  idle: 'Copy key',
  copied: 'Copied',
  failed: "Couldn't copy",
};

function CopyButton() {
  const [status, setStatus] = useState<keyof typeof COPY_LABELS>('idle');

  useEffect(() => {
    if (status === 'idle') {
      return;
    }
    const timer = setTimeout(() => setStatus('idle'), 2000);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(pgpKey);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="flex cursor-pointer items-center gap-2 rounded-full bg-primary-white px-5 py-2 font-medium text-background-black transition-colors hover:bg-white"
    >
      {status === 'copied' ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
      <span aria-live="polite">{COPY_LABELS[status]}</span>
    </button>
  );
}

function PgpPage() {
  return (
    <div className="py-4 font-grotesk text-primary-white">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        PGP key
      </h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-text-grey">
        For top-secret messages, use this key to encrypt your note before
        sending it to me.
      </p>

      <h2 className="mt-14 text-text-grey">Fingerprint</h2>
      <p className="mt-4 grid grid-cols-5 gap-x-2 gap-y-3 font-mono text-lg leading-tight sm:w-fit sm:gap-x-6 sm:text-3xl lg:gap-x-10 lg:text-[44px]">
        {FINGERPRINT.split(' ').map((group) => (
          <span key={group}>{group}</span>
        ))}
      </p>

      <div className="mt-12 flex flex-wrap gap-3">
        <CopyButton />
        <a
          href={pgpKeyUrl}
          download="amin-beigi.asc"
          className="flex items-center gap-2 rounded-full border border-white/15 px-5 py-2 transition-colors hover:border-white/40"
        >
          <FiDownload aria-hidden />
          Download
        </a>
      </div>

      <details className="mt-14 border-t border-white/10 pt-5">
        <summary className="w-fit cursor-pointer text-text-grey hover:text-primary-white">
          Show the full key
        </summary>
        <pre className="mt-4 text-[10px] leading-relaxed break-all whitespace-pre-wrap sm:text-xs">
          {pgpKey}
        </pre>
      </details>
    </div>
  );
}

export default PgpPage;
