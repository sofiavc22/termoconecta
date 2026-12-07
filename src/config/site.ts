// ─────────────────────────────────────────────────────────────
//  TODO LO QUE CAMBIA SEGUIDO VIVE AQUÍ
//  Precios, paquetes, links de pago, contacto y reseñas.
//  Edita este archivo y la página se actualiza sola.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'TermoConecta',
  url: 'https://www.termoconectamx.store',
  title: 'TermoConecta · Conectores termocontraíbles con soldadura',
  description:
    'Une cables en segundos: sin pinzas, sin cautín, sin cinta. Conectores con soldadura y sello a prueba de agua. Envíos a todo México.',

  // Barra superior. Déjala vacía ('') para ocultarla.
  topbar: 'ENVÍO GRATIS A TODO MÉXICO · PAGO SEGURO',

  // Contacto
  email: 'contacto@termoconectamx.store',
  legal: {
    name: 'Conectores Termoconecta Mx',
    address: 'Blvd. Miguel de Cervantes Saavedra 303 (esquina con Presa Falcón), colonia Ampliación Granada, alcaldía Miguel Hidalgo, C.P. 11529, Ciudad de México',
  },
  delivery: '3 a 5 días hábiles',
  horario: 'Lun a Vie, 9:00 a 18:00 (hora del centro)',

  // Calificación REAL de tu tienda. Mientras sea null, la fila no se muestra.
  // Ejemplo: { value: 4.8, count: 1250, source: 'FACEBOOK' }
  rating: { value: 4.8, count: 1399, source: 'FACEBOOK' } as null | { value: number; count: number; source: string },

  // Promoción de la franja roja. ⚠️ Pon la fecha REAL en que termina tu promo.
  // Al llegar a cero, el contador desaparece solo.
  // Pedidos enviados (número REAL). null = se muestra "Envío por FedEx a todo México".
  ordersShipped: 2900 as null | number,

  promo: {
    code: 'TERMO50',
    // Oferta del día: el contador termina cada día a medianoche (hora de Ciudad de México).
    endsAt: 'diario',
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

// Paso 1: paquetes. Precios en MXN. compareAt = precio regular tachado (el doble).
// `compareAt` = precio regular (se muestra tachado en rojo). Debe ser un precio
// que de verdad hayas cobrado; si no tienes, pon null y no se muestra.
// Todos incluyen envío gratis por FedEx.
export const bundles = [
  { id: 'kit50', name: 'Kit 50 pzas.', pieces: 50, price: 299, compareAt: 598 as number | null, gift: false },
  { id: 'kit100', name: 'Kit 100 pzas.', pieces: 100, price: 499, compareAt: 998 as number | null, gift: false },
  { id: 'kit250', name: 'Kit 250 pzas.', pieces: 250, price: 699, compareAt: 1398 as number | null, gift: false },
  { id: 'kit500', name: 'Kit 500 pzas.', pieces: 500, price: 999, compareAt: 1998 as number | null, gift: true },
];
export const defaultBundle = 'kit500';

// Regalo incluido en los paquetes con `gift: true` (solo el Kit 500). `compareAt` = su precio normal.
export const upsell = {
  id: 'pistola',
  name: 'Pistola de Calor TermoConecta',
  price: 0,
  compareAt: 199 as number | null,
  image: '/productos/pistola.webp',
} as null | { id: string; name: string; price: number; compareAt: number | null; image: string };

// Link de pago externo (no se usa; el pago es con Stripe).
export const checkoutUrl = '';

// Página de venta (/): galería propia. Vacía = usa la misma del checkout.
export const landingGallery: { src: string; alt: string; video?: boolean; poster?: string }[] = [
  { src: '/venta/1-organizador.webp', alt: 'Organizador TermoConecta de 500 piezas: soldadura de alta pureza, protección IP67 y certificación CE' },
  { src: '/productos/video-sellado.mp4', poster: '/productos/video-sellado.jpg', video: true, alt: 'Video: conector TermoConecta sellándose con calor' },
  { src: '/venta/3-disenado.webp', alt: 'Diseñado para reparaciones reales: núcleo de soldadura, tubo de poliolefina y adhesivo IP67' },
  { src: '/venta/4-pasos.webp', alt: 'TermoConecta en 3 pasos fáciles: colócalo, aplica calor y listo' },
  { src: '/venta/5-taller.webp', alt: 'Reseña de Alexis C. con el kit TermoConecta en el taller' },
];

// Testimonios en video de la página de venta. Vacío = la sección no se muestra.
// origin: de dónde es el cliente (ej. 'EE.UU.' para tu tienda de Estados Unidos, 'México').
export const videoReviews: {
  video: string; poster?: string; title: string; text: string; name: string; origin: string; stars?: number;
}[] = [];

// Reseñas con foto (página de venta). Vacío = solo se ve el encabezado con la calificación de Facebook.
export const photoReviews: { photo: string; name: string; text?: string; stars?: number }[] = [
  { photo: '/venta/resenas/braulio-l.webp', name: 'Braulio L.', stars: 5, text: 'Me gustó mucho el acabado. Ya no tengo que batallar con cinta de aislar y los empalmes se ven mucho más limpios y ordenados. Son fáciles de colocar y quedan bien ajustados al cable. Los recomiendo para trabajos eléctricos y reparaciones del carro.' },
  { photo: '/venta/resenas/gabriel-f.webp', name: 'Gabriel F.', stars: 5, text: 'Los compré para renovar el cableado de mi carro y me sorprendió lo sencillo que fue utilizarlos. Se nota bastante la diferencia con las terminales viejas. El acabado queda limpio y sin tanto rollo. Sí los volvería a comprar.' },
  { photo: '/venta/resenas/pedro-p.webp', name: 'Pedro P.', stars: 5, text: 'Me dedico a reparar motos y estos conectores me han resultado muy prácticos. Con un poco de calor haces el empalme sin necesidad de usar tantas herramientas. Me gustó que puedes ver cómo queda la unión gracias al material transparente. Un buen producto para tener siempre en el taller.' },
];

// Especificaciones técnicas (página de venta). ⚠️ Verifica que coincidan con tu producto.
export const specs = {
  shrinkTemp: '80 °C / 176 °F',
  solderMelt: '138 °C / 280 °F',
  material: 'Tubo de poliolefina de doble pared',
};
// Calibres según la etiqueta de tu estuche.
export const wireSizes = [
  { name: 'Blanco', color: '#9aa0a6', img: '/venta/calibres/blanco.webp', awg: '26–24 AWG', mm: '0.25–0.34 mm²' },
  { name: 'Rojo', color: '#e04848', img: '/venta/calibres/rojo.webp', awg: '22–18 AWG', mm: '0.5–1.0 mm²' },
  { name: 'Azul', color: '#3d8fd1', img: '/venta/calibres/azul.webp', awg: '16–14 AWG', mm: '1.5–2.5 mm²' },
  { name: 'Amarillo', color: '#e3cf2a', img: '/venta/calibres/amarillo.webp', awg: '12–10 AWG', mm: '4.0–6.0 mm²' },
];

// Guía de calibres. ⚠️ Verifica que coincida con tu producto.
export const sizes = [
  { color: '#F4F4F4', name: 'Blanco', awg: '26–24 AWG', mm: '0.1–0.2 mm²', uso: 'Sensores, señales, LEDs' },
  { color: '#E53935', name: 'Rojo', awg: '22–18 AWG', mm: '0.3–0.8 mm²', uso: 'Luces, bocinas, accesorios' },
  { color: '#1E6FD9', name: 'Azul', awg: '16–14 AWG', mm: '1.3–2.0 mm²', uso: 'Bombas, ventiladores, faros' },
  { color: '#FFC928', name: 'Amarillo', awg: '12–10 AWG', mm: '3.3–5.3 mm²', uso: 'Alimentación, inversores, solar' },
];

// Reseñas REALES de tus clientes (por ejemplo, copiadas de tu página de Facebook).
// Mientras esté vacío, la sección no se muestra.
// photo: opcional, ej. '/clientes/juan.jpg' (solo con permiso del cliente); sin foto se ven sus iniciales.
// ago: hace cuánto, ej. '2 sem'. likes: número de reacciones (opcional).
export const reviews: { name: string; text: string; ago?: string; likes?: number; photo?: string }[] = [
  { name: 'Carlos Ramírez', likes: 58, photo: '/clientes/carlos-ramirez.webp', text: 'Una chulada para arreglar el cableado del auto. Te ahorras un buen de tiempo y el empalme queda firme, protegido de la humedad y con un acabado profesional. Ya no tienes que sacar el cautín ni hacer un montón de vueltas con cinta. La verdad, son bastante prácticos y muy fáciles de usar. Vale la pena tenerlos en la caja de herramientas.' },
  { name: 'Francisco Torres', likes: 24, photo: '/clientes/francisco-torres.webp', text: 'Me sacaron de un apuro con la instalación eléctrica de mi camioneta. Con tantito calor quedan unidos los cables y no tienes que preocuparte por que les entre agua. El resultado se ve limpio y resistente. No conocía este tipo de terminales, pero de ahora en adelante no me van a faltar en mis herramientas.' },
  { name: 'Roger Mendoza', likes: 74, photo: '/clientes/roger-mendoza.webp', text: 'Los usé para conectar las luces de mi remolque y quedaron al cien. Me gustó que traen la soldadura integrada y que todo queda bien sellado. Por el precio y la cantidad de piezas que trae el paquete, sí convienen bastante. Los recomiendo.' },
  { name: 'Yovanny Chávez', likes: 32, photo: '/clientes/yovanny-chavez.webp', text: 'Muy buena compra. Antes hacía mis conexiones a la antigua y era bastante latoso. Con estos conectores termino en cuestión de segundos y quedan bien sujetos. Vienen de varios tamaños, así que sirven para diferentes calibres. Bastante útiles para los que nos gusta arreglar nuestras propias cosas.' },
];

export const faqs = [
  {
    q: '¿Necesito cautín o soldar a mano?',
    a: 'No. El conector ya trae el anillo de soldadura adentro. Solo calientas con pistola de calor (o encendedor en emergencia) y la soldadura se funde sola mientras el tubo se encoge.',
  },
  {
    q: '¿Necesito comprar una pistola de calor?',
    a: 'Si compras el Kit 500, te regalamos la Pistola de Calor TermoConecta de 300 W (precio normal $199 MXN), ya incluida en tu pedido. Con los otros kits puedes usar cualquier pistola de calor o, en emergencia, un encendedor.',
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
    a: 'Los anillos de adhesivo en los extremos se derriten y sellan el empalme contra humedad, polvo y sal. Son ideales para autos, motos, botes y exteriores.',
  },
  {
    q: '¿Cuánto tarda el envío?',
    a: 'Enviamos a toda la República. Tu pedido llega en 3 a 5 días hábiles; te mandamos número de guía al despachar.',
  },
  {
    q: '¿Puedo devolverlo?',
    a: 'Sí. Si no quedas satisfecho tienes 30 días para solicitar tu devolución. Escríbenos a contacto@termoconectamx.store y te ayudamos.',
  },
];
