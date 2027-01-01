import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/home/HomePage';
import BlogIndexPage from './pages/BlogIndexPage';
import NotFoundPage from './pages/NotFoundPage';
import Layout from './Layout';
import BlogPostPage from './pages/BlogPostPage';
import PgpPage from './pages/PgpPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* New pages also need adding to STATIC_PAGES in vite.config.ts */}
        <Route index element={<HomePage />} />
        <Route path="/blog" element={<BlogIndexPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/pgp-key" element={<PgpPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
