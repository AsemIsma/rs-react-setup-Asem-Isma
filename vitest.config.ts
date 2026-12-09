import { defineConfig } from 'vitest/config';

// https://vitest.dev/config/
// Next.js builds the app; Vitest runs unit/component tests on its own (no Vite app config here).
export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './vitest.setup.ts',
    css: true,
    // Vitest owns unit/component tests under src/; Playwright owns e2e/ (keep the globs separate).
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/app/layout.tsx', '**/*.test.{ts,tsx}'],
    },
  },
});
