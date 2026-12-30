// Número de huéspedes de la reserva (?huespedes= en el enlace): decide si los paseos
// se anuncian en pareja (2) o en familia (3 o más). Sin el dato, el texto general.
import type { Language } from '@/lib/i18n';
import type { Audience } from '@/lib/walkRoutes';

const KEY = 'cs_guests';

/** Lee el dato del enlace. En otra reserva sin él se olvida el anterior. */
export function captureGuests(params: URLSearchParams, newReservation: boolean) {
  const n = parseInt(params.get('huespedes') ?? '', 10); // si Kross no resuelve la variable, no es un número
  try {
    if (n >= 1 && n <= 12) localStorage.setItem(KEY, String(n));
    else if (newReservation) localStorage.removeItem(KEY);
  } catch { /* sin almacenamiento */ }
}

export function guestAudience(): Audience | null {
  let n = 0;
  try { n = Number(localStorage.getItem(KEY)); } catch { /* sin almacenamiento */ }
  return n === 2 ? 'parejas' : n >= 3 ? 'familias' : null;
}

/** Frase de «Comer y visitar» en la portada. Corta: en el móvil no puede pasar de una línea. */
export const GUEST_FOOD: Record<Audience, Record<Language, string>> = {
  parejas: { es: 'Tapas y planes para dos', en: 'Tapas and plans for two', fr: 'Tapas et idées à deux', de: 'Tapas und Ideen zu zweit', it: 'Tapas e idee per due', zh: '小吃与双人推荐', pl: 'Tapas i pomysły dla dwojga', pt: 'Tapas e planos a dois' },
  familias: { es: 'Tapas y planes en familia', en: 'Tapas and family plans', fr: 'Tapas et idées en famille', de: 'Tapas und Familienideen', it: 'Tapas e idee in famiglia', zh: '小吃与家庭推荐', pl: 'Tapas i pomysły dla rodzin', pt: 'Tapas e planos em família' },
};

interface WalkLabels { menu: string; walks: string }
/** `menu`: frase de Transporte en la portada. `walks`: nombre de los paseos dentro de Transporte. */
export const GUEST_WALKS: Record<Audience, Record<Language, WalkLabels>> = {
  parejas: {
    es: { menu: 'Aeropuerto y paseos en pareja', walks: 'Paseos en pareja' },
    en: { menu: 'Airport and walks for two', walks: 'Walks for two' },
    fr: { menu: 'Aéroport et balades à deux', walks: 'Balades à deux' },
    de: { menu: 'Flughafen, Wege zu zweit', walks: 'Spaziergänge zu zweit' },
    it: { menu: 'Aeroporto e giri in coppia', walks: 'Passeggiate in coppia' },
    zh: { menu: '机场交通与双人漫步', walks: '双人漫步路线' },
    pl: { menu: 'Lotnisko i spacery we dwoje', walks: 'Spacery we dwoje' },
    pt: { menu: 'Aeroporto e passeios a dois', walks: 'Passeios a dois' },
  },
  familias: {
    es: { menu: 'Aeropuerto y paseos en familia', walks: 'Paseos en familia' },
    en: { menu: 'Airport and family walks', walks: 'Family walks' },
    fr: { menu: 'Aéroport, balades en famille', walks: 'Balades en famille' },
    de: { menu: 'Flughafen, Familienwege', walks: 'Spaziergänge für Familien' },
    it: { menu: 'Aeroporto e giri in famiglia', walks: 'Passeggiate in famiglia' },
    zh: { menu: '机场交通与家庭漫步', walks: '家庭漫步路线' },
    pl: { menu: 'Lotnisko i spacery rodzinne', walks: 'Spacery rodzinne' },
    pt: { menu: 'Aeroporto, passeios em família', walks: 'Passeios em família' },
  },
};
