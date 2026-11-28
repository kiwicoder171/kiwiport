import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base: './' ensures assets resolve cleanly on both
// username.github.io AND username.github.io/<repo-name>
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
