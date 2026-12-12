import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { font } from "./plugins/font.ts";
import { posts } from "./plugins/posts.ts";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    posts({ dir: resolve(import.meta.dirname, "src/content/posts") }),
    font({
      src: resolve(import.meta.dirname, "fonts/plemol-jp.woff2"),
      out: resolve(import.meta.dirname, "src/assets/fonts/plemol-jp.woff2"),
      scan: [
        resolve(import.meta.dirname, "src"),
        resolve(import.meta.dirname, "index.html"),
      ],
    }),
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
