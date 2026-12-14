import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiTarget = env.VITE_API_URL_PROXY || 'http://localhost:5000';

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: [
        {
          find: '@/utils/sanitizeHtml.js',
          replacement: path.resolve(
            __dirname,
            isSsrBuild === true ? './src/utils/sanitizeHtml.server.js' : './src/utils/sanitizeHtml.browser.js',
          ),
        },
        { find: '@components', replacement: path.resolve(__dirname, './src/components') },
        { find: '@pages', replacement: path.resolve(__dirname, './src/pages') },
        { find: '@api', replacement: path.resolve(__dirname, './src/api') },
        { find: '@store', replacement: path.resolve(__dirname, './src/store') },
        { find: '@hooks', replacement: path.resolve(__dirname, './src/hooks') },
        { find: '@utils', replacement: path.resolve(__dirname, './src/utils') },
        { find: '@assets', replacement: path.resolve(__dirname, './src/assets') },
        { find: '@', replacement: path.resolve(__dirname, './src') },
      ],
    },
    server: {
      port: 3000,
      strictPort: true,
      host: true,
      open: false,
      proxy: {
        '/api': { target: apiTarget, changeOrigin: true, secure: false },
        '/socket.io': { target: apiTarget, changeOrigin: true, ws: true },
        // Mirrors the production rewrite documented in public/sitemap.xml —
        // without this, the dev server just serves that static placeholder
        // file instead of the backend's real, DB-driven sitemap/robots.
        '/sitemap.xml': { target: apiTarget, changeOrigin: true, secure: false, rewrite: () => '/api/v1/seo/sitemap.xml' },
        '/robots.txt': { target: apiTarget, changeOrigin: true, secure: false, rewrite: () => '/api/v1/seo/robots.txt' },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: mode !== 'production',
      chunkSizeWarningLimit: 900,
      rollupOptions: {
        output: {
          // Function form (not the object-literal shorthand) so every module —
          // including ones only reachable through a lazy `import()` in App.jsx —
          // gets consistently bucketed. The object form doesn't catch transitive
          // deps like `scheduler` / `use-sync-external-store`, which could get
          // duplicated into a different chunk than react-dom itself, yielding two
          // live React instances and "useContext(...) is null" errors in prod.
          manualChunks(id) {
            if (!id.includes('node_modules')) return undefined;
            if (
              id.includes('/react/') ||
              id.includes('/react-dom/') ||
              id.includes('/react-router') ||
              id.includes('/scheduler/') ||
              id.includes('/use-sync-external-store/')
            ) {
              return 'react-vendor';
            }
            if (id.includes('@reduxjs/toolkit') || id.includes('/react-redux/')) return 'redux-vendor';
            if (id.includes('@tanstack/react-query') || id.includes('/axios/')) return 'query-vendor';
            if (id.includes('framer-motion') || id.includes('/gsap/')) return 'motion-vendor';
            if (id.includes('lucide-react') || id.includes('/swiper/') || id.includes('@studio-freight/lenis')) {
              return 'ui-vendor';
            }
            return undefined;
          },
        },
      },
    },
    preview: { port: 3000, host: true },
  };
});
