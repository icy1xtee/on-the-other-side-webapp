/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Mirrors `paths` in tsconfig.app.json; Vitest picks it up from here too.
    alias: [{ find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) }],
  },
  oxc: {
    // Readable class names like `Hero__Title-sc-xyz` in devtools.
    plugins: { styledComponents: { displayName: true, fileName: true } },
  },
  test: { include: ['src/**/*.test.ts'] },
});
