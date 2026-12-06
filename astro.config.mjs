// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// SITE_URL y BASE_PATH se definen en el despliegue (ver README).
// - GitHub Pages (repo de proyecto): SITE_URL=https://usuario.github.io  BASE_PATH=/nombre-repo
// - Vercel o dominio propio:         SITE_URL=https://tudominio.com     BASE_PATH=/
const site = process.env.SITE_URL || 'https://example.com';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
