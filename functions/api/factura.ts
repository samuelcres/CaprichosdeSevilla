// Cloudflare Pages Function: POST /api/factura
// El huésped pide factura desde Contacto. Se avisa por correo SOLO al anfitrión, con un borrador
// en PDF y un enlace a /factura para poner el número y el importe. Al huésped no se le envía nada.
//
// Variables en Cloudflare (Settings > Variables and Secrets):
//   RESEND_API_KEY  clave de resend.com
//   FACTURAS_EMAIL  correo del anfitrión; sin dominio propio verificado, el mismo de la cuenta de Resend
//   FACTURAS_FROM   opcional, remitente de un dominio verificado
// Sin ellas responde 503 y la app ofrece mandar los datos por WhatsApp o correo.
import { APT_NAME, type InvoiceRequest, buildInvoicePdf, conceptOf, encodeRequest } from '../../shared/invoice';

interface Env {
  RESEND_API_KEY?: string; FACTURAS_EMAIL?: string; FACTURAS_FROM?: string;
  ASSETS?: { fetch: (url: string) => Promise<Response> };
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
const field = (v: unknown, max: number) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim().slice(0, max) : '');

function base64(bytes: Uint8Array): string {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  if (!env.RESEND_API_KEY || !env.FACTURAS_EMAIL) return json({ error: 'not-configured' }, 503);
  const url = new URL(request.url);
  // Solo desde la propia web.
  if (request.headers.get('origin') !== url.origin) return json({ error: 'forbidden' }, 403);

  let body: any;
  try { body = await request.json(); } catch { return json({ error: 'bad-request' }, 400); }
  // Campo oculto que solo rellenan los robots.
  if (body?.website) return json({ ok: true });

  const r: InvoiceRequest = {
    apartment: body?.apartment in APT_NAME ? body.apartment : 'ibarra',
    lang: field(body?.lang, 2) || 'es',
    stay: field(body?.stay, 40) || null,
    name: field(body?.name, 120), taxId: field(body?.taxId, 40), address: field(body?.address, 200),
    channel: body?.channel === 'whatsapp' ? 'whatsapp' : 'email',
    contact: field(body?.contact, 120),
  };
  const validContact = r.channel === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.contact) : r.contact.replace(/\D/g, '').length >= 7;
  if (!r.name || !r.taxId || !r.address || !validContact) return json({ error: 'missing-fields' }, 400);

  const date = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date());
  // Si el borrador fallase, el aviso se manda igual.
  let pdf: Uint8Array | null = null;
  try {
    const logo = await env.ASSETS?.fetch(`${url.origin}/factura-logo.jpg`).then((x) => (x.ok ? x.arrayBuffer() : null));
    pdf = await buildInvoicePdf({ number: '', date, issuer: ['Apartamentos Caprichos de Sevilla'], client: [r.name, r.taxId, r.address], concept: conceptOf(r), total: '(pendiente)', draft: true }, logo ?? null);
  } catch { /* sin adjunto */ }

  const link = `${url.origin}/factura#${encodeRequest(r)}`;
  const where = r.channel === 'email' ? 'Correo' : 'WhatsApp';
  const rows: [string, string][] = [['Apartamento', APT_NAME[r.apartment]], ['Estancia', r.stay ?? 'No indicada'], ['Nombre o empresa', r.name], ['NIF, CIF o pasaporte', r.taxId], ['Dirección', r.address], [`Quiere recibirla por ${where}`, r.contact]];
  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1c1c1c;max-width:560px">
<p>Un huésped ha pedido factura. Todavía no se le ha enviado nada.</p>
<table style="border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:4px 14px 4px 0;color:#666">${esc(k)}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`).join('')}</table>
<p style="margin:22px 0"><a href="${link}" style="background:#ED6B2C;color:#fff;padding:12px 18px;border-radius:10px;text-decoration:none;font-weight:bold">Poner importe y número</a></p>
<p style="color:#666;font-size:13px">${pdf ? 'Va adjunto un borrador. ' : ''}Comprueba la reserva y el importe cobrado antes de enviarla.</p></div>`;
  const text = `Un huésped ha pedido factura. Todavía no se le ha enviado nada.\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nPoner importe y número: ${link}`;

  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([r, date])));
  const key = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      // Si el huésped pulsa dos veces, Resend no repite el correo.
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json', 'idempotency-key': `factura-${key}` },
      body: JSON.stringify({
        from: env.FACTURAS_FROM || 'Caprichos de Sevilla <onboarding@resend.dev>',
        to: [env.FACTURAS_EMAIL],
        ...(r.channel === 'email' ? { reply_to: r.contact } : {}),
        subject: `Factura pedida · ${r.name} · ${APT_NAME[r.apartment]}`,
        html, text,
        ...(pdf ? { attachments: [{ filename: 'factura-borrador.pdf', content: base64(pdf) }] } : {}),
      }),
    });
    if (!res.ok) { console.error('resend', res.status, await res.text()); return json({ error: 'send-failed' }, 502); }
    return json({ ok: true });
  } catch { return json({ error: 'send-failed' }, 502); }
}
