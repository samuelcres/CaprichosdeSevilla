// Mapa de una categoría de recomendaciones (desayunos, comidas, Triana…). Se carga solo al abrirlo.
// Cada sitio es un número; al tocarlo se ve su foto, a cuántos minutos está y el botón «Cómo llegar».
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Apartment, Language } from '@/lib/i18n';
import { APARTMENT_COORDS } from '@/lib/audioguiasContent';
import type { Restaurant } from '@/lib/restaurantData';

const UI: Record<Language, { home: string; go: string; see: string; min: (n: number) => string }> = {
  es: { home: 'Tu apartamento', go: 'Cómo llegar', see: 'Ver ficha', min: (n) => `${n} min a pie` },
  en: { home: 'Your apartment', go: 'Directions', see: 'See details', min: (n) => `${n} min walk` },
  fr: { home: 'Votre appartement', go: 'Itinéraire', see: 'Voir la fiche', min: (n) => `${n} min à pied` },
  de: { home: 'Deine Wohnung', go: 'Route', see: 'Details', min: (n) => `${n} Min. zu Fuß` },
  it: { home: 'Il tuo appartamento', go: 'Indicazioni', see: 'Vedi scheda', min: (n) => `${n} min a piedi` },
  zh: { home: '你的公寓', go: '路线', see: '查看详情', min: (n) => `步行 ${n} 分钟` },
  pl: { home: 'Twój apartament', go: 'Jak dojść', see: 'Zobacz szczegóły', min: (n) => `${n} min pieszo` },
  pt: { home: 'O seu apartamento', go: 'Como chegar', see: 'Ver detalhes', min: (n) => `${n} min a pé` },
};

const badge = (html: string, size = 28, bg = '#ea7a3b', radius = '9999px') =>
  L.divIcon({
    className: '',
    html: `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:${radius};background:${bg};color:#fff;font:700 13px system-ui,sans-serif;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)">${html}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });

const walkUrl = (r: Restaurant) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(r.name + ', Sevilla')}${r.placeId ? `&destination_place_id=${r.placeId}` : ''}&travelmode=walking`;

export default function PlacesMap({ places, apartment, lang, onSelect }: {
  places: Restaurant[]; apartment: Apartment; lang: Language; onSelect?: (index: number) => void;
}) {
  const ui = UI[lang] ?? UI.en;
  const home = APARTMENT_COORDS[apartment];
  const bounds = L.latLngBounds([home, ...places.map((p) => [p.lat, p.lng] as [number, number])]).pad(0.1);
  return (
    <div className="rounded-2xl overflow-hidden border border-border" data-testid="places-map">
      <MapContainer bounds={bounds} scrollWheelZoom={false} className="w-full h-[55vh] max-h-[460px] min-h-[300px] z-0">
        <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={19} />
        <Marker position={home} icon={badge('🏠', 32, '#1f2937', '10px')} zIndexOffset={1000} title={ui.home}>
          <Popup><strong>{ui.home}</strong></Popup>
        </Marker>
        {places.map((p, k) => {
          const img = p.localPhoto?.src || p.photo;
          return (
            <Marker key={p.id} position={[p.lat, p.lng]} icon={badge(String(k + 1))} title={p.name}>
              <Popup minWidth={200} maxWidth={240}>
                <div style={{ width: 210 }}>
                  {img && <img src={img} alt="" style={{ width: '100%', height: 110, objectFit: 'cover', borderRadius: 8, marginBottom: 6 }} />}
                  <strong style={{ fontSize: 14 }}>{k + 1}. {p.name}</strong>
                  <div style={{ fontSize: 12, color: '#666', margin: '2px 0 8px' }}>{ui.min(p.distance)}</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <a href={walkUrl(p)} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: 'center', background: '#ea7a3b', color: '#fff', borderRadius: 8, padding: '6px 8px', fontWeight: 600, fontSize: 12, textDecoration: 'none' }}>{ui.go}</a>
                    {onSelect && (
                      <button type="button" onClick={() => onSelect(k)} style={{ flex: 1, border: '1px solid #ea7a3b', color: '#c2410c', background: '#fff', borderRadius: 8, padding: '6px 8px', fontWeight: 600, fontSize: 12 }}>{ui.see}</button>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
