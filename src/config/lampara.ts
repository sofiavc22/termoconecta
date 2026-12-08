// Lámpara flexible TermoConecta: datos de su página tipo listicle (/lampara).
// Las imágenes vacías se muestran como espacio "Foto pendiente" hasta que tengamos las fotos reales.

export const lampara = {
  name: 'Lámpara Flexible TermoConecta',
  // A dónde lleva el botón de compra. Vacío = el botón baja al cuadro de oferta.
  buyUrl: '',
  // Imágenes por razón (1 a 7) y del cuadro de oferta. '' = pendiente.
  images: {
    r1: '', r2: '', r3: '', r4: '', r5: '', r6: '',
    offer: '',
  } as Record<string, string>,
  // Reseñas reales de clientes de la lámpara. Vacío = la sección no se muestra.
  reviews: [] as { name: string; photo?: string; stars?: number; text: string }[],
};
