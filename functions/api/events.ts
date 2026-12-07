// Cloudflare Pages Function: GET /api/events?date=YYYY-MM-DD&lang=es&apartment=ibarra
//
// Fuente principal: Agenda Cultural de Andalucía (Junta de Andalucía), página de
// Sevilla. No necesita clave: se lee la lista pública, se quedan los eventos de
// Sevilla capital de ese día y se completan con la ficha de cada evento (texto)
// y del espacio (coordenadas, para la distancia desde el apartamento).
// Si además existe TICKETMASTER_API_KEY, se añaden también los de Ticketmaster.
// Si el proyecto tiene Workers AI enlazado (binding AI), se traducen los textos.

type Lang = 'es' | 'en' | 'fr' | 'de' | 'it' | 'zh';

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
};

const LANG_NAME: Record<Lang, string> = {
  es: 'Spanish',
  en: 'English',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  zh: 'Simplified Chinese',
};

const CACHE_SECONDS = 3 * 60 * 60; // 3 horas

export interface LiveEvent {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD (hora local de Sevilla)
  time?: string; // HH:mm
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
  source: 'ticketmaster' | 'agenda-andalucia';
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


// ───────────── Agenda Cultural de Andalucía ─────────────
const AGENDA = 'https://www.juntadeandalucia.es/aaiicc/agendaculturaldeandalucia';
const UA = { 'user-agent': 'Mozilla/5.0 (compatible; CaprichosDeSevilla/1.0; +https://caprichosdesevilla.pages.dev)', accept: 'text/html' };
const MONTHS: Record<string, string> = { enero: '01', febrero: '02', marzo: '03', abril: '04', mayo: '05', junio: '06', julio: '07', agosto: '08', septiembre: '09', octubre: '10', noviembre: '11', diciembre: '12' };
const LIST_PAGES = 14; // ≈ 9 eventos por página: cubre de sobra las próximas dos semanas
const MAX_SPAN_DAYS = 14; // fuera quedan las visitas «permanentes» que duran meses o años

interface AgendaItem { slug: string; title: string; start: string; end: string; image?: string; venue: string; city: string; venueSlug?: string; when?: string }

const decode = (t: string) => t
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
const text = (h: string) => decode(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

export function parseAgendaList(html: string): AgendaItem[] {
  const out: AgendaItem[] = [];
  for (const art of html.split('<article').slice(1)) {
    const block = art.split('</article>')[0];
    const slug = block.match(/href="\/aaiicc\/agendaculturaldeandalucia\/evento\/([^"]+)"/)?.[1];
    const title = block.match(/class="headline[^"]*"[^>]*>\s*<a[^>]*>([\s\S]*?)<\/a>/)?.[1];
    if (!slug || !title) continue;
    // Bloque de fecha: «15 Diciembre 2026» o «05 Diciembre 2026 al 13 Diciembre 2026»
    const dates = [...block.matchAll(/text-4xl[^>]*>\s*(\d{1,2})\s*<\/div>\s*<div>\s*<div[^>]*>\s*([A-Za-zñÑ]+)\s*<\/div>\s*<div[^>]*>\s*(\d{4})/g)]
      .map((m) => { const mm = MONTHS[m[2].toLowerCase()]; return mm ? `${m[3]}-${mm}-${m[1].padStart(2, '0')}` : ''; })
      .filter(Boolean);
    if (!dates.length) continue;
    const venueM = block.match(/href="\/aaiicc\/agendaculturaldeandalucia\/espacios\/([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    const venueFull = venueM ? text(venueM[2]) : '';
    // «Teatro Central - Sevilla», «Belén… - Alcalá del Río (Sevilla)», «Monasterio de la Cartuja. Sevilla - Sevilla»
    const cut = venueFull.lastIndexOf(' - ');
    const venue = cut > 0 ? venueFull.slice(0, cut).trim() : venueFull;
    const city = (cut > 0 ? venueFull.slice(cut + 3) : '').replace(/\s*\(Sevilla\)\s*$/i, '').trim();
    const img = block.match(/<img[^>]+src="([^"]+)"/)?.[1];
    const clock = block.match(/fa-clock[\s\S]*?class="text_base"[^>]*>([\s\S]*?)<\/div>\s*<\/div>/)?.[1];
    out.push({
      slug, title: text(title), start: dates[0], end: dates[dates.length - 1],
      image: img ? new URL(decode(img), 'https://www.juntadeandalucia.es').toString() : undefined,
      venue, city, venueSlug: venueM?.[1], when: clock ? text(clock) : undefined,
    });
  }
  return out;
}

const days = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);

