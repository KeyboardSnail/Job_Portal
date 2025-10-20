import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { fileURLToPath, URL } from 'url'

// https://vite.dev/config/
const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  // Use only the official React plugin; Tailwind is configured via PostCSS
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
