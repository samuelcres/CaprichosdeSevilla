// Mapa de las 14 audioguías (OpenStreetMap + Leaflet). Se carga solo cuando el huésped
// pulsa «Ver mapa», para no descargar ni la librería ni los mosaicos al abrir la sección.
// «Dónde estoy»: la ubicación del huésped solo se pide si pulsa el botón; no se guarda ni se envía.
import { useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, CircleMarker, useMap } from 'react-leaflet';
import { LocateFixed, Loader2, Navigation } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Apartment, Language } from '@/lib/i18n';
import {
  APARTMENT_COORDS, AUDIO_UI, GUIDES, GUIDE_COORDS, Guide, LANG_LABEL, NEIGHBOURHOOD_GUIDE,
  defaultAudioLang, formatTime,
} from '@/lib/audioguiasContent';

const APT_NAME: Record<Apartment, string> = { ibarra: 'Capricho de Ibarra', quevedo: 'Capricho de Quevedo' };

function numberIcon(n: number, featured: boolean, active: boolean) {
  const bg = active ? '#16a34a' : featured ? '#c2410c' : '#ea7a3b';
  const size = featured ? 34 : 28;
  return L.divIcon({
    className: '',
    html: `<span style="display:flex;align-items:center;justify-content:center;width:${size}px;height:${size}px;border-radius:9999px;background:${bg};color:#fff;font:700 ${featured ? 14 : 12}px system-ui,sans-serif;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)">${n}</span>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

const homeIcon = L.divIcon({
  className: '',
  html: '<span style="display:flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;background:#1f2937;color:#fff;font-size:18px;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)">🏠</span>',
  iconSize: [34, 34],
  iconAnchor: [17, 17],
  popupAnchor: [0, -17],
});

// Distancia en metros (fórmula del haversino) y minutos a pie aproximados (≈ 75 m/min por calles).
function metres(a: [number, number], b: [number, number]) {
  const R = 6371000, rad = Math.PI / 180;
  const dLat = (b[0] - a[0]) * rad, dLon = (b[1] - a[1]) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
// Las calles no van en línea recta: se estima el recorrido como 1,3 × la distancia directa.
const walkMetres = (a: [number, number], b: [number, number]) => metres(a, b) * 1.3;
const walkMinutes = (a: [number, number], b: [number, number]) => Math.max(1, Math.round(walkMetres(a, b) / 75));
function formatDistance(m: number, lang: Language) {
  if (m < 950) return `${Math.round(m / 10) * 10} m`;
  return `${(m / 1000).toLocaleString(lang === 'zh' ? 'zh-CN' : lang, { maximumFractionDigits: 1, minimumFractionDigits: 1 })} km`;
}
// Navegación a pie en Google Maps (como el resto de la app); sin origen, usa la ubicación del móvil.
function directionsUrl(dest: [number, number], origin?: [number, number]) {
  const o = origin ? `&origin=${origin[0]},${origin[1]}` : '';
  return `https://www.google.com/maps/dir/?api=1&destination=${dest[0]},${dest[1]}${o}&travelmode=walking`;
}

type Located = { pos: [number, number]; accuracy: number };

function UserLocation({ located, follow, label }: { located: Located | null; follow: boolean; label: string }) {
  const map = useMap();
  const centred = useRef(false);
  useEffect(() => {
    if (!located) { centred.current = false; return; }
    // La primera vez, encuadra al huésped (si está lejos de Sevilla, solo lo marca).
    if (follow && !centred.current) {
      centred.current = true;
      const inSeville = metres(located.pos, [37.389, -5.992]) < 15000;
      if (inSeville) map.flyTo(located.pos, Math.max(map.getZoom(), 16), { duration: 0.8 });
    }
  }, [located, follow, map]);
  if (!located) return null;
  return (
    <>
      <Circle center={located.pos} radius={located.accuracy} pathOptions={{ color: '#2563eb', weight: 1, fillColor: '#3b82f6', fillOpacity: 0.12 }} interactive={false} />
      <CircleMarker center={located.pos} radius={8} pathOptions={{ color: '#ffffff', weight: 3, fillColor: '#2563eb', fillOpacity: 1 }}>
        <Popup><strong>{label}</strong></Popup>
      </CircleMarker>
    </>
  );
}

interface Props {
  apartment: Apartment;
  lang: Language;
  activeGuideId: string | null;
  onListen: (guide: Guide) => void;
  onShowCard: (guideId: string) => void;
}

export default function AudioguideMap({ apartment, lang, activeGuideId, onListen, onShowCard }: Props) {
  const ui = AUDIO_UI[lang] ?? AUDIO_UI.en;
  const featured = NEIGHBOURHOOD_GUIDE[apartment];
  const [located, setLocated] = useState<Located | null>(null);
  const [locState, setLocState] = useState<'idle' | 'locating' | 'on' | 'denied' | 'error'>('idle');
  const watchId = useRef<number | null>(null);

  // Al cerrar el mapa deja de seguir la ubicación.
  useEffect(() => () => { if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current); }, []);

  const locate = () => {
    if (!('geolocation' in navigator)) { setLocState('error'); return; }
    if (watchId.current !== null) navigator.geolocation.clearWatch(watchId.current);
    setLocState('locating');
    watchId.current = navigator.geolocation.watchPosition(
      (p) => { setLocated({ pos: [p.coords.latitude, p.coords.longitude], accuracy: Math.min(p.coords.accuracy, 500) }); setLocState('on'); },
      (e) => {
        setLocState(e.code === e.PERMISSION_DENIED ? 'denied' : 'error');
        if (watchId.current !== null) { navigator.geolocation.clearWatch(watchId.current); watchId.current = null; }
      },
      { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 },
    );
  };
  const bounds = useMemo(
    () => L.latLngBounds([...Object.values(GUIDE_COORDS), APARTMENT_COORDS[apartment]]).pad(0.06),
    [apartment],
  );

  return (
    <div className="relative rounded-2xl overflow-hidden border border-border shadow-sm" data-testid="audioguide-map">
      <button
        type="button"
        onClick={locate}
        aria-pressed={locState === 'on'}
        className={`absolute z-[1000] top-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full px-3 h-10 text-sm font-semibold shadow-md border focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-400 ${locState === 'on' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-blue-700 border-blue-200'}`}
        data-testid="button-locate"
      >
        {locState === 'locating' ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <LocateFixed className="w-4 h-4" aria-hidden="true" />}
        {locState === 'locating' ? ui.locating : ui.locate}
      </button>
      {(locState === 'denied' || locState === 'error') && (
        <p role="alert" className="absolute z-[1000] top-14 right-2.5 left-2.5 rounded-lg bg-white/95 border border-border shadow px-3 py-2 text-xs text-foreground" data-testid="locate-error">
          {locState === 'denied' ? ui.locationDenied : ui.locationError}
        </p>
      )}
      <MapContainer bounds={bounds} scrollWheelZoom={false} className="w-full h-[60vh] max-h-[520px] min-h-[340px] z-0" aria-label={ui.mapTitle}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <UserLocation located={located} follow={locState === 'on'} label={ui.youAreHere} />
        <Marker position={APARTMENT_COORDS[apartment]} icon={homeIcon} zIndexOffset={1000} title={ui.yourApartment}>
          <Popup><strong>{ui.yourApartment}</strong><br />{APT_NAME[apartment]}</Popup>
        </Marker>
        {GUIDES.map((g) => {
          const audioLang = defaultAudioLang(g, lang);
          const v = g.audio[audioLang];
          const title = v?.title ?? g.titles[lang] ?? g.titles.es;
          return (
            <Marker
              key={g.id}
              position={GUIDE_COORDS[g.id]}
              icon={numberIcon(Number(g.id), g.id === featured, g.id === activeGuideId)}
              zIndexOffset={g.id === featured ? 500 : 0}
              title={title}
            >
              <Popup minWidth={220} maxWidth={260}>
                <div className="space-y-1.5" data-testid={`map-popup-${g.id}`}>
                  <img src={g.photoSmall} alt={g.alt[lang] ?? g.alt.es} className="w-full h-24 object-cover rounded-md" loading="lazy" />
                  <p className="!m-0 font-bold text-sm leading-tight" lang={audioLang}>{title}</p>
                  {v && <p className="!m-0 text-xs text-gray-500">{formatTime(v.duration)} · {LANG_LABEL[audioLang]}</p>}
                  {(() => {
                    // Desde el huésped si ha compartido su ubicación y está en Sevilla; si no, desde el apartamento.
                    const fromYou = located && metres(located.pos, GUIDE_COORDS[g.id]) < 15000;
                    const origin = fromYou ? located!.pos : APARTMENT_COORDS[apartment];
                    const text = (fromYou ? ui.walkFromYou : ui.walkFromApartment)
                      .replace('{n}', String(walkMinutes(origin, GUIDE_COORDS[g.id])))
                      .replace('{d}', formatDistance(walkMetres(origin, GUIDE_COORDS[g.id]), lang));
                    return (
                      <p className={`!m-0 text-xs font-semibold ${fromYou ? 'text-blue-700' : 'text-gray-700'}`} data-testid={`map-walk-${g.id}`}>🚶 {text}</p>
                    );
                  })()}
                  <div className="flex gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => onListen(g)}
                      className="flex-1 rounded-md bg-[#ea7a3b] text-white text-xs font-semibold px-2 py-1.5"
                      data-testid={`map-listen-${g.id}`}
                    >
                      🎧 {ui.listen}
                    </button>
                    <button
                      type="button"
                      onClick={() => onShowCard(g.id)}
                      className="rounded-md border border-gray-300 text-xs px-2 py-1.5"
                    >
                      {ui.viewCard}
                    </button>
                  </div>
                  <a
                    href={directionsUrl(GUIDE_COORDS[g.id], located && metres(located.pos, GUIDE_COORDS[g.id]) < 15000 ? located.pos : undefined)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-md bg-blue-600 !text-white text-xs font-semibold px-2 py-1.5 no-underline"
                    data-testid={`map-directions-${g.id}`}
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" /> {ui.directions}
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
