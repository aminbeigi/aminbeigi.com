import { defineConfig, runnerImport, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Keep in step with the routes in src/AppRoutes.tsx
const STATIC_PAGES = ['blog', 'pgp-key'];

// S3 answers with a 404 status unless there is a file at the page's path, so
// this gives every page its own copy of index.html
function pageFiles(): Plugin {
  return {
    name: 'page-files',
    apply: 'build',
    generateBundle: {
      order: 'post',
      async handler(_options, bundle) {
        const index = bundle['index.html'];
        if (index?.type !== 'asset') {
          throw new Error('index.html is missing from the build');
        }

        const { module } = await runnerImport<{
          getBlogPosts: () => { slug: string }[];
        }>('./src/blog-utils.ts');
        const posts = module.getBlogPosts().map(({ slug }) => `blog/${slug}`);

        for (const page of [...STATIC_PAGES, ...posts]) {
          this.emitFile({
            type: 'asset',
            fileName: `${page}/index.html`,
            source: index.source,
          });
        }
      },
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), pageFiles()],
});
