import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { posts } from "./plugins/posts.ts";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    posts({ dir: resolve(import.meta.dirname, "src/content/posts") }),
  ],
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "src") },
  },
  build: {
    assetsDir: "assets",
  },
  server: {
    // `vite` has no like API of its own; forward it to the Go server
    // (`mise run app:run`).
    proxy: {
      "/api": process.env.IAM_API_URL ?? "http://localhost:8080",
    },
  },
});
