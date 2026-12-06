// Correos de pedido (vendedor y cliente). Se envían con Resend (resend.com).
import { site } from '../config/site';

type Order = {
  id: string;
  total: number;
  description: string;
  paquete: string;
  regalo: boolean;
  email: string;
  phone: string;
  name: string;
  address: { line1?: string | null; line2?: string | null; city?: string | null; state?: string | null; postal_code?: string | null };
  method: string;
  live: boolean;
};

const mxn = (n: number) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(n) + ' MXN';
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const shell = (title: string, body: string) => `<!doctype html><html lang="es"><body style="margin:0;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;color:#222">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" style="max-width:560px;background:#fff;border-radius:12px;overflow:hidden">
<tr><td align="center" style="padding:22px 20px 10px"><img src="${site.url}/logo-termoconecta-720.png" width="200" alt="${site.name}" style="display:block;width:200px;height:auto"></td></tr>
<tr><td style="padding:6px 28px 4px"><h1 style="font-size:22px;margin:0 0 14px;color:#0b1b33">${title}</h1>${body}</td></tr>
<tr><td style="padding:18px 28px 26px;font-size:12px;color:#8a94a6;border-top:1px solid #eee">${site.name} · Envío gratis por FedEx a todo México · Garantía de 30 días</td></tr>
</table></td></tr></table></body></html>`;

const addrLines = (o: Order) =>
  [o.name, o.address.line1, o.address.line2 ? `Col. ${o.address.line2}` : '', `${o.address.city ?? ''}, ${o.address.state ?? ''}`, `C.P. ${o.address.postal_code ?? ''}`, 'México', `Tel. ${o.phone}`]
    .filter(Boolean).map((l) => esc(String(l)));

export function customerEmail(o: Order) {
  const body = `
<p style="font-size:15px;line-height:1.6;margin:0 0 14px">¡Hola ${esc(o.name.split(' ')[0])}! Recibimos tu pago y ya estamos preparando tu pedido.</p>
<table role="presentation" width="100%" style="background:#f7f8fa;border-radius:8px;font-size:14px;margin:0 0 16px"><tr><td style="padding:14px 16px">
<b>Pedido:</b> ${esc(o.id.slice(-8).toUpperCase())}<br>
<b>Productos:</b> ${esc(o.paquete)}${o.regalo ? ' + Pistola de Calor TermoConecta (regalo)' : ''}<br>
<b>Envío:</b> Gratis por FedEx<br>
<b>Total pagado:</b> ${mxn(o.total)}
</td></tr></table>
<p style="font-size:14px;margin:0 0 6px"><b>Lo enviaremos a:</b></p>
<p style="font-size:14px;line-height:1.5;margin:0 0 16px">${addrLines(o).join('<br>')}</p>
<p style="font-size:14px;line-height:1.6;margin:0 0 14px">Te mandaremos tu número de guía de FedEx en cuanto salga tu paquete. Si algún dato de envío está mal, responde a este correo lo antes posible.</p>
<p style="font-size:14px;line-height:1.6;margin:0">¡Gracias por tu compra!<br>Equipo ${site.name}</p>`;
  return { subject: `¡Gracias por tu compra! Pedido ${o.id.slice(-8).toUpperCase()} · ${site.name}`, html: shell('¡Tu pedido está confirmado!', body) };
}

export function sellerEmail(o: Order) {
  const dash = `https://dashboard.stripe.com/${o.live ? '' : 'test/'}payments/${o.id}`;
  const body = `
<p style="font-size:15px;margin:0 0 14px">${o.live ? '' : '<b style="color:#c00">[PRUEBA] </b>'}Entró un pedido nuevo por <b>${mxn(o.total)}</b> (${esc(o.method)}).</p>
<table role="presentation" width="100%" style="background:#f7f8fa;border-radius:8px;font-size:14px;margin:0 0 16px"><tr><td style="padding:14px 16px">
<b>Paquete:</b> ${esc(o.paquete)}<br>
<b>Pistola de regalo:</b> ${o.regalo ? 'SÍ, incluir' : 'No'}<br>
<b>Correo:</b> ${esc(o.email)}<br>
<b>Teléfono:</b> ${esc(o.phone)}
</td></tr></table>
<p style="font-size:14px;margin:0 0 6px"><b>Dirección para la guía de FedEx:</b></p>
<p style="font-size:15px;line-height:1.5;margin:0 0 16px;background:#fff8e6;border:1px dashed #e0b000;border-radius:8px;padding:12px 14px">${addrLines(o).join('<br>')}</p>
<p style="font-size:14px;margin:0"><a href="${dash}" style="color:#1a73e8">Ver el pago en Stripe →</a></p>`;
  return { subject: `${o.live ? '' : '[PRUEBA] '}🛒 Nuevo pedido ${mxn(o.total)} · ${o.paquete}${o.regalo ? ' + pistola' : ''}`, html: shell('Nuevo pedido', body) };
}

export async function sendEmail(to: string, msg: { subject: string; html: string }, replyTo?: string) {
  const key = process.env.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM ?? import.meta.env.EMAIL_FROM ?? `${site.name} <onboarding@resend.dev>`;
  if (!key) { console.warn('RESEND_API_KEY no configurada: no se envió', msg.subject); return false; }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject: msg.subject, html: msg.html, ...(replyTo ? { reply_to: replyTo } : {}) }),
  });
  if (!res.ok) console.error('Resend error', res.status, await res.text());
  return res.ok;
}

export type { Order };
