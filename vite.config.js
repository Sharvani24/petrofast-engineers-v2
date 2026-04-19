import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    // This is the fix: it ensures all libraries use the SAME React instance
    dedupe: ['react', 'react-dom'],
  },
});