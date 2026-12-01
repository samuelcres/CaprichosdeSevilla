// Convierte un plan (lista de días) en un recorrido concreto desde un apartamento:
// elige el sitio de comida más cercano a cada momento del día (sin repetir) y calcula
// las caminatas entre paradas. Distancia a pie ≈ línea recta × 1,3, a 75 m/min.
import type { Apartment } from '@/lib/i18n';
import { ibarraRestaurants, quevedoRestaurants, type Restaurant } from '@/lib/restaurantData';
import { DAYS, PLANS, POIS, type DayPlan, type MealKind, type Poi } from '@/lib/itineraryData';
import { APARTMENT_COORDS } from '@/lib/audioguiasContent';

export type LatLng = [number, number];

export function metres(a: LatLng, b: LatLng) {
  const R = 6371000, rad = Math.PI / 180;
  const dLat = (b[0] - a[0]) * rad, dLon = (b[1] - a[1]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export const walkMetres = (a: LatLng, b: LatLng) => metres(a, b) * 1.3;
export const walkMins = (a: LatLng, b: LatLng) => Math.max(1, Math.round(walkMetres(a, b) / 75));

// Todos los sitios recomendados de la app (los de ambos apartamentos), sin duplicados.
const POOL: Restaurant[] = (() => {
  const seen = new Set<string>();
  return [...ibarraRestaurants, ...quevedoRestaurants].filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)));
})();
const CATEGORY: Record<MealKind, Restaurant['category']> = { breakfast: 'breakfast', lunch: 'lunch', coffee: 'cafeterias', dinner: 'dinner' };

export const restaurantCoords = (r: Restaurant): LatLng => [r.lat, r.lng];

export function nearestRestaurants(meal: MealKind, from: LatLng, exclude: Set<string> = new Set(), count = 3): Restaurant[] {
  return POOL.filter((r) => r.category === CATEGORY[meal] && !exclude.has(r.id))
    .sort((a, b) => metres(from, restaurantCoords(a)) - metres(from, restaurantCoords(b)))
    .slice(0, count);
}

// Sitio de comida «de camino»: el que menos alarga el trayecto entre la parada anterior y la siguiente.
export function onTheWay(meal: MealKind, from: LatLng, to: LatLng, exclude: Set<string>, count = 3): Restaurant[] {
  const cost = (r: Restaurant) => metres(from, restaurantCoords(r)) + metres(restaurantCoords(r), to);
  return POOL.filter((r) => r.category === CATEGORY[meal] && !exclude.has(r.id)).sort((a, b) => cost(a) - cost(b)).slice(0, count);
}

export interface Segment { metres: number; minutes: number; mode: 'walk' | 'bus' }

export type ResolvedItem =
  | { kind: 'stop'; time: string; poi: Poi; coords: LatLng; segment: Segment }
  | { kind: 'meal'; time: string; meal: MealKind; place: Restaurant; alternatives: Restaurant[]; coords: LatLng; segment: Segment };

export interface ResolvedDay {
  plan: DayPlan;
  items: ResolvedItem[];
  back: Segment;
  walkMetres: number;
  walkMinutes: number;
  hasBus: boolean;
  mapsUrl: string;
}

function segment(from: LatLng, to: LatLng, bus: boolean): Segment {
  if (bus) return { metres: metres(from, to), minutes: 35, mode: 'bus' };
  return { metres: walkMetres(from, to), minutes: walkMins(from, to), mode: 'walk' };
}

export function resolvePlan(apartment: Apartment, days: number): ResolvedDay[] {
  const home = APARTMENT_COORDS[apartment];
  const used = new Set<string>(); // no repetir restaurante en todo el viaje
  return (PLANS[days] ?? PLANS[1]).map((dayId) => {
    const plan = DAYS[dayId];
    let prev: LatLng = home;
    // Coordenadas de la siguiente parada (o de casa) después de cada elemento del día
    const nextStop = (idx: number): LatLng => {
      for (let j = idx + 1; j < plan.items.length; j++) { const n = plan.items[j]; if (n.kind === 'stop') return POIS[n.poi].coords; }
      return home;
    };
    const items: ResolvedItem[] = plan.items.map((it, idx) => {
      if (it.kind === 'stop') {
        const poi = POIS[it.poi];
        const r: ResolvedItem = { kind: 'stop', time: it.time, poi, coords: poi.coords, segment: segment(prev, poi.coords, it.transit === 'bus') };
        prev = poi.coords;
        return r;
      }
      // Desayuno: junto al apartamento. Resto: de camino hacia la siguiente parada (o de vuelta a casa).
      const [place, ...alternatives] = it.meal === 'breakfast' || it.near === 'apt'
        ? nearestRestaurants(it.meal, home, used, 3)
        : onTheWay(it.meal, prev, nextStop(idx), used, 3);
      used.add(place.id);
      const coords = restaurantCoords(place);
      const r: ResolvedItem = { kind: 'meal', time: it.time, meal: it.meal, place, alternatives, coords, segment: segment(prev, coords, false) };
      prev = coords;
      return r;
    });
    const back = segment(prev, home, false);
    const walks = [...items.map((i) => i.segment), back].filter((sg) => sg.mode === 'walk');
    const stops = items.filter((i): i is Extract<ResolvedItem, { kind: 'stop' }> => i.kind === 'stop' && i.poi.id !== 'italica' && i.poi.id !== 'plazaarmas');
    const way = stops.slice(0, 8).map((i) => `${i.coords[0]},${i.coords[1]}`).join('|');
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${home[0]},${home[1]}&destination=${home[0]},${home[1]}&travelmode=walking${way ? `&waypoints=${encodeURIComponent(way)}` : ''}`;
    return {
      plan,
      items,
      back,
      walkMetres: walks.reduce((a, sg) => a + sg.metres, 0),
      walkMinutes: walks.reduce((a, sg) => a + sg.minutes, 0),
      hasBus: items.some((i) => i.segment.mode === 'bus'),
      mapsUrl,
    };
  });
}

export function formatKm(m: number, lang: string) {
  if (m < 950) return `${Math.round(m / 10) * 10} m`;
  return `${(m / 1000).toLocaleString(lang === 'zh' ? 'zh-CN' : lang, { maximumFractionDigits: 1, minimumFractionDigits: 1 })} km`;
}
