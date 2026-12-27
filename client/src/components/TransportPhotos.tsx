import plane from '@assets/menu/transporte/avion.webp';
import tram from '@assets/menu/transporte/tranvia.webp';
import bus from '@assets/menu/transporte/bus.webp';
import uber from '@assets/menu/transporte/uber.webp';
import bikes from '@assets/menu/transporte/bicis.webp';
import { AUDIO_UI } from '@/lib/audioguiasContent';
import type { Language } from '@/lib/i18n';

/** Foto suelta de Transporte, para espacios pequeños como la lista. */
export { tram as transportPhoto };

const TILES = [
  { src: plane, position: 'left top', className: 'col-span-2' },
  { src: tram, position: 'left bottom' },
  { src: bus, position: '60% center' },
  { src: uber, position: 'right top' },
  { src: bikes, position: 'right bottom' },
];

/** Mosaico de Transporte: la llegada a Sevilla y las formas de moverse por la ciudad. */
export function TransportMosaic() {
  return (
    <span className="absolute inset-0 grid grid-cols-2 grid-rows-[1.1fr_1fr_1fr] gap-1 bg-card">
      {TILES.map((t) => (
        <span key={t.src} className={`relative overflow-hidden ${t.className ?? ''}`}>
          <img src={t.src} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: t.position }} />
        </span>
      ))}
    </span>
  );
}

const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const CREDITS = [
  { author: 'Jose A.', url: `${COMMONS}Seville_(Spain)_-_48502164292.jpg`, license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
  { author: 'hrs51', url: `${COMMONS}Strassenbahn_Sevilla_Spanien_2022_-_52037463631.jpg`, license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/' },
  { author: 'Kk70088', url: `${COMMONS}8250FLH.jpg`, license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  { author: 'Francisco Anzola', url: `${COMMONS}Casa_consistorial_de_Sevilla-_51598280028.jpg`, license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/' },
];

/** Autores de las fotos de Transporte (lo exige su licencia; la del coche es de Unsplash y no lo pide). */
export function TransportCredits({ lang }: { lang: Language }) {
  const ui = AUDIO_UI[lang] || AUDIO_UI.en;
  return (
    <p className="text-[10px] leading-snug text-muted-foreground text-center" data-testid="transport-credits">
      {ui.photo}:{' '}
      {CREDITS.map((c, i) => (
        <span key={c.url}>
          {i > 0 && ' · '}
          <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline">{c.author}</a>
          {' ('}
          <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline">{c.license}</a>)
        </span>
      ))}
      {' · Wikimedia Commons ('}{ui.photoChanges})
    </p>
  );
}
