import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = import.meta.dirname;

export default defineConfig({
  root: resolve(rootDir, "app"),
  publicDir: resolve(rootDir, "public"),
  base: "/owl-offers-door/",
  plugins: [react()],
  build: {
    outDir: resolve(rootDir, "docs"),
    emptyOutDir: true,
    assetsDir: "assets",
  },
  server: {
    port: 5173,
    open: "/owl-offers-door/",
  },
  preview: {
    port: 4173,
  },
});
