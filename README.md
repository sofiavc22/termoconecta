# TermoConecta — landing

Astro, sitio estático. Listo para Vercel.

## Editar
Casi todo se cambia en `src/config/site.ts`:
- precios y paquetes (`bundles`) y su `checkoutUrl` (link de Shopify, Mercado Pago, Stripe…; vacío = abre WhatsApp)
- WhatsApp, correo, horario, barra superior
- `rating` y `reviews`: déjalos vacíos hasta tener reseñas reales
- `promoEndsAt`: fecha real de fin de promo para mostrar contador
- guía de calibres (verifica que coincida con tu producto)

Textos de envíos, devoluciones, privacidad y términos: `src/pages/*.astro`.
Dominio: `site.url` en `src/config/site.ts` y `astro.config.mjs`.

## Local
```
npm install
npm run dev
```

## Publicar
1. Sube esta carpeta a un repo nuevo de GitHub.
2. En vercel.com → Add New → Project → importa el repo. Vercel detecta Astro solo; no cambies nada y dale Deploy.
3. Cada push a `main` vuelve a publicar.
