import { FiGithub, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import PageLoadTrace, { PageLoadSummary } from './PageLoadTrace';
import { usePageLoad } from './usePageLoad';

const LINKS = [
  {
    label: 'GitHub',
    href: 'https://www.github.com/aminbeigi',
    icon: <FiGithub />,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/amin-beigi',
    icon: <FiLinkedin />,
  },
  { label: 'Email', href: 'mailto:me@aminbeigi.com', icon: <FiMail /> },
];

function Header() {
  const pageLoad = usePageLoad();

  return (
    <header className="flex items-start justify-between gap-16 py-4 font-grotesk">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Amin Beigi
        </h1>
        <p className="mt-3 text-2xl leading-tight font-medium text-violet-400 sm:text-[28px]">
          Site Reliability Engineer{' '}
          <span className="text-primary-white">at</span> IAG
        </p>
        <p className="mt-3 flex items-center gap-2 text-lg text-text-grey">
          <FiMapPin aria-hidden />
          Sydney, Australia
        </p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          I'm a software developer who specialises in service reliability. I
          particularly enjoy observability and toil elimination: hunting down
          boring, repetitive work with no enduring value and automating it away.
        </p>
        <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3">
          {LINKS.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 hover:text-violet-400"
              >
                <span
                  aria-hidden
                  className="text-text-grey group-hover:text-violet-400"
                >
                  {icon}
                </span>
                <span className="underline decoration-white/25 underline-offset-4">
                  {label}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 lg:hidden">
          <PageLoadSummary {...pageLoad} />
        </div>
      </div>

      {/* On small screens the full trace would push the work section down */}
      <div className="hidden w-[400px] shrink-0 lg:block">
        <PageLoadTrace {...pageLoad} />
      </div>
    </header>
  );
}

export default Header;
