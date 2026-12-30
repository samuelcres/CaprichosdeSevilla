// Zona de huéspedes: qué se ve con el enlace personal de la reserva y qué sin él.
// - «Enlace personal»: trae la reserva (?tag=), la llave digital, las fechas o la clave de huésped (?acceso=).
//   Abre los pasos de acceso. Es solo una puerta visual: la puerta de verdad la abre la llave de Baintex.
// - ?acceso=<clave>: además descifra el wifi en el móvil (lib/wifiAccess.ts). La clave no está en el código.
import { digitalKey, hashParams, madridNow, normalizeDate } from '@/lib/digitalKey';
import type { Language } from '@/lib/i18n';
import { reservationTag } from '@/lib/reservation';

const ACCESS_KEY = 'cs_guest_access';
const LINK_KEY = 'cs_personal_link';
const STAY_KEY = 'cs_stay';
const ACCESS_RE = /^[a-f0-9]{32}$/i;
/** Días tras la salida en los que el móvil sigue contando como de un huésped (los mismos que se pide la opinión: stayPhase). */
const GRACE_DAYS = 14;

// Web oficial, donde se reserva directamente. No está en polaco: se abre en inglés.
const OFFICIAL_WEB = 'https://caprichosdesevilla.com/';
export const reserveUrl = (lang: Language) => OFFICIAL_WEB + (lang === 'es' ? '' : lang === 'pl' ? 'en' : lang);

interface PersonalLink { personal: boolean; to: string | null } // to: AAAA-MM-DD

const isIso = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const set = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };

// Sin localStorage (modo privado estricto) vale lo leído del enlace mientras la página siga abierta.
let access: string | null = null;
let link: PersonalLink = { personal: false, to: null };

(function capture() {
  if (typeof window === 'undefined') return;
  const q = new URLSearchParams(window.location.search);
  const h = hashParams();

  const raw = (q.get('acceso') || h.get('acceso') || '').trim();
  if (ACCESS_RE.test(raw)) { access = raw.toLowerCase(); set(ACCESS_KEY, access); }
  else access = get(ACCESS_KEY);

  const from = normalizeDate(q.get('checkin') || q.get('llegada'));
  const to = normalizeDate(q.get('checkout') || q.get('salida'));
  const dates = isIso(from) && isIso(to);
  const tagInUrl = !!q.get('tag') && !!reservationTag();
  if (ACCESS_RE.test(raw) || dates || tagInUrl) {
    link = { personal: true, to: dates ? to : null };
    set(LINK_KEY, JSON.stringify(link));
  } else {
    let saved: PersonalLink | null = null;
    try { saved = JSON.parse(get(LINK_KEY) || 'null'); } catch { /* */ }
    if (saved) link = saved;
    else {
      // Primera vez con esta versión: quien ya abrió antes su enlace sigue siendo huésped.
      let stay: any = null;
      try { stay = JSON.parse(get(STAY_KEY) || 'null'); } catch { /* */ }
      const personal = !!reservationTag() || digitalKey().state !== 'none' || isIso(stay?.to);
      link = { personal, to: isIso(stay?.to) ? stay.to : null };
      set(LINK_KEY, JSON.stringify(link)); // las fechas que se elijan después en «El tiempo» no cuentan
    }
  }

  // La clave no se queda en la barra de direcciones: así no viaja si se copia o se comparte la página.
  if (q.has('acceso') || h.has('acceso')) {
    q.delete('acceso'); h.delete('acceso');
    const s = q.toString(), f = h.toString();
    try { history.replaceState(history.state, '', window.location.pathname + (s ? `?${s}` : '') + (f ? `#${f}` : '')); } catch { /* */ }
  }
})();

function expired(): boolean {
  if (!isIso(link.to)) return false;
  const limit = new Date(`${link.to}T12:00:00Z`);
  limit.setUTCDate(limit.getUTCDate() + GRACE_DAYS);
  return madridNow().slice(0, 10) > limit.toISOString().slice(0, 10);
}

/** ¿Este móvil ha abierto el enlace personal de una reserva que no ha terminado? */
export function isGuest(): boolean { return link.personal && !expired(); }

/** Clave de huésped del enlace, o null (enlaces anteriores a la clave). */
export function guestKey(): string | null { return isGuest() ? access : null; }
