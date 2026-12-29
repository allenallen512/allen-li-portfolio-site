import { defineConfig, runnerImport, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const alias = { "@": path.resolve(__dirname, "./src") };

// Puts the rendered page into index.html at build time, for crawlers that don't run JavaScript.
// The browser app still mounts with createRoot, which replaces this markup.
const prerender = (): Plugin => ({
  name: "prerender",
  apply: "build",
  async transformIndexHtml(html) {
    const root = '<div id="root"></div>';
    if (!html.includes(root)) throw new Error(`prerender: ${root} not found in index.html`);
    const { module } = await runnerImport<{ default: ComponentType }>(
      path.resolve(__dirname, "src/pages/Index.tsx"),
      // The runner defaults to dev JSX, which production React does not export.
      { resolve: { alias }, oxc: { jsx: { runtime: "automatic", development: false } } }
    );
    const page = renderToStaticMarkup(createElement(module.default));
    return html.replace(root, () => `<div id="root">${page}</div>`);
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), prerender()],
  resolve: { alias },
});
