import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // The site is served from https://<user>.github.io/career-intelligence-os/
  // (a subfolder, not a domain root), so asset URLs must start with this.
  base: '/career-intelligence-os/',
  plugins: [react()],
})
