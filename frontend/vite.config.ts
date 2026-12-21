import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ----------------------------------------------
// VITE CONFIGURATION
// ----------------------------------------------
export default defineConfig({
  plugins: [react()],

  server: {
    host: true,        // reachable from outside the container
    port: 5173,
    strictPort: true,  // fail loudly instead of sliding to another port

    watch: {
      usePolling: true,     // file events do not cross the bind mount on their own
      interval: 300,        // how often source files are checked
      binaryInterval: 500   // the same for images and other binaries
    },

    // The browser talks to the mapped host port, not the container's,
    // so point the hot-reload socket at it explicitly.
    hmr: {
      clientPort: 5173
    }
  }
})