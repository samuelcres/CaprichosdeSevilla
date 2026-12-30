// Mapa de una ruta a pie con el trazado por calles reales (se carga solo al abrir la ruta).
import { MapContainer, TileLayer, Marker, Polyline, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Apartment } from '@/lib/i18n';
import { APARTMENT_COORDS } from '@/lib/audioguiasContent';
import { decodeLine, type Walk } from '@/lib/walkRoutes';
import { badge } from '@/components/ItineraryMap';

export default function WalkMap({ walk, apartment, names, homeLabel }: { walk: Walk; apartment: Apartment; names: string[]; homeLabel: string }) {
  const home = APARTMENT_COORDS[apartment];
  const line = decodeLine(walk.line);
  const bounds = L.latLngBounds([home, ...line, ...walk.stops.map((s) => s.coords)]).pad(0.06);
  return (
    <div className="rounded-2xl overflow-hidden border border-border" data-testid="walk-map">
      <MapContainer bounds={bounds} scrollWheelZoom={false} className="w-full h-[45vh] max-h-[400px] min-h-[260px] z-0">
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, <a href="https://overturemaps.org">Overture Maps</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19} />
        <Polyline positions={line} pathOptions={{ color: '#ea7a3b', weight: 5, opacity: 0.9 }} />
        <Marker position={home} icon={badge('🏠', 32, '#1f2937', '10px')} zIndexOffset={1000} title={homeLabel} />
        {walk.stops.map((s, k) => (
          <Marker key={s.place} position={s.coords} icon={badge(String(k + 1))} zIndexOffset={500} title={names[k]}>
            <Popup><strong>{names[k]}</strong></Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
