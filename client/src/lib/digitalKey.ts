// Llave digital de Baintex que Kross manda tras el check-in online.
// Llega en el fragmento del enlace de la guía (…&tag=…#key=<url o token de Baintex>):
// lo que va detrás de la # no sale del móvil (no llega a Cloudflare ni a ningún registro).
// - Solo se aceptan invitaciones de share.baintex.com.
// - Se quita de la barra de direcciones en cuanto se lee.
// - Se guarda en el móvil solo hasta la salida (11:00 del día de salida, hora de Sevilla) y luego se borra.

// Kross manda las fechas como DD/MM/AAAA; aquí se trabaja con AAAA-MM-DD.
export function normalizeDate(s: string | null): string | null {
  if (!s) return null;
  const v = s.trim();
  const m = v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/);
  return m ? `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : v;
}

const KEY_STORE = 'cs_digital_key';
const BAINTEX_PREFIX = 'https://share.baintex.com/public/invitation/';
const TOKEN_RE = /^[A-Za-z0-9_-]{16,200}$/;
export const KEY_FROM = '15:00';
export const KEY_UNTIL = '11:00';

interface StoredKey { token: string; from: string; to: string } // from/to: AAAA-MM-DD

// Acepta la URL completa de Baintex (también codificada) o solo el token.
export function parseKey(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let v = raw.trim();
  try { v = decodeURIComponent(v); } catch { /* */ }
  if (v.startsWith(BAINTEX_PREFIX)) v = v.slice(BAINTEX_PREFIX.length).split(/[?#/]/)[0];
  else if (/^https?:/i.test(v)) return null; // cualquier otra web: no
  return TOKEN_RE.test(v) ? v : null;
}

const validIso = (s: string | null): s is string => !!s && /^\d{4}-\d{2}-\d{2}$/.test(s);

// Fecha y hora actuales en Sevilla, como «AAAA-MM-DDTHH:MM», para comparar con la estancia.
export function madridNow(d: Date = new Date()): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(d).map((x) => [x.type, x.value]),
  );
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}

function read(): StoredKey | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY_STORE) || 'null');
    if (!s || !TOKEN_RE.test(s.token) || !validIso(s.from) || !validIso(s.to)) return null;
    return s;
  } catch { return null; }
}

function drop() { try { localStorage.removeItem(KEY_STORE); } catch { /* */ } }

// Kross sustituye cualquier «#palabra» de sus plantillas, también «#key»: por eso allí el enlace lleva «#?key=…».
export function hashParams(): URLSearchParams {
  return new URLSearchParams(window.location.hash.replace(/^#[?/&]*/, ''));
}

// Al cargar la app: leer #key=, guardarlo con las fechas del enlace y quitarlo de la URL.
(function captureKey() {
  if (typeof window === 'undefined') return;
  const hp = hashParams();
  const q = new URLSearchParams(window.location.search);
  // Enlaces antiguos de Kross, sin el «#key»: tag=<tag>=<url de Baintex>.
  const [tag, ...glued] = (q.get('tag') || '').split('=');
  if (hp.has('key') || glued.length) {
    const token = parseKey(hp.get('key') || glued.join('='));
    const from = normalizeDate(q.get('checkin') || q.get('llegada'));
    const to = normalizeDate(q.get('checkout') || q.get('salida'));
    if (token && validIso(from) && validIso(to) && from <= to) {
      try { localStorage.setItem(KEY_STORE, JSON.stringify({ token, from, to } satisfies StoredKey)); } catch { /* */ }
    }
    hp.delete('key');
    const rest = hp.toString();
    if (glued.length) q.set('tag', tag);
    const search = glued.length ? `?${q}` : window.location.search;
    try { history.replaceState(history.state, '', window.location.pathname + search + (rest ? `#${rest}` : '')); } catch { /* */ }
  }
  // Pasada la salida, se borra del móvil.
  const s = read();
  if (s && madridNow() >= `${s.to}T${KEY_UNTIL}`) drop();
})();

export type KeyState =
  | { state: 'none' }                       // no hay llave en este móvil
  | { state: 'soon'; from: string }         // llave guardada, aún no es el día de llegada
  | { state: 'early'; from: string }        // día de llegada, antes de las 15:00
  | { state: 'active'; url: string; to: string }; // de las 15:00 de la llegada a las 11:00 de la salida

export function digitalKey(now: Date = new Date()): KeyState {
  const s = read();
  if (!s) return { state: 'none' };
  const t = madridNow(now);
  if (t >= `${s.to}T${KEY_UNTIL}`) { drop(); return { state: 'none' }; }
  const url = BAINTEX_PREFIX + s.token;
  if (t < `${s.from}T00:00`) return { state: 'soon', from: s.from };
  if (t < `${s.from}T${KEY_FROM}`) return { state: 'early', from: s.from };
  return { state: 'active', url, to: s.to };
}
