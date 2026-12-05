import type { APIRoute } from 'astro';
import Stripe from 'stripe';
import { customerEmail, sellerEmail, sendEmail, type Order } from '../../lib/emails';

export const prerender = false;

const env = (k: string) => process.env[k] ?? (import.meta.env as Record<string, string | undefined>)[k];

// Stripe llama aquí cuando un pago se confirma (tarjeta al instante; OXXO cuando el cliente paga).
export const POST: APIRoute = async ({ request }) => {
  const key = env('STRIPE_SECRET_KEY');
  const whsec = env('STRIPE_WEBHOOK_SECRET');
  if (!key || !whsec) return new Response('Webhook no configurado', { status: 503 });

  const stripe = new Stripe(key);
  const raw = await request.text();
  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(raw, request.headers.get('stripe-signature') ?? '', whsec);
  } catch {
    return new Response('Firma inválida', { status: 400 });
  }

  if (event.type === 'payment_intent.succeeded') {
    const pi = event.data.object as Stripe.PaymentIntent;
    const md = pi.metadata ?? {};
    const order: Order = {
      id: pi.id,
      total: pi.amount_received / 100,
      description: pi.description ?? '',
      paquete: md.paquete ?? pi.description ?? 'Pedido',
      regalo: md.regalo_pistola === 'sí',
      email: md.email ?? pi.receipt_email ?? '',
      phone: md.telefono ?? pi.shipping?.phone ?? '',
      name: pi.shipping?.name ?? md.nombre ?? '',
      address: pi.shipping?.address ?? {},
      method: (pi.payment_method_types ?? []).includes('oxxo') && pi.payment_method_types.length === 1 ? 'OXXO' : 'pago en línea',
      live: event.livemode,
    };
    const seller = env('ORDER_NOTIFY_EMAIL');
    const jobs: Promise<boolean>[] = [];
    if (seller) jobs.push(sendEmail(seller, sellerEmail(order), order.email || undefined));
    if (order.email) jobs.push(sendEmail(order.email, customerEmail(order), seller || undefined));
    await Promise.allSettled(jobs);
  }
  return new Response('ok');
};
