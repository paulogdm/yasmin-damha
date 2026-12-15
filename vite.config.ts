import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { projects } from './src/projects.ts'

export default defineConfig({
  plugins: [
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, failOnError: true },
      pages: projects.map(({ slug }) => ({ path: '/projeto/' + slug })),
    }),
    react(),
  ],
})
