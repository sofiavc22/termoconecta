// ─────────────────────────────────────────────────────────────
//  TODO LO QUE CAMBIA SEGUIDO VIVE AQUÍ
//  Precios, paquetes, links de pago, contacto y reseñas.
//  Edita este archivo y la página se actualiza sola.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'TermoConecta',
  url: 'https://termoconecta.mx', // cámbialo por tu dominio
  title: 'TermoConecta · Conectores termocontraíbles con soldadura',
  description:
    'Une cables en segundos: sin pinzas, sin cautín, sin cinta. Conectores con soldadura y sello a prueba de agua. Envíos a todo México.',

  // Barra superior. Déjala vacía ('') para ocultarla.
  topbar: 'ENVÍO GRATIS A TODO MÉXICO · PAGO SEGURO',

  // Contacto
  whatsapp: '5215500000000', // formato: 52 + 1 + 10 dígitos, sin espacios
  email: 'hola@termoconecta.mx',
  horario: 'Lun a Vie, 9:00 a 18:00 (hora del centro)',

  // Calificación REAL de tu tienda. Mientras sea null, la fila no se muestra.
  // Ejemplo: { value: 4.8, count: 1250, source: 'FACEBOOK' }
  rating: { value: 4.8, count: 1399, source: 'FACEBOOK' } as null | { value: number; count: number; source: string },

  // Promoción de la franja roja. ⚠️ Pon la fecha REAL en que termina tu promo.
  // Al llegar a cero, el contador desaparece solo.
  promo: {
    code: 'TERMO50',
    endsAt: '2026-12-31T23:59:00-06:00',
  } as null | { code: string; endsAt: string },
};

// Galería de producto. Pon tus fotos en /public/productos/ y lista aquí.
// Mientras esté vacía, se muestran espacios de ejemplo.
export const gallery: { src: string; alt: string; video?: boolean; poster?: string }[] = [
  { src: '/productos/0-estuche.webp', alt: 'Estuche TermoConecta con 500 conectores termorretráctiles' },
  { src: '/productos/video-sellado.mp4', poster: '/productos/video-sellado.jpg', video: true, alt: 'Video: conector TermoConecta sellándose con calor' },
  { src: '/productos/1-kit.webp', alt: 'Kit TermoConecta de 500 conectores termorretráctiles en estuche' },
  { src: '/productos/2-cableado.webp', alt: 'Conector TermoConecta sellando un cable en el motor' },
  { src: '/productos/3-rapido.webp', alt: 'TermoConecta comparado con soldadura tradicional' },
  { src: '/productos/4-tabla.webp', alt: 'Tabla de colores, calibres y piezas por caja' },
];

// Paquetes. `checkoutUrl` = link de pago (Shopify, Mercado Pago, Stripe…).
// Si lo dejas vacío, el botón abre WhatsApp con el pedido ya escrito.
export const bundles = [
  {
    id: 'basico',
    name: 'Kit Básico',
    pieces: 50,
    price: 299,
    compareAt: null as number | null, // precio anterior real, o null
    perks: ['50 conectores en 4 calibres', 'Estuche organizador'],
    badge: '',
    checkoutUrl: '',
  },
  {
    id: 'taller',
    name: 'Kit Taller',
    pieces: 150,
    price: 549,
    compareAt: null as number | null,
    perks: ['150 conectores en 4 calibres', 'Estuche organizador', 'Envío prioritario'],
    badge: 'MÁS VENDIDO',
    checkoutUrl: '',
  },
  {
    id: 'pro',
    name: 'Kit Pro + Pistola',
    pieces: 300,
    price: 999,
    compareAt: null as number | null,
    perks: ['300 conectores en 4 calibres', 'Pistola de calor', 'Estuche organizador', 'Envío prioritario'],
    badge: 'MEJOR VALOR',
    checkoutUrl: '',
  },
];

// Guía de calibres. ⚠️ Verifica que coincida con tu producto.
export const sizes = [
  { color: '#F4F4F4', name: 'Blanco', awg: '26–24 AWG', mm: '0.1–0.2 mm²', uso: 'Sensores, señales, LEDs' },
  { color: '#E53935', name: 'Rojo', awg: '22–18 AWG', mm: '0.3–0.8 mm²', uso: 'Luces, bocinas, accesorios' },
  { color: '#1E6FD9', name: 'Azul', awg: '16–14 AWG', mm: '1.3–2.0 mm²', uso: 'Bombas, ventiladores, faros' },
  { color: '#FFC928', name: 'Amarillo', awg: '12–10 AWG', mm: '3.3–5.3 mm²', uso: 'Alimentación, inversores, solar' },
];

// Reseñas REALES de clientes. Déjalo vacío y la sección no se muestra.
export const reviews: { name: string; city: string; stars: number; text: string }[] = [
  // { name: 'Juan P.', city: 'Monterrey, NL', stars: 5, text: '...' },
];

export const faqs = [
  {
    q: '¿Necesito cautín o soldar a mano?',
    a: 'No. El conector ya trae el anillo de soldadura adentro. Solo calientas con pistola de calor (o encendedor en emergencia) y la soldadura se funde sola mientras el tubo se encoge.',
  },
  {
    q: '¿Con qué los caliento?',
    a: 'Lo ideal es una pistola de calor; da un acabado parejo y rápido. En campo puedes usar encendedor o soplete con cuidado, manteniendo la flama en movimiento para no quemar el tubo.',
  },
  {
    q: '¿Cómo sé qué color usar?',
    a: 'Cada color corresponde a un rango de calibre de cable. Revisa la guía de tamaños en esta página: si tu cable queda entre dos tamaños, usa el mayor.',
  },
  {
    q: '¿De verdad son a prueba de agua?',
    a: 'Los anillos de adhesivo en los extremos se derriten y sellan el empalme contra humedad, polvo y sal. Son ideales para autos, motos, lanchas y exteriores.',
  },
  {
    q: '¿Cuánto tarda el envío?',
    a: 'Enviamos a toda la República. Normalmente llega en 2 a 6 días hábiles según tu ciudad; te mandamos número de guía al despachar.',
  },
  {
    q: '¿Puedo devolverlo?',
    a: 'Sí. Si no quedas satisfecho tienes 30 días para solicitar tu devolución. Escríbenos por WhatsApp o correo y te ayudamos.',
  },
  {
    q: '¿Dan factura?',
    a: 'Sí, emitimos CFDI. Mándanos tus datos fiscales después de tu compra.',
  },
];