function timeFor(when: string | undefined, date: string): string | undefined {
  if (!when) return undefined;
  const [y, m, d] = date.split('-');
  const same = when.match(new RegExp(`${d}/${m}/${y}\\s*-\\s*(\\d{1,2}:\\d{2})`));
  const any = same ?? when.match(/\b(\d{1,2}:\d{2})\b/);
  return any ? any[1].padStart(5, '0') : undefined;
}

async function cachedText(url: string, seconds: number): Promise<string | null> {
  const cache = (caches as any).default as Cache;
  const key = new Request(`https://cache.local/agenda/v1/${encodeURIComponent(url)}`);
  const hit = await cache.match(key);
  if (hit) return hit.text();
  try {
    const r = await fetch(url, { headers: UA });
    if (!r.ok) return null;
    const body = await r.text();
    await cache.put(key, new Response(body, { headers: { 'cache-control': `public, max-age=${seconds}` } }));
    return body;
  } catch {
    return null;
  }
}

async function agendaList(): Promise<AgendaItem[]> {
  const pages = await Promise.all(Array.from({ length: LIST_PAGES }, (_, p) => cachedText(`${AGENDA}/sevilla${p ? `?page=${p}` : ''}`, 6 * 3600)));
  const seen = new Set<string>();
  const all: AgendaItem[] = [];
  for (const h of pages) for (const it of h ? parseAgendaList(h) : []) if (!seen.has(it.slug)) { seen.add(it.slug); all.push(it); }
  return all;
}

async function agendaEvents(date: string, from: { lat: number; lng: number }): Promise<LiveEvent[]> {
  const list = (await agendaList()).filter((it) =>
    it.city.toLowerCase() === 'sevilla' && it.start <= date && date <= it.end && days(it.start, it.end) <= MAX_SPAN_DAYS);
  const events = await Promise.all(list.slice(0, 25).map(async (it): Promise<LiveEvent> => {
    const [page, venuePage] = await Promise.all([
      cachedText(`${AGENDA}/evento/${it.slug}`, 24 * 3600),
      it.venueSlug ? cachedText(`${AGENDA}/espacios/${it.venueSlug}`, 7 * 24 * 3600) : Promise.resolve(null),
    ]);
    const og = (p: string) => page?.match(new RegExp(`<meta[^>]+property="og:${p}"[^>]+content="([^"]*)"`))?.[1];
    const desc = og('description') ? decode(og('description')!) : undefined;
    const street = og('street_address') ? decode(og('street_address')!) : undefined;
    const lat = Number(venuePage?.match(/"latitude":\s*"?(-?\d+\.\d+)/)?.[1]);
    const lng = Number(venuePage?.match(/"longitude":\s*"?(-?\d+\.\d+)/)?.[1]);
    const ev: LiveEvent = {
      id: `aca-${it.slug}`,
      name: it.title,
      date,
      time: timeFor(it.when, date),
      description: desc && desc.length > 3 ? desc : undefined,
      image: it.image,
      url: `${AGENDA}/evento/${it.slug}`,
      venue: { name: it.venue, address: [street, 'Sevilla'].filter(Boolean).join(', '), lat: Number.isFinite(lat) ? lat : undefined, lng: Number.isFinite(lng) ? lng : undefined },
      source: 'agenda-andalucia',
    };
    if (Number.isFinite(lat) && Number.isFinite(lng)) ev.distance = estimateDistance(from, { lat, lng });
    return ev;
  }));
  return events.sort((a, b) => (a.time ?? '99').localeCompare(b.time ?? '99'));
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
  const cacheKey = new Request(`https://cache.local/events/v2/${date}/${lang}/${apartment}`);
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  const [agenda, tm] = await Promise.all([
    agendaEvents(date, from).catch(() => [] as LiveEvent[]),
    ticketmasterEvents(env, date, lang, from).catch(() => [] as LiveEvent[]),
  ]);
  // Sin duplicados (mismo nombre): manda la Agenda Cultural
  const names = new Set(agenda.map((e) => e.name.toLowerCase()));
  const events = [...agenda, ...tm.filter((e) => !names.has(e.name.toLowerCase()))]
    .sort((a, b) => (a.time ?? '99').localeCompare(b.time ?? '99'));

  if (lang !== 'es') await translateEvents(env, events, lang);

  const sources = ['Agenda Cultural de Andalucía', ...(tm.length ? ['Ticketmaster'] : [])].join(' · ');
  const res = json({ configured: true, source: sources, events }, 200, 900);
  waitUntil(cache.put(cacheKey, new Response(res.clone().body, {
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': `public, max-age=${CACHE_SECONDS}` },
  })));
  return res;
}
