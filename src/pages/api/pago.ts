import type { APIRoute } from 'astro';
import Stripe from 'stripe';
import { site, bundles, upsell } from '../../config/site';

export const prerender = false;

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

const str = (v: unknown, max = 120) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Crea el PaymentIntent. El monto se calcula AQUÍ con los precios de site.ts,
// nunca con lo que mande el navegador.
export const POST: APIRoute = async ({ request }) => {
  const key = process.env.STRIPE_SECRET_KEY ?? import.meta.env.STRIPE_SECRET_KEY;
  if (!key) return json({ error: 'Los pagos aún no están configurados.' }, 503);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Solicitud inválida.' }, 400);
  }

  const bundle = bundles.find((b) => b.id === body.bundle);
  if (!bundle) return json({ error: 'Elige un paquete.' }, 400);
  const gift = Boolean(body.gift) && upsell !== null;

  const c = {
    email: str(body.email),
    firstName: str(body.firstName, 60),
    lastName: str(body.lastName, 60),
    street: str(body.street, 120),
    colonia: str(body.colonia, 80),
    city: str(body.city, 80),
    state: str(body.state, 40),
    postalCode: str(body.postalCode, 5),
    phone: str(body.phone, 20).replace(/\D/g, ''),
  };
  const missing = Object.entries(c).filter(([, v]) => !v).map(([k]) => k);
  if (missing.length) return json({ error: 'Completa todos los campos.', fields: missing }, 400);
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(c.email)) return json({ error: 'Correo inválido.', fields: ['email'] }, 400);
  if (!/^\d{5}$/.test(c.postalCode)) return json({ error: 'El código postal debe tener 5 dígitos.', fields: ['postalCode'] }, 400);
  if (c.phone.length !== 10) return json({ error: 'El teléfono debe tener 10 dígitos.', fields: ['phone'] }, 400);

  const total = bundle.price + (gift && upsell ? upsell.price : 0);
  const description = `${site.name} — ${bundle.name}${gift && upsell ? ` + ${upsell.name}${upsell.price === 0 ? ' (regalo)' : ''}` : ''}`;
  const name = `${c.firstName} ${c.lastName}`;

  try {
    const stripe = new Stripe(key);
    const intent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // centavos
      currency: 'mxn',
      automatic_payment_methods: { enabled: true },
      description,
      receipt_email: c.email,
      shipping: {
        name,
        phone: `+52${c.phone}`,
        address: {
          line1: c.street,
          line2: c.colonia,
          city: c.city,
          state: c.state,
          postal_code: c.postalCode,
          country: 'MX',
        },
      },
      metadata: {
        paquete: bundle.name,
        regalo_pistola: gift ? 'sí' : 'no',
        envio: 'FedEx gratis',
        email: c.email,
        telefono: `+52${c.phone}`,
        nombre: name,
        total_mxn: String(total),
      },
    });
    return json({ clientSecret: intent.client_secret });
  } catch (err) {
    console.error('Stripe error', err);
    return json({ error: 'No se pudo iniciar el pago. Intenta de nuevo.' }, 502);
  }
};
