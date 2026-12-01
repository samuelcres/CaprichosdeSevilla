// Mapa de las 14 audioguías (OpenStreetMap + Leaflet). Se carga solo cuando el huésped
// pulsa «Ver mapa», para no descargar ni la librería ni los mosaicos al abrir la sección.
import { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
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
  const bounds = useMemo(
    () => L.latLngBounds([...Object.values(GUIDE_COORDS), APARTMENT_COORDS[apartment]]).pad(0.06),
    [apartment],
  );

  return (
    <div className="rounded-2xl overflow-hidden border border-border shadow-sm" data-testid="audioguide-map">
      <MapContainer bounds={bounds} scrollWheelZoom={false} className="w-full h-[60vh] max-h-[520px] min-h-[340px] z-0" aria-label={ui.mapTitle}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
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
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
