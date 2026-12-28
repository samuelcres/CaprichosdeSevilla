// Cloudflare Pages Function: GET /api/events?date=YYYY-MM-DD&lang=es&apartment=ibarra
//
// Fuente principal: la agenda de Visita Sevilla, la web oficial de turismo de la
// ciudad (sin clave). Se quedan los eventos de ese día y se completan con su ficha
// (texto, hora, entradas y coordenadas para la distancia desde el apartamento).
// Si además existe TICKETMASTER_API_KEY, se añaden también los de Ticketmaster.
// Si el proyecto tiene Workers AI enlazado (binding AI), se traducen los textos.

import { placeFor, scheduleFor } from '../lib/visitaSchedule';

type Lang = 'es' | 'en' | 'fr' | 'de' | 'it' | 'zh' | 'pl' | 'pt';

interface Env {
  TICKETMASTER_API_KEY?: string;
  AI?: { run: (model: string, input: unknown) => Promise<any> };
}

const APARTMENTS: Record<string, { lat: number; lng: number }> = {
  ibarra: { lat: 37.3889, lng: -5.9885 },
  quevedo: { lat: 37.3954, lng: -5.993 },
};

const TM_LOCALE: Record<Lang, string> = {
  es: 'es-es,*',
  en: 'en-us,*',
  fr: 'fr-fr,*',
  de: 'de-de,*',
  it: 'it-it,*',
  zh: 'en-us,*',
  pl: 'pl-pl,*',
  pt: 'pt-br,*',
};

const LANG_NAME: Record<Lang, string> = {
  es: 'Spanish',
  en: 'English',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  zh: 'Simplified Chinese',
  pl: 'Polish',
  pt: 'Portuguese (neutral, understood in Brazil and Portugal)',
};

const CACHE_SECONDS = 3 * 60 * 60; // 3 horas

export interface LiveEvent {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD (hora local de Sevilla)
  time?: string; // HH:mm
  hours?: string; // horario de ese día: «10:00–14:00 · 16:00–19:00» o «17:00 · 19:30»
  category?: string;
  genre?: string;
  description?: string;
  image?: string;
  url?: string;
  price?: { min?: number; max?: number; currency: string };
  venue?: {
    name: string;
    address?: string;
    lat?: number;
    lng?: number;
  };
  distance?: {
    km: number; // en línea recta
    walkMinutes: number;
    taxiMinutes: number;
  };
  rating?: number; // reservado: la fuente actual no da valoraciones
  source: 'ticketmaster' | 'visitasevilla';
}

function json(body: unknown, status = 200, maxAge = 0) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': maxAge ? `public, max-age=${maxAge}` : 'no-store',
    },
  });
}

function haversineKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const R = 6371;
  const toRad = (x: number) => (x * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

// Estimaciones prudentes para el centro de Sevilla:
// a pie ~4,8 km/h y calles un 30 % más largas que la línea recta;
// taxi ~18 km/h de media urbana, recorrido un 40 % más largo, +3 min de espera.
export function estimateDistance(from: { lat: number; lng: number }, to: { lat: number; lng: number }) {
  const km = haversineKm(from, to);
  const walkMinutes = Math.max(1, Math.round(((km * 1.3) / 4.8) * 60));
  const taxiMinutes = Math.max(3, Math.round(((km * 1.4) / 18) * 60) + 3);
  return { km: Math.round(km * 10) / 10, walkMinutes, taxiMinutes };
}

function stripHtml(s?: string) {
  return s?.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || undefined;
}

function pickImage(images: any[] | undefined) {
  if (!images?.length) return undefined;
  const wide = images
    .filter((i) => i.ratio === '16_9' && i.width >= 500)
    .sort((a, b) => a.width - b.width);
  return (wide[0] || images[0])?.url;
}

export function mapTicketmasterEvent(e: any, date: string, from?: { lat: number; lng: number }): LiveEvent | null {
  const localDate = e?.dates?.start?.localDate;
  if (localDate && localDate !== date) return null;

  const v = e?._embedded?.venues?.[0];
  const lat = v?.location?.latitude ? Number(v.location.latitude) : undefined;
  const lng = v?.location?.longitude ? Number(v.location.longitude) : undefined;
  const cls = e?.classifications?.[0];
  const pr = e?.priceRanges?.[0];
  const clean = (x?: string) => (x && x !== 'Undefined' ? x : undefined);

  const ev: LiveEvent = {
    id: String(e.id),
    name: String(e.name || '').trim(),
    date: localDate || date,
    time: e?.dates?.start?.localTime?.slice(0, 5),
    category: clean(cls?.segment?.name),
    genre: clean(cls?.genre?.name),
    description: stripHtml(e.description || e.info || e.pleaseNote),
    image: pickImage(e.images),
    url: e.url,
    price: pr ? { min: pr.min, max: pr.max, currency: pr.currency || 'EUR' } : undefined,
    venue: v
      ? {
          name: v.name,
          address: [v.address?.line1, v.city?.name].filter(Boolean).join(', ') || undefined,
          lat,
          lng,
        }
      : undefined,
    source: 'ticketmaster',
  };

  if (from && lat !== undefined && lng !== undefined && !Number.isNaN(lat) && !Number.isNaN(lng)) {
    ev.distance = estimateDistance(from, { lat, lng });
  }
  return ev;
}

// Ventana UTC que cubre el día completo en hora de Madrid (UTC+1/+2)
function utcWindow(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  const start = new Date(d.getTime() - 2 * 3600 * 1000);
  const end = new Date(d.getTime() + 24 * 3600 * 1000 - 1000);
  const fmt = (x: Date) => x.toISOString().replace(/\.\d{3}Z$/, 'Z');
  return { start: fmt(start), end: fmt(end) };
}

async function translateEvents(env: Env, events: LiveEvent[], lang: Lang) {
  if (!env.AI) return;
  const target = LANG_NAME[lang];
  const jobs = events
    .filter((e) => e.description)
    .slice(0, 15)
    .map(async (e) => {
      try {
        const out = await env.AI!.run('@cf/meta/llama-3.1-8b-instruct', {
          messages: [
            {
              role: 'system',
              content: `You translate short event descriptions for hotel guests into ${target}. Keep names of artists, shows and venues unchanged. If the text is already in ${target}, return it unchanged. Reply with the translated text only, at most 3 sentences.`,
            },
            { role: 'user', content: e.description!.slice(0, 1200) },
          ],
          max_tokens: 300,
        });
        const text = typeof out?.response === 'string' ? out.response.trim() : '';
        if (text) e.description = text;
      } catch {
        // si falla la traducción se deja el texto original
      }
    });
  await Promise.all(jobs);
}


// ───────────── Visita Sevilla (web oficial de turismo del Ayuntamiento) ─────────────
// Su agenda «Ahora en Sevilla» (https://visitasevilla.es/ahora-en-sevilla/) reúne lo que
// interesa a un visitante: conciertos, flamenco, exposiciones, ópera, Navidad, mercadillos…
// Cada tarjeta trae categoría, fechas («dd.mm.aa» o «dd.mm.aa-dd.mm.aa»), título e imagen;
// la ficha de cada evento añade descripción, hora, enlace de entradas y coordenadas.
const VS = 'https://visitasevilla.es';
const UA = {
  'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
  accept: 'text/html,application/xhtml+xml', 'accept-language': 'es-ES,es;q=0.9',
};
const decode = (t: string) => t
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#8211;/g, '–').replace(/&#8217;/g, '’').replace(/&#8216;/g, '‘')
  .replace(/&#8230;/g, '…').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
const text = (h: string) => decode(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

interface VsItem { url: string; slug: string; title: string; category: string; start: string; end: string; image?: string }

const ymd = (d: string, m: string, y: string) => `20${y}-${m}-${d}`;
export function parseVisitaList(html: string): VsItem[] {
  const out: VsItem[] = [];
  for (const art of html.split('<article').slice(1)) {
    const block = art.split('</article>')[0];
    const link = block.match(/href="(https:\/\/visitasevilla\.es\/evento\/([^"/]+)\/?)"/);
    const title = block.match(/block__title[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/)?.[1];
    const fecha = block.match(/evento-fecha[^>]*>([\s\S]*?)<\/span>/)?.[1];
    if (!link || !title || !fecha) continue;
    const ds = [...text(fecha).matchAll(/(\d{2})\.(\d{2})\.(\d{2})/g)].map((m) => ymd(m[1], m[2], m[3]));
    if (!ds.length) continue;
    const img = block.match(/background-image:\s*url\(([^)]+)\)/)?.[1];
    out.push({
      url: link[1], slug: link[2], title: text(title),
      category: text(block.match(/cat-item[^>]*>([\s\S]*?)<\/span>/)?.[1] ?? ''),
      start: ds[0], end: ds[ds.length - 1],
      image: img ? img.replace(/^["']|["']$/g, '').replace(/^http:/, 'https:') : undefined,
    });
  }
  return out;
}

// Mercadillos que duran años pero son un día concreto: «Todos los jueves», «Domingos por la mañana»,
// «De miércoles a sábado», «3er domingo de cada mes»…
const WD = ['dom', 'lun', 'mar', 'mie', 'jue', 'vie', 'sab'];
const wdIndex = (w: string) => WD.indexOf(w.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').slice(0, 3));
export function happensOn(title: string, date: string): boolean {
  const t = title.toLowerCase();
  const day = new Date(`${date}T12:00:00Z`);
  const wd = day.getUTCDay();
  const nth = t.match(/(\d)\s*(?:er|º|ª|°|o|a)?\.?\s*(domingo|lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado)s?\s+de\s+cada\s+mes/);
  if (nth) return wdIndex(nth[2]) === wd && Math.ceil(day.getUTCDate() / 7) === Number(nth[1]);
  const range = t.match(/de\s+(domingo|lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado)\s+a\s+(domingo|lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bado)/);
  if (range) {
    const a = wdIndex(range[1]), b = wdIndex(range[2]);
    return a <= b ? wd >= a && wd <= b : wd >= a || wd <= b;
  }
  const named = [...t.matchAll(/\b(domingos?|lunes|martes|mi[ée]rcoles|jueves|viernes|s[áa]bados?)\b/g)].map((m) => wdIndex(m[1]));
  if (named.length) return named.includes(wd);
  return true;
}

/** Texto de la ficha, línea a línea, sin menús ni pie (ahí sale el horario de la oficina de turismo). */
function eventLines(page: string): string[] {
  const from = page.search(/<[^>]*evento-descripcion/);
  if (from < 0) return [];
  const body = page.slice(page.indexOf('>', from) + 1);
  const ends = [body.search(/maps\?q=/), body.search(/<footer/i), 30000].filter((n) => n >= 0);
  return body.slice(0, Math.min(...ends))
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/\s+/g, ' ')
    .replace(/<br\s*\/?>|<\/(?:p|li|div|h\d|tr|td)>/gi, '\n')
    .replace(/<[^>]*(?:>|$)/g, ' ')
    .split('\n').map((l) => decode(l).replace(/\s+/g, ' ').trim()).filter(Boolean);
}

const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

async function cachedText(url: string, seconds: number): Promise<string | null> {
  try {
    const r = await fetch(url, { headers: UA, cf: { cacheTtl: seconds, cacheEverything: true } } as RequestInit);
    return r.ok ? await r.text() : null;
  } catch {
    return null;
  }
}

async function visitaEvents(date: string, from: { lat: number; lng: number }): Promise<LiveEvent[]> {
  const html = await cachedText(`${VS}/ahora-en-sevilla/`, 3 * 3600);
  if (!html) return [];
  const list = parseVisitaList(html).filter((it) => it.start <= date && date <= it.end && happensOn(it.title, date));
  // Primero lo que es solo ese día o pocos días (conciertos, espectáculos); luego exposiciones y mercadillos.
  list.sort((a, b) => days(a.start, a.end) - days(b.start, b.end));
  const events = await Promise.all(list.slice(0, 20).map(async (it): Promise<LiveEvent | null> => {
    const page = await cachedText(it.url, 12 * 3600);
    const desc = page?.match(/evento-descripcion[^>]*>([\s\S]*?)<\/div>/)?.[1];
    const ticket = page?.match(/class="btn evento-ticket"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*class="btn evento-ticket"/);
    const geo = page?.match(/maps\?q=(-?\d+\.\d+),\s*(?:%20)?(-?\d+\.\d+)/);
    const hora = page ? text(page).match(/Hora:?\s*(\d{1,2})[.:h](\d{2})/i) : null;
    const lat = geo ? Number(geo[1]) : NaN, lng = geo ? Number(geo[2]) : NaN;
    const lines = page ? eventLines(page) : [];
    const plan = scheduleFor(lines, date);
    if (plan.closed) return null; // la ficha dice que ese día no abre
    const place = placeFor(/fibes/i.test(it.category) ? `${it.title} FIBES` : it.title, lines, Number.isFinite(lat) ? lat : undefined, Number.isFinite(lng) ? lng : undefined);
    const description = desc ? text(desc) : undefined;
    const ev: LiveEvent = {
      id: `vs-${it.slug}`,
      name: it.title,
      date,
      time: plan.hours?.slice(0, 5) ?? (hora ? `${hora[1].padStart(2, '0')}:${hora[2]}` : undefined),
      hours: plan.hours,
      category: it.category || undefined,
      description: description && description.length > 3 ? description : undefined,
      image: it.image,
      url: ticket ? decode(ticket[1] || ticket[2]) : it.url,
      venue: Number.isFinite(lat) || place
        ? { name: place ?? '', lat: Number.isFinite(lat) ? lat : undefined, lng: Number.isFinite(lng) ? lng : undefined }
        : undefined,
      source: 'visitasevilla',
    };
    if (Number.isFinite(lat) && Number.isFinite(lng)) ev.distance = estimateDistance(from, { lat, lng });
    return ev;
  }));
  return events.filter((e): e is LiveEvent => !!e);
}

async function ticketmasterEvents(env: Env, date: string, lang: Lang, from: { lat: number; lng: number }): Promise<LiveEvent[]> {
  if (!env.TICKETMASTER_API_KEY) return [];
  const { start, end } = utcWindow(date);
  const tm = new URL('https://app.ticketmaster.com/discovery/v2/events.json');
  tm.searchParams.set('apikey', env.TICKETMASTER_API_KEY!);
  tm.searchParams.set('countryCode', 'ES');
  tm.searchParams.set('city', 'Sevilla');
  tm.searchParams.set('startDateTime', start);
  tm.searchParams.set('endDateTime', end);
  tm.searchParams.set('locale', TM_LOCALE[lang]);
  tm.searchParams.set('sort', 'date,asc');
  tm.searchParams.set('size', '60');

  let raw: any;
  try {
    const r = await fetch(tm.toString(), { headers: { accept: 'application/json' } });
    if (!r.ok) return [];
    raw = await r.json();
  } catch {
    return [];
  }

  const seen = new Set<string>();
  const events: LiveEvent[] = [];
  for (const e of raw?._embedded?.events || []) {
    const ev = mapTicketmasterEvent(e, date, from);
    if (!ev) continue;
    // Ticketmaster repite a veces el mismo espectáculo (varias zonas/precios)
    const key = `${ev.name}|${ev.time}|${ev.venue?.name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    events.push(ev);
  }

  return events;
}

export async function onRequestGet(context: { request: Request; env: Env; waitUntil: (p: Promise<any>) => void }) {
  const { request, env, waitUntil } = context;
  const url = new URL(request.url);
  const date = url.searchParams.get('date') || '';
  const lang = (url.searchParams.get('lang') || 'es') as Lang;
  const apartment = url.searchParams.get('apartment') || 'ibarra';

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return json({ error: 'bad date' }, 400);
  if (!(lang in TM_LOCALE)) return json({ error: 'bad lang' }, 400);
  const from = APARTMENTS[apartment] || APARTMENTS.ibarra;

  // Caché del borde: misma fecha + idioma + apartamento
  const cache = (caches as any).default as Cache;
  const cacheKey = new Request(`https://cache.local/events/v6/${date}/${lang}/${apartment}`);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const [agenda, tm] = await Promise.all([
    visitaEvents(date, from).catch(() => [] as LiveEvent[]),
    ticketmasterEvents(env, date, lang, from).catch(() => [] as LiveEvent[]),
  ]);
  // Sin duplicados (mismo nombre): manda Visita Sevilla
  const names = new Set(agenda.map((e) => e.name.toLowerCase()));
  const events = [...agenda, ...tm.filter((e) => !names.has(e.name.toLowerCase()))];

  if (lang !== 'es') await translateEvents(env, events, lang);

  const sources = ['Visita Sevilla', ...(tm.length ? ['Ticketmaster'] : [])].join(' · ');
  const res = json({ configured: true, source: sources, events }, 200, 900);
  waitUntil(cache.put(cacheKey, new Response(res.clone().body, {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': `public, max-age=${CACHE_SECONDS}` },
  })));
  return res;
}
