import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Las páginas siguen siendo estáticas; solo /api/* corre en el servidor (prerender = false).
export default defineConfig({
  site: 'https://termoconecta.mx',
  adapter: vercel(),
  // Estilos dentro del HTML: evita que una hoja de estilos separada falle en Vercel.
  build: { inlineStylesheets: 'always' },
  // Mientras se arma la página de venta, la principal manda al checkout.
  redirects: { '/': '/checkout' },
});
