import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Las páginas siguen siendo estáticas; solo /api/* corre en el servidor (prerender = false).
export default defineConfig({
  site: 'https://www.termoconectamx.store',
  adapter: vercel(),
  // Estilos dentro del HTML: evita que una hoja de estilos separada falle en Vercel.
  build: { inlineStylesheets: 'always' },
});
