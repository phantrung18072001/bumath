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
    // Rolldown's codeSplitting.groups promotes shared vendor chunks into the initial
    // bundle even when all consumers are lazy routes. Suppress modulepreload hints
    // for heavy vendors that are not needed on the public initial render.
    modulePreload: {
      resolveDependencies: (_filename, deps, context) => {
        if (context.hostType !== "html") {
          return deps;
        }
        return deps.filter((dep) => !/vendor-(katex|dnd|pdfjs)/.test(dep));
      },
    },
    // rolldownOptions uses Rolldown's native API (not Rollup-compat shim)
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            // KaTeX (~390KB) — only needed in exam/lesson pages
            { name: "vendor-katex", test: /node_modules[\\/]katex/, priority: 50 },
            // heic2any (~1.3MB) — grading/submission pages only
            { name: "vendor-heic", test: /node_modules[\\/]heic2any/, priority: 50 },
            // pdfjs-dist, @react-pdf-viewer & pdf-lib — lazy-loaded for Exam Bank quick view & upload
            { name: "vendor-pdfjs", test: /node_modules[\\/](pdfjs-dist|@react-pdf-viewer|pdf-lib)/, priority: 50 },
            // Framer Motion — animations
            { name: "vendor-motion", test: /node_modules[\\/]framer-motion/, priority: 40 },
            // DnD kit — admin drag-and-drop only
            { name: "vendor-dnd", test: /node_modules[\\/]@dnd-kit/, priority: 40 },
            // Sentry — error monitoring, not on critical path
            { name: "vendor-sentry", test: /node_modules[\\/]@sentry/, priority: 30 },
            // Radix UI primitives — shared UI components
            { name: "vendor-radix", test: /node_modules[\\/]@radix-ui/, priority: 20 },
            // TanStack Query — data fetching
            { name: "vendor-query", test: /node_modules[\\/]@tanstack/, priority: 20 },
            // React core — always needed, keep small and cacheable
            {
              name: "vendor-react",
              test: /node_modules[\\/](react|react-dom|react-router)/,
              priority: 10,
            },
            // Everything else in node_modules as a shared vendor chunk
            { name: "vendor", test: /node_modules/, minSize: 20000, priority: 5 },
          ],
        },
      },
    },
  },
}));
