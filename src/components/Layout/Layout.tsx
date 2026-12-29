import { Outlet } from 'react-router-dom';
import NavBar from '../NavBar/NavBar';
import { useScrollOnNavigate } from './useScrollOnNavigate';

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
