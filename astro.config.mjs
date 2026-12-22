import { defineConfig } from 'astro/config';
import icon from "astro-icon";
import tailwind from "@tailwindcss/vite";

import vercel from "@astrojs/vercel";

// https://astro.build/config
export default defineConfig({
  integrations: [icon()],
  vite: { plugins: [tailwind()] },
  compressHTML: true,
  output: "server",
  adapter: vercel()
});