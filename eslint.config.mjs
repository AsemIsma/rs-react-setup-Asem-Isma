import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

// ESLint per Next.js defaults (this task is the course's Oxlint carve-out); Oxfmt still formats.
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/ban-ts-comment': 'error',
    },
  },
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'dist/**', // Vite output left over when switching from other module branches
    'next-env.d.ts',
    // Generated test output:
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    // Course-owned AI coaching harness (not student code):
    '.agents/**',
    '.claude/**',
    '.codex/**',
    '.cursor/**',
  ]),
]);

export default eslintConfig;
