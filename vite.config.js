import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? "/vinogradnaja_losa/" : "/",
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});