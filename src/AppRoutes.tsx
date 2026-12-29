import { Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage/HomePage';
import BlogIndexPage from './components/BlogIndexPage/BlogIndexPage';
import NotFoundPage from './components/NotFoundPage/NotFoundPage';
import Layout from './components/Layout/Layout';
import BlogPostPage from './components/BlogPostPage/BlogPostPage';
import PgpPage from './components/PgpPage/PgpPage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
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
