// Reserva de Kross Booking en el enlace de la guía (?tag=...).
// Con el tag, la app monta el enlace al check-in online de esa reserva
// (registro de viajeros para SES.Hospedajes), igual que el que manda Kross por correo.
import type { Language } from '@/lib/i18n';
import { captureGuests } from '@/lib/guests';

const TAG_KEY = 'cs_reservation_tag';
const KROSS_GUEST_URL = 'https://caprichosdesevilla.kross.travel/guest/my-reservation/tag/';
// Idiomas del portal de Kross; el resto (chino) abre en inglés.
const KROSS_LANGS: Language[] = ['es', 'en', 'fr', 'de', 'it'];

// Las visitas con comisión no se ofrecen en las primeras 24 h desde que el huésped abre la guía con su reserva:
// contratarlas justo tras reservar puede contar como «servicios de viaje vinculados» (RDL 1/2007).
const SEEN_KEY = 'cs_first_seen';
export function toursAllowed(now = Date.now()): boolean {
  if (!reservationTag()) return true;
  try { return now - Number(localStorage.getItem(SEEN_KEY) || now) >= 864e5; } catch { return true; }
}

const isTag = (s: string | null | undefined): s is string => !!s && /^[a-f0-9]{16,64}$/i.test(s);

// Se guarda al cargar la app, antes de que la navegación quite los parámetros del enlace.
(function captureTag() {
  if (typeof window === 'undefined') return;
  // En los mensajes «Llave» enviados hasta el 28 dic 2026, Kross se comía «#key» y el tag llegaba con la llave pegada:
  // tag=<tag>=https://share.baintex.com/… (la llave la recoge digitalKey.ts).
  const params = new URLSearchParams(window.location.search);
  let newReservation = false;
  const tag = params.get('tag')?.split('=')[0].trim();
  if (isTag(tag)) {
    try {
      const prev = localStorage.getItem(TAG_KEY);
      // Otra reserva en el mismo móvil: los pasos de la llegada empiezan de cero.
      newReservation = prev !== tag.toLowerCase();
      if (prev && newReservation) {
        localStorage.removeItem('cs_arrival_prep');
        localStorage.removeItem('cs_arrival_time');
      }
      if (newReservation || !localStorage.getItem(SEEN_KEY)) localStorage.setItem(SEEN_KEY, String(Date.now()));
      localStorage.setItem(TAG_KEY, tag.toLowerCase());
    } catch { /* */ }
  }
  captureGuests(params, newReservation);
})();

export function reservationTag(): string | null {
  try {
    const t = localStorage.getItem(TAG_KEY);
    return isTag(t) ? t : null;
  } catch { return null; }
}

// Enlace al check-in online de Kross para esta reserva, o null si el enlace no traía tag.
export function onlineCheckinUrl(lang: Language): string | null {
  const tag = reservationTag();
  if (!tag) return null;
  const kl = KROSS_LANGS.includes(lang) ? lang : 'en';
  return `${KROSS_GUEST_URL}${tag}?lang=${kl}`;
}

// El huésped ha salido hacia el portal de Kross: al volver se le pregunta si ha terminado.
const OPENED_KEY = 'cs_checkin_opened';
export function markCheckinOpened() { try { localStorage.setItem(OPENED_KEY, reservationTag() || '1'); } catch { /* */ } }
export function clearCheckinOpened() { try { localStorage.removeItem(OPENED_KEY); } catch { /* */ } }
export function checkinOpened(): boolean {
  try { return localStorage.getItem(OPENED_KEY) === (reservationTag() || '1'); } catch { return false; }
}
