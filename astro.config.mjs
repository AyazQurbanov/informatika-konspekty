import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

export default defineConfig({
  site: process.env.ASTRO_SITE || 'https://ayazqurbanov.github.io',
  base: process.env.ASTRO_BASE || '/',
  trailingSlash: 'always',
  prefetch: true,
  integrations: [svelte()],
});
