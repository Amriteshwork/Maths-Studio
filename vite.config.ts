import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves the site from /<repo-name>/. The deploy workflow sets BASE_PATH; everywhere else it is "/".
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  build: {
    // KaTeX + React make up most of the main bundle; lessons are split per section.
    chunkSizeWarningLimit: 700,
  },
})
