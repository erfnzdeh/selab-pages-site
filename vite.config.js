import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // GitHub Pages serves a project site under /<repository>/, not under /.
  base: '/selab-pages-site/',
  plugins: [react()],
  define: {
    // The commit of this build, shown in the footer.
    __COMMIT__: JSON.stringify((process.env.GITHUB_SHA ?? 'local').slice(0, 7)),
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.jsx'],
    setupFiles: './src/test-setup.js',
    reporters: ['verbose'],
  },
});
