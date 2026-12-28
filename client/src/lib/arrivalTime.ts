// Hora de llegada que el huésped ya ha dado, por orden de preferencia:
// 1. la que ha elegido en la propia guía para enviarla por WhatsApp;
// 2. la de su reserva en Kross (check-in online o portal), que llega en el enlace: ?hora=18:30
//    o, detrás de la llave, #key=…&hora=18:30 (así un valor raro nunca estropea la llave);
// 3. la calculada con el vuelo que ha guardado en Transporte (esta no la conoce el anfitrión).
import type { Apartment } from '@/lib/i18n';
import { arrivalPlan, loadFlight, stayDate } from '@/lib/flightInfo';
import { normalizeDate } from '@/lib/digitalKey';

export const ARRIVAL_TIME_KEY = 'cs_arrival_time';

/** link: hora de Kross; told: elegida en la guía; from: día de entrada al que corresponde. */
interface Stored { link?: string; told?: string; from?: string }
export interface KnownArrival { time: string; source: 'told' | 'link' | 'flight' }

// Acepta 18:30, 18:30:00, 18.30, 18h, 18h30, 6:30 PM y tramos (18:00 - 19:00, se queda con el inicio).
// 00:00 se descarta: es lo que suele salir cuando el campo está vacío.
export function parseTime(raw: string | null | undefined): string | null {
  const m = (raw || '').trim().match(/^(\d{1,2})(?:\s*[:.h]\s*(\d{2})?)?(?::\d{2})?\s*([ap])?\.?(?:m\b)?/i);
  if (!m || /^\d{3}/.test((raw || '').trim())) return null;
  let h = Number(m[1]);
  const min = Number(m[2] || 0);
  const half = m[3]?.toLowerCase();
  if (half && (h < 1 || h > 12)) return null;
  if (half === 'p' && h < 12) h += 12;
  if (half === 'a' && h === 12) h = 0;
  if (h > 23 || min > 59 || (h === 0 && min === 0)) return null;
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

function read(): Stored {
  try {
    const s = JSON.parse(localStorage.getItem(ARRIVAL_TIME_KEY) || 'null');
    if (!s || typeof s !== 'object') return {};
    const day = stayDate('arrival');
    return s.from && day && s.from !== day ? {} : s; // era de otra estancia
  } catch { return {}; }
}
function write(s: Stored) { try { localStorage.setItem(ARRIVAL_TIME_KEY, JSON.stringify(s)); } catch { /* */ } }

// Al cargar la app: leer la hora del enlace y quitarla del fragmento.
(function captureTime() {
  if (typeof window === 'undefined') return;
  const q = new URLSearchParams(window.location.search);
  const hp = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const link = parseTime(q.get('hora') || hp.get('hora'));
  if (link) {
    const prev = read();
    const from = normalizeDate(q.get('llegada') || q.get('checkin')) || stayDate('arrival') || undefined;
    // Si Kross trae la misma hora de antes, sigue valiendo la que el huésped cambió aquí.
    write({ link, from, told: prev.link === link ? prev.told : undefined });
  }
  if (hp.has('hora')) {
    hp.delete('hora');
    const rest = hp.toString();
    try { history.replaceState(history.state, '', window.location.pathname + window.location.search + (rest ? `#${rest}` : '')); } catch { /* */ }
  }
})();

export function knownArrival(apartment: Apartment): KnownArrival | null {
  const s = read();
  const told = parseTime(s.told);
  if (told) return { time: told, source: 'told' };
  const link = parseTime(s.link);
  if (link) return { time: link, source: 'link' };
  const f = loadFlight('arrival');
  const day = stayDate('arrival');
  if (f?.time && (!f.date || !day || f.date === day)) {
    const plan = arrivalPlan(apartment, f.time);
    if (plan) return { time: plan.taxi, source: 'flight' };
  }
  return null;
}

export function saveToldArrival(time: string) {
  write({ ...read(), told: time, from: stayDate('arrival') || undefined });
}

/** El anfitrión ya tiene la hora porque está en la reserva. */
export function arrivalTimeOnFile() { return !!parseTime(read().link); }
