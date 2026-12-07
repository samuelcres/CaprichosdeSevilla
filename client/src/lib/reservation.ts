// Reserva de Kross Booking en el enlace de la guía (?tag=...).
// Con el tag, la app monta el enlace al check-in online de esa reserva
// (registro de viajeros para SES.Hospedajes), igual que el que manda Kross por correo.
import type { Language } from '@/lib/i18n';

const TAG_KEY = 'cs_reservation_tag';
const KROSS_GUEST_URL = 'https://caprichosdesevilla.kross.travel/guest/my-reservation/tag/';
// Idiomas del portal de Kross; el resto (chino) abre en inglés.
const KROSS_LANGS: Language[] = ['es', 'en', 'fr', 'de', 'it'];

const isTag = (s: string | null | undefined): s is string => !!s && /^[a-f0-9]{16,64}$/i.test(s);

// Se guarda al cargar la app, antes de que la navegación quite los parámetros del enlace.
(function captureTag() {
  if (typeof window === 'undefined') return;
  const tag = new URLSearchParams(window.location.search).get('tag')?.trim();
  if (isTag(tag)) { try { localStorage.setItem(TAG_KEY, tag.toLowerCase()); } catch { /* */ } }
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
