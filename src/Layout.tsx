import { Link, Outlet, useLocation } from 'react-router-dom';
import { useScrollOnNavigate } from './useScrollOnNavigate';

function NavBar() {
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Home', isActive: pathname === '/' },
    { to: '/blog', label: 'Blog', isActive: pathname.startsWith('/blog') },
    {
      to: '/pgp-key',
      label: 'PGP',
      isActive: pathname.startsWith('/pgp-key'),
    },
  ];

  return (
    <nav
      className="sticky top-4 z-10 mx-auto flex w-fit gap-1 rounded-full border border-white/10 bg-zinc-900/80 p-1.5 font-grotesk backdrop-blur"
      aria-label="Main navigation"
    >
      {links.map(({ to, label, isActive }) => (
        <Link
          key={to}
          to={to}
          className={`rounded-full px-5 py-1.5 transition-colors ${
            isActive
              ? 'bg-primary-white font-medium text-background-black'
              : 'text-text-grey hover:text-primary-white'
          }`}
          aria-current={isActive ? 'page' : undefined}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

function Layout() {
  useScrollOnNavigate();

  return (
    <div className="bg-background-black min-h-screen">
      <div className="max-w-5xl mx-auto px-8 pt-8 pb-8">
        <NavBar />
        <main className="pt-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;
