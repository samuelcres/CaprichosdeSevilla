import { Car, Footprints, Home, Navigation, Plane, Train } from 'lucide-react';
import type { Language } from '@/lib/i18n';
import { GUEST_WALKS, guestAudience } from '@/lib/guests';
import { stayDay } from './Extras';

export type TransportTab = 'arrival' | 'departure' | 'movearound';

export type TransportPlace = 'airport' | 'station' | 'car';

type Ways = { title: string; hint: string } & Record<TransportPlace, string>;
const TXT: Record<Language, { stay: string; arrival: Ways; departure: Ways }> = {
  es: { stay: 'Paseos, también con niños',
    arrival: { title: '3 formas de llegar', hint: 'Elija desde dónde viene', airport: 'Desde el aeropuerto', station: 'Desde Santa Justa (tren)', car: 'En coche' },
    departure: { title: '3 formas de irse', hint: 'Elija adónde va', airport: 'Al aeropuerto', station: 'A Santa Justa (tren)', car: 'En coche' } },
  en: { stay: 'Walks, also with children',
    arrival: { title: '3 ways to arrive', hint: 'Choose where you are coming from', airport: 'From the airport', station: 'From Santa Justa (train)', car: 'By car' },
    departure: { title: '3 ways to leave', hint: 'Choose where you are going', airport: 'To the airport', station: 'To Santa Justa (train)', car: 'By car' } },
  fr: { stay: 'Balades, aussi avec enfants',
    arrival: { title: '3 façons d’arriver', hint: 'Choisissez d’où vous venez', airport: 'Depuis l’aéroport', station: 'Depuis Santa Justa (train)', car: 'En voiture' },
    departure: { title: '3 façons de partir', hint: 'Choisissez où vous allez', airport: 'Vers l’aéroport', station: 'Vers Santa Justa (train)', car: 'En voiture' } },
  de: { stay: 'Spaziergänge, auch mit Kindern',
    arrival: { title: '3 Wege zur Anreise', hint: 'Wählen Sie, woher Sie kommen', airport: 'Vom Flughafen', station: 'Von Santa Justa (Zug)', car: 'Mit dem Auto' },
    departure: { title: '3 Wege zur Abreise', hint: 'Wählen Sie, wohin Sie fahren', airport: 'Zum Flughafen', station: 'Nach Santa Justa (Zug)', car: 'Mit dem Auto' } },
  it: { stay: 'Passeggiate, anche con bambini',
    arrival: { title: '3 modi per arrivare', hint: 'Scelga da dove arriva', airport: 'Dall’aeroporto', station: 'Da Santa Justa (treno)', car: 'In auto' },
    departure: { title: '3 modi per partire', hint: 'Scelga dove va', airport: 'All’aeroporto', station: 'A Santa Justa (treno)', car: 'In auto' } },
  zh: { stay: '步行路线，也适合孩子',
    arrival: { title: '3 种到达方式', hint: '请选择您的出发地', airport: '从机场出发', station: '从圣胡斯塔火车站出发', car: '自驾' },
    departure: { title: '3 种离开方式', hint: '请选择您的目的地', airport: '前往机场', station: '前往圣胡斯塔火车站', car: '自驾' } },
  pl: { stay: 'Spacery, także z dziećmi',
    arrival: { title: '3 sposoby na przyjazd', hint: 'Proszę wybrać, skąd Państwo jadą', airport: 'Z lotniska', station: 'Z Santa Justa (pociąg)', car: 'Samochodem' },
    departure: { title: '3 sposoby na wyjazd', hint: 'Proszę wybrać, dokąd Państwo jadą', airport: 'Na lotnisko', station: 'Na Santa Justa (pociąg)', car: 'Samochodem' } },
  pt: { stay: 'Passeios, também com crianças',
    arrival: { title: '3 formas de chegar', hint: 'Escolha de onde vem', airport: 'Do aeroporto', station: 'De Santa Justa (trem)', car: 'De carro' },
    departure: { title: '3 formas de ir embora', hint: 'Escolha para onde vai', airport: 'Para o aeroporto', station: 'Para Santa Justa (trem)', car: 'De carro' } },
};

// Flecha que entra en la casa (llegada) o que sale de ella (salida)
function HouseArrow({ out }: { out?: boolean }) {
  return (
    <svg viewBox="0 0 44 24" className="w-10 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform={out ? undefined : 'translate(21 0)'}>
        <path d="M2 11 11 3l9 8v8.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 2 19.5Z" />
        <path d="M8 21v-6.5h6V21" />
      </g>
      <path d={out ? 'M25 14h16M35.5 8.5 41 14l-5.5 5.5' : 'M2 14h15M11.5 8.5 17 14l-5.5 5.5'} />
    </svg>
  );
}

