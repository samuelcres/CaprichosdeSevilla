// Qué paradas de los itinerarios abren cada día. Sirve para no proponer un sitio cerrado.
// Fuentes (consultadas el 30 dic 2026): PDF «Monumentos» de Visita Sevilla (abril de 2026), catedraldesevilla.es y
// alcazarsevilla.org. Se usa el horario de invierno, el más corto. Las paradas que no están aquí son calles, plazas o templos abiertos.
import { POIS } from '@/lib/itineraryData';

type Hours = [string, string] | null; // null = cerrado
const week = (sun: Hours, mon: Hours, tueToFri: Hours, sat: Hours): Hours[] => [sun, mon, tueToFri, tueToFri, tueToFri, tueToFri, sat];
const daily = (h: Hours) => week(h, h, h, h);

/** De domingo (0) a sábado (6). */
const HOURS: Record<string, Hours[]> = {
  alcazar: daily(['09:30', '17:00']),
  catedral: week(['14:30', '19:00'], ['10:45', '18:00'], ['10:45', '18:00'], ['10:45', '18:00']),
  archivo: week(['10:00', '14:00'], null, ['09:30', '17:00'], ['09:30', '17:00']),
  maestranza: daily(['09:30', '19:30']),
  ceramica: week(['10:00', '19:00'], null, ['10:00', '19:00'], ['10:00', '19:00']),
  santaana: week(null, ['10:30', '19:00'], ['10:30', '19:00'], null),
  salvador: week(null, ['10:15', '18:00'], ['10:15', '18:00'], ['10:15', '18:00']),
  pilatos: week(['09:00', '18:00'], ['09:00', '14:00'], ['09:00', '18:00'], ['09:00', '18:00']),
  duenas: daily(['10:00', '18:00']),
  setas: daily(['09:30', '23:45']),
  bellasartes: week(['09:00', '15:00'], null, ['09:00', '21:00'], ['09:00', '21:00']),
  mercadotriana: week(null, ['09:00', '15:00'], ['09:00', '15:00'], ['09:00', '15:00']),
  sierpes: week(null, ['10:00', '20:30'], ['10:00', '20:30'], ['10:00', '20:30']),
  italica: week(['09:00', '15:00'], null, ['09:00', '18:00'], ['09:00', '18:00']),
};

/** Cerrados por obras, hasta esa fecha (AAAA-MM-DD). Al reabrir, basta con borrar la línea. */
const SHUT_UNTIL: Record<string, string> = {
  venerables: '9999-12-31', // se adapta como museo del Cabildo, sin fecha
  sanjorge: '9999-12-31',   // reformas, sin fecha
  caridad: '2027-02-01',    // «hasta enero de 2027»
};

/** Días en que cierran casi todos los monumentos (por prudencia, se dan todos por cerrados). */
const HOLIDAYS = ['01-01', '01-06', '12-25'];
const GOOD_FRIDAYS = ['2027-03-26', '2028-04-14', '2029-03-30', '2030-04-19'];

export const weekday = (date: string) => new Date(`${date}T12:00:00Z`).getUTCDay();
export const isHoliday = (date: string) => HOLIDAYS.includes(date.slice(5)) || GOOD_FRIDAYS.includes(date);
const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));

/** Cerrado por obras en esa fecha. */
export const isShut = (poi: string, date: string) => !!SHUT_UNTIL[poi] && date < SHUT_UNTIL[poi];

/** ¿Se puede visitar esa parada ese día llegando a esa hora? (al menos 45 min dentro, o lo que dure la visita) */
export function canVisit(poi: string, date: string, time: string): boolean {
  if (isShut(poi, date)) return false;
  const hours = HOURS[poi];
  if (!hours) return true;
  if (isHoliday(date)) return false;
  const h = hours[weekday(date)];
  return !!h && mins(time) >= mins(h[0]) && mins(time) + Math.min(45, POIS[poi].minutes) <= mins(h[1]);
}
