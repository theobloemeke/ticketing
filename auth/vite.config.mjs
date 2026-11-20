// vite.config.ts / vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Falls Sie 'describe', 'it' etc. ebenfalls global nutzen (ohne Imports):
    globals: true,

    // Hier wird die Setup-Datei registriert (akzeptiert ein Array aus Pfaden)
    setupFiles: ['./src/test/setup.ts'],
    dir: './src',
    include: ['**/*.test.ts'],
    exclude: ['**/node_modules/**', '**/build/**'],
  },
});
