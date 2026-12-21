// Basado en la plantilla nohead-io/starter-portfolio-astro (MIT, ver LICENSE-plantilla-nohead.txt).
import { defineConfig, fontProviders } from "astro/config";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import node from "@astrojs/node";
import vercel from "@astrojs/vercel";
import { fileURLToPath } from "node:url";

// Valores públicos de producción (se pueden sobrescribir con variables de entorno en Vercel).
if (process.env.VERCEL) {
  process.env.PUBLIC_SITE_URL ||= "https://bushcraftespana.com";
  process.env.PUBLIC_GA_ID ||= "G-SX5T2JB3KQ";
}

export default defineConfig({
  site: (process.env.PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  output: "static",
  // Solo /api/* se ejecuta en servidor: Vercel al desplegar, Node en local.
  adapter: process.env.VERCEL ? vercel() : node({ mode: "standalone" }),
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [react(), mdx()],
  prefetch: { prefetchAll: true },
  fonts: [
    { provider: fontProviders.fontsource(), name: "Fraunces", cssVariable: "--font-fraunces", weights: ["400 800"], styles: ["normal"], subsets: ["latin", "latin-ext"], fallbacks: ["Georgia", "serif"] },
    { provider: fontProviders.fontsource(), name: "JetBrains Mono", cssVariable: "--font-jetbrains-mono", weights: ["400 700"], styles: ["normal"], subsets: ["latin", "latin-ext"], fallbacks: ["ui-monospace", "monospace"] },
    { provider: fontProviders.fontsource(), name: "Source Sans 3", cssVariable: "--font-source-sans", weights: ["200 900"], styles: ["normal", "italic"], subsets: ["latin", "latin-ext"], fallbacks: ["system-ui", "sans-serif"] },
  ],
  vite: {
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)), "@content": fileURLToPath(new URL("./content", import.meta.url)) } },
  },
});
