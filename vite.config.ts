import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { sentryVitePlugin } from "@sentry/vite-plugin";

const sentryEnabled =
  !!process.env.SENTRY_AUTH_TOKEN &&
  !!process.env.SENTRY_ORG &&
  !!process.env.SENTRY_PROJECT;

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    sentryEnabled &&
      sentryVitePlugin({
        org: process.env.SENTRY_ORG,
        project: process.env.SENTRY_PROJECT,
        authToken: process.env.SENTRY_AUTH_TOKEN,
      }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2020",
    sourcemap: sentryEnabled,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        // Manual chunks: split heavy vendor libs so each route only loads what it needs
        manualChunks(id) {
          // KaTeX (~390KB) — only needed in exam/lesson pages
          if (id.includes("node_modules/katex")) return "vendor-katex";
          // heic2any (~1.3MB) — only needed in grading/submission pages
          if (id.includes("node_modules/heic2any")) return "vendor-heic";
          // Framer Motion — animations, not needed in admin flows
          if (id.includes("node_modules/framer-motion")) return "vendor-motion";
          // Radix UI primitives — shared UI components
          if (id.includes("node_modules/@radix-ui")) return "vendor-radix";
          // TanStack Query — data fetching
          if (id.includes("node_modules/@tanstack")) return "vendor-query";
          // React core — always needed
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router")
          )
            return "vendor-react";
          // Sentry — error monitoring, not on critical path
          if (id.includes("node_modules/@sentry")) return "vendor-sentry";
          // DND / sortable — admin-only
          if (id.includes("node_modules/@dnd-kit") || id.includes("node_modules/sortablejs"))
            return "vendor-dnd";
        },
      },
    },
  },
}));