/** Pestañas de Transporte como línea del viaje: llegada, estancia y salida, con las fechas de la reserva si se conocen. */
export default function TripLine({ tab, onChange, labels, lang }: {
  tab: TransportTab; onChange: (t: TransportTab) => void; labels: Record<TransportTab, string>; lang: Language;
}) {
  const X = TXT[lang] || TXT.en;
  const audience = guestAudience();
  const steps: { id: TransportTab; sub: string | null }[] = [
    { id: 'arrival', sub: stayDay('from', lang) },
    { id: 'movearound', sub: audience ? GUEST_WALKS[audience][lang].walks : X.stay },
    { id: 'departure', sub: stayDay('to', lang) },
  ];
  return (
    <div className="relative grid grid-cols-3 rounded-2xl bg-white/95 border border-border shadow-sm px-1 pt-4 pb-3" data-testid="trip-line">
      <span className="absolute left-[17%] right-[17%] top-[43px] border-t-[3px] border-dashed border-primary/40" aria-hidden="true" />
      {steps.map(({ id, sub }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-pressed={tab === id}
          className="relative flex flex-col items-center gap-1 text-center px-1"
          data-testid={`tab-${id}`}
        >
          <span className={`w-14 h-14 rounded-full flex items-center justify-center border-[3px] ${
            tab === id ? 'bg-primary border-primary text-primary-foreground' : 'bg-white border-primary/40 text-foreground'
          }`}>
            {id === 'movearound' ? <Footprints className="w-6 h-6" /> : <HouseArrow out={id === 'departure'} />}
          </span>
          <span className={`text-[13px] font-bold leading-tight ${tab === id ? 'text-primary' : ''}`}>{labels[id]}</span>
          {sub && <span className={`text-[11px] leading-tight ${id === 'movearound' ? 'font-semibold text-primary' : 'text-muted-foreground'}`}>{sub}</span>}
        </button>
      ))}
    </div>
  );
}

const PLACES: { id: TransportPlace; icon: typeof Plane; x: number }[] = [
  { id: 'airport', icon: Plane, x: 50 },
  { id: 'station', icon: Train, x: 150 },
  { id: 'car', icon: Car, x: 250 },
];

// Tres caminos que se juntan en la casa (llegada) o que salen de ella (salida); el elegido, en color fuerte.
function Branches({ dir, place }: { dir: 'arrival' | 'departure'; place: TransportPlace }) {
  const ordered = [...PLACES].sort((a, b) => Number(a.id === place) - Number(b.id === place));
  return (
    <svg viewBox="0 0 300 40" className="w-full block text-primary" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ordered.map(({ id, x }) => (
        <g key={id} opacity={id === place ? 1 : 0.28}>
          {dir === 'arrival' ? (
            <>
              <path d={x === 150 ? 'M150 3V35' : `M${x} 3V8Q${x} 19 ${x < 150 ? x + 11 : x - 11} 19H${x < 150 ? 139 : 161}Q150 19 150 29V35`} />
              <path d="M143 29 150 36 157 29" />
            </>
          ) : (
            <>
              <path d={x === 150 ? 'M150 3V35' : `M150 3V8Q150 19 ${x < 150 ? 139 : 161} 19H${x < 150 ? x + 11 : x - 11}Q${x} 19 ${x} 29V35`} />
              <path d={`M${x - 7} 29 ${x} 36 ${x + 7} 29`} />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}

/** Las tres formas de llegar al apartamento, o de irse, unidas a él por sus caminos. */
export function TripWays({ dir, place, onChange, apartmentName, routeUrl, routeLabel, lang }: {
  dir: 'arrival' | 'departure'; place: TransportPlace; onChange: (p: TransportPlace) => void;
  apartmentName: string; routeUrl: string | null; routeLabel: string; lang: Language;
}) {
  const W = (TXT[lang] || TXT.en)[dir];
  const home = (
    <div className="flex justify-center">
      <span className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground pl-3 pr-4 py-2 text-sm font-bold">
        <Home className="w-5 h-5" /> {apartmentName}
      </span>
    </div>
  );
  const tiles = (
    <div className="grid grid-cols-3 gap-2" role="group" aria-label={W.title} data-testid="place-picker">
      {PLACES.map(({ id, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-pressed={place === id}
          className={`rounded-2xl border-2 px-1.5 py-3 flex flex-col items-center gap-1.5 text-center transition-colors ${
            place === id ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-white text-foreground'
          }`}
          data-testid={`place-${id}`}
        >
          <Icon className="w-7 h-7" />
          <span className="text-xs font-semibold leading-tight">{W[id]}</span>
        </button>
      ))}
    </div>
  );
  return (
    <section className="relative rounded-2xl bg-white border-2 border-primary shadow-sm p-3 pt-4" data-testid={`ways-${dir}`}>
      {/* Pico que une el panel con la parada elegida en la línea del viaje */}
      <span
        className={`absolute -top-[11px] w-5 h-5 rotate-45 -translate-x-1/2 bg-white border-l-2 border-t-2 border-primary ${dir === 'arrival' ? 'left-[17%]' : 'left-[83%]'}`}
        aria-hidden="true"
      />
      <h2 className="text-lg font-bold text-center leading-tight">{W.title}</h2>
      <p className="text-sm text-muted-foreground text-center mb-3">{W.hint}</p>
      {dir === 'arrival' ? <>{tiles}<Branches dir={dir} place={place} />{home}</> : <>{home}<Branches dir={dir} place={place} />{tiles}</>}
      {routeUrl && (
        <a
          href={routeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white text-sm font-semibold py-2.5"
          data-testid={`route-${place}-${dir}`}
        >
          <Navigation className="w-4 h-4 text-primary" /> {routeLabel}
        </a>
      )}
    </section>
  );
}
