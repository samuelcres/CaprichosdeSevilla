// Mapa del recorrido de un día (se carga solo al abrirlo).
import { MapContainer, TileLayer, Marker, Polyline, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Apartment, Language } from '@/lib/i18n';
import { APARTMENT_COORDS } from '@/lib/audioguiasContent';
import { ITINERARY_UI } from '@/lib/itineraryData';
import type { LatLng, ResolvedDay } from '@/lib/itineraryPlanner';

const MEAL_EMOJI = { breakfast: '🥐', lunch: '🍽️', coffee: '☕', dinner: '🍷' } as const;

export const badge = (html: string, size = 28, bg = '#ea7a3b', radius = '9999px') =>
  L.divIcon({
    className: '',
    html: `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:${radius};background:${bg};color:#fff;font:700 13px system-ui,sans-serif;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)">${html}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });

export default function ItineraryMap({ day, apartment, lang }: { day: ResolvedDay; apartment: Apartment; lang: Language }) {
  const ui = ITINERARY_UI[lang] ?? ITINERARY_UI.en;
  const home = APARTMENT_COORDS[apartment];
  const points: LatLng[] = [home, ...day.items.map((i) => i.coords), home];
  const bounds = L.latLngBounds(points).pad(0.08);

  // Tramos: a pie (naranja) o en autobús (azul, discontinuo)
  const segments = day.items.map((it, k) => ({ from: k === 0 ? home : day.items[k - 1].coords, to: it.coords, bus: it.segment.mode === 'bus' }));
  segments.push({ from: day.items[day.items.length - 1].coords, to: home, bus: false });

  let n = 0;
  return (
    <div className="rounded-2xl overflow-hidden border border-border" data-testid="itinerary-map">
      <MapContainer bounds={bounds} scrollWheelZoom={false} className="w-full h-[55vh] max-h-[460px] min-h-[300px] z-0">
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19} />
        {segments.map((sg, k) => (
          <Polyline key={k} positions={[sg.from, sg.to]} pathOptions={sg.bus ? { color: '#2563eb', weight: 4, dashArray: '8 8' } : { color: '#ea7a3b', weight: 4, opacity: 0.85 }} />
        ))}
        <Marker position={home} icon={badge('🏠', 32, '#1f2937', '10px')} zIndexOffset={1000}>
          <Tooltip direction="top">{ui.start}</Tooltip>
        </Marker>
        {day.items.map((it, k) => {
          if (it.kind === 'stop') {
            n += 1;
            return (
              <Marker key={k} position={it.coords} icon={badge(String(n))} zIndexOffset={500} title={it.poi.title[lang] ?? it.poi.title.es}>
                <Popup><strong>{it.time} · {it.poi.title[lang] ?? it.poi.title.es}</strong></Popup>
              </Marker>
            );
          }
          return (
            <Marker key={k} position={it.coords} icon={badge(MEAL_EMOJI[it.meal], 26, '#ffffff')} title={it.place.name}>
              <Popup><strong>{it.time} · {ui.meals[it.meal]}</strong><br />{it.place.name}</Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
