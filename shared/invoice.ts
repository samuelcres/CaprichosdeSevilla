// Factura en PDF. La usan la función /api/factura (borrador adjunto al correo del anfitrión)
// y la página /factura (versión final, con número, importe y datos fiscales).
import { PDFDocument, type PDFFont, StandardFonts, degrees, rgb } from 'pdf-lib';

export type Apartment = 'ibarra' | 'quevedo';
export const APT_NAME: Record<Apartment, string> = { ibarra: 'Capricho de Ibarra', quevedo: 'Capricho de Quevedo' };

/** Lo que escribe el huésped en Contacto. */
export interface InvoiceRequest {
  apartment: Apartment; lang: string; stay: string | null;
  name: string; taxId: string; address: string;
  channel: 'email' | 'whatsapp'; contact: string;
}

export interface InvoiceDoc {
  number: string; date: string; issuer: string[]; client: string[];
  concept: string; total: string; draft?: boolean;
}

export const conceptOf = (r: Pick<InvoiceRequest, 'apartment' | 'stay'>) => [APT_NAME[r.apartment], r.stay].filter(Boolean).join(', ');

/** Datos del huésped dentro del enlace del correo: van tras «#», así que no llegan a ningún servidor. */
export function encodeRequest(r: InvoiceRequest): string {
  const bytes = new TextEncoder().encode(JSON.stringify(r));
  let bin = '';
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function decodeRequest(s: string): InvoiceRequest | null {
  try {
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/'));
    const r = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    return r && typeof r.name === 'string' && r.apartment in APT_NAME ? r : null;
  } catch { return null; }
}

const GREEN = rgb(0.31, 0.435, 0.373);
const INK = rgb(0.11, 0.11, 0.11);
const LINE = rgb(0.79, 0.83, 0.8);

/** Quita lo que la fuente no puede dibujar: primero prueba sin tilde (ł → l) y, si no, «?». */
const charsets = new WeakMap<PDFFont, Set<number>>();
export function drawable(text: string, font: PDFFont): string {
  let known = charsets.get(font);
  if (!known) charsets.set(font, (known = new Set(font.getCharacterSet())));
  const has = (c: string) => known!.has(c.codePointAt(0)!);
  const LOOSE: Record<string, string> = { ł: 'l', Ł: 'L', đ: 'd', Đ: 'D' };
  return Array.from(text.replace(/\s+/g, ' ')).map((c) => {
    if (has(c)) return c;
    const plain = LOOSE[c] ?? c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return plain && Array.from(plain).every(has) ? plain : '?';
  }).join('');
}

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const out: string[] = [];
  let line = '';
  const fits = (s: string) => font.widthOfTextAtSize(s, size) <= width;
  for (let word of drawable(text, font).split(' ')) {
    if (line && !fits(`${line} ${word}`)) { out.push(line); line = ''; }
    while (!fits(word)) {
      let n = word.length - 1;
      while (n > 1 && !fits(word.slice(0, n))) n--;
      out.push(word.slice(0, n)); word = word.slice(n);
    }
    line = line ? `${line} ${word}` : word;
  }
  if (line) out.push(line);
  return out;
}

export interface InvoiceFonts { fontkit: any; regular: ArrayBuffer; bold: ArrayBuffer }

export async function buildInvoicePdf(d: InvoiceDoc, logo: ArrayBuffer | null, fonts?: InvoiceFonts): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  if (fonts) pdf.registerFontkit(fonts.fontkit);
  const regular = fonts ? await pdf.embedFont(fonts.regular, { subset: true }) : await pdf.embedFont(StandardFonts.Helvetica);
  const bold = fonts ? await pdf.embedFont(fonts.bold, { subset: true }) : await pdf.embedFont(StandardFonts.HelveticaBold);
  pdf.setTitle(`Factura ${d.number}`.trim());
  const page = pdf.addPage([595.28, 841.89]);
  const L = 57, R = 538;
  const text = (s: string, x: number, y: number, size = 10, font = regular, color = INK) => page.drawText(drawable(s, font), { x, y, size, font, color });
  const right = (s: string, x: number, y: number, size = 10, font = regular, color = INK) => { const v = drawable(s, font); page.drawText(v, { x: x - font.widthOfTextAtSize(v, size), y, size, font, color }); };
  const block = (label: string, lines: string[], y: number, width: number) => {
    text(label, L, y, 7.5, bold, GREEN); y -= 15;
    lines.filter((l) => l.trim()).forEach((l, i) => {
      const f = i === 0 ? bold : regular;
      for (const part of wrap(l, f, 10, width)) { page.drawText(part, { x: L, y, size: 10, font: f, color: INK }); y -= 14; }
    });
    return y;
  };

  if (d.draft) page.drawText('BORRADOR', { x: 130, y: 250, size: 76, font: bold, color: rgb(0.93, 0.93, 0.93), rotate: degrees(35) });
  if (logo) { const img = await pdf.embedJpg(logo); const w = 122; page.drawImage(img, { x: R - w, y: 790 - (w * img.height) / img.width, width: w, height: (w * img.height) / img.width }); }

  const afterIssuer = block('EMISOR', d.issuer, 782, 320);
  const top = Math.min(afterIssuer - 24, 622);
  const afterClient = block('CLIENTE', d.client, top, 250);
  right(d.number ? `Factura ${d.number}` : 'Factura', R, top - 8, 17, bold, GREEN);
  right(`Fecha de factura: ${d.date}`, R, top - 28);

  let y = Math.min(afterClient - 26, 510);
  page.drawRectangle({ x: L, y: y - 9, width: R - L, height: 26, color: GREEN });
  const white = rgb(1, 1, 1);
  text('Productos / Servicios', L + 9, y, 9.5, bold, white); right('Cantidad', 440, y, 9.5, bold, white); right('Total', R - 9, y, 9.5, bold, white);
  y -= 29;
  right('1', 440, y); right(d.total, R - 9, y);
  for (const part of wrap(d.concept, regular, 10, 320)) { page.drawText(part, { x: L + 9, y, size: 10, font: regular, color: INK }); y -= 14; }
  page.drawLine({ start: { x: L, y }, end: { x: R, y }, thickness: 0.8, color: LINE });
  y -= 24;
  text('Suma total', L + 9, y, 13, bold); right(d.total, R - 9, y, 13, bold);
  text('Factura exenta de IVA - Art. 20.1.23º de la Ley de IVA', L, y - 44, 9);

  page.drawLine({ start: { x: L, y: 62 }, end: { x: R, y: 62 }, thickness: 0.8, color: LINE });
  const grey = rgb(0.33, 0.33, 0.33);
  text('Caprichos de Sevilla · info@caprichosdesevilla.com · +34 664 602 010', L, 48, 8, regular, grey); right('1/1', R, 48, 8, regular, grey);
  return pdf.save({ useObjectStreams: false });
}
