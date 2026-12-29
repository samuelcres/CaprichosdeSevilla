import { ArrowUpDown, Car, Footprints, Home, Navigation, Plane, Train } from 'lucide-react';

export type Tab = 'arrival' | 'departure' | 'movearound';
export type Place = 'airport' | 'station' | 'car';
interface P {
  v: string; tab: Tab; setTab: (t: Tab) => void; place: Place; setPlace: (p: Place) => void;
  L: { arrival: string; departure: string; move: string; airport: string; station: string; car: string; home: string; route: string };
  routeUrl?: string; picker: React.ReactNode;
}

// Maleta + flecha + casa: el orden dice si se llega o se sale
function GoIcon({ out, className = 'w-12 h-7' }: { out?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 44 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <g transform={out ? 'translate(0 0)' : 'translate(21 0)'}>
        <path d="M2 11 11 3l9 8v8.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 2 19.5Z" />
        <path d="M8 21v-6.5h6V21" />
      </g>
      <path d={out ? 'M25 14h16M35.5 8.5 41 14l-5.5 5.5' : 'M2 14h15M11.5 8.5 17 14l-5.5 5.5'} />
    </svg>
  );
}

function House() {
  return (
    <g>
      <rect x="0" y="16" width="50" height="50" fill="#FFF7EC" />
      <path d="M-4 17 25 0l29 17Z" fill="#C2562A" />
      <rect x="0" y="16" width="50" height="4" fill="#F2B33D" />
      <rect x="6" y="26" width="11" height="14" rx="1" fill="#7FB4CC" /><rect x="4" y="40" width="15" height="3" fill="#3E7B4F" />
      <rect x="33" y="26" width="11" height="14" rx="1" fill="#7FB4CC" /><rect x="31" y="40" width="15" height="3" fill="#3E7B4F" />
      <path d="M17 66V52a8 8 0 0 1 16 0v14Z" fill="#7A3B1D" /><circle cx="29.500" cy="56" r="1.200" fill="#F2B33D" />
    </g>
  );
}
function Walker() {
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx="12" cy="5" r="5" fill="#5A3420" />
      <path d="M12 14 11 28" stroke="#1F5673" strokeWidth="8" />
      <path d="m11 31 6 7 1 9M11 31l-3 8-6 7" stroke="#2C2C34" strokeWidth="4" />
      <path d="m12 16 7 7 5-2" stroke="#1F5673" strokeWidth="3.500" />
      <path d="M11 16 3 24l-6 3" stroke="#1F5673" strokeWidth="3.500" />
      <path d="M-4 27-9 32" stroke="#444" strokeWidth="1.800" />
      <rect x="-18" y="31" width="13" height="15" rx="2.500" fill="#EA6A2A" /><path d="M-14 34v9M-9 34v9" stroke="#fff" strokeWidth="1.300" />
      <circle cx="-15" cy="47" r="1.500" fill="#333" /><circle cx="-8" cy="47" r="1.500" fill="#333" />
    </g>
  );
}
function Scene({ out }: { out?: boolean }) {
  return (
    <svg viewBox="0 0 160 88" className="w-full block" aria-hidden="true">
      <rect width="160" height="88" fill={out ? '#CFE3EE' : '#FFE2BC'} />
      <circle cx="24" cy="20" r="9" fill={out ? '#fff' : '#F9B53C'} />
      <rect y="76" width="160" height="12" fill={out ? '#A9C4D1' : '#EDC08C'} />
      <g transform="translate(98 10)"><House /></g>
      {/* Al salir, la persona va hacia la izquierda, alejándose de la casa */}
      <g transform={out ? 'translate(62 29) scale(-1 1)' : 'translate(56 29)'}><Walker /></g>
      <path d={out ? 'M32 54H12m7-7-7 7 7 7' : 'M12 54h16m-7-7 7 7-7 7'} fill="none" stroke="#EA5B1B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const Q = ({ children }: { children: React.ReactNode }) => <p className="text-[15px] font-bold text-center pt-1">{children}</p>;

export default function TransportHead({ v, tab, setTab, place, setPlace, L, routeUrl, picker }: P) {
  const out = tab === 'departure';
  const question = tab !== 'movearound' && <Q>{out ? '¿Adónde va?' : '¿Desde dónde viene?'}</Q>;
  const seg = (on: boolean) => on ? 'bg-primary text-primary-foreground' : 'text-foreground';

  if (v === 'A') return (
    <>
      <div className="grid grid-cols-3 gap-1.5 p-1.5 bg-white/90 border border-border shadow-sm rounded-xl">
        {([['arrival', L.arrival], ['departure', L.departure], ['movearound', L.move]] as [Tab, string][]).map(([id, label]) => (
          <button key={id} type="button" onClick={() => setTab(id)} data-testid={`tab-${id}`}
            className={`flex flex-col items-center justify-center gap-1 rounded-lg py-2 px-1 text-xs font-semibold leading-tight min-h-16 ${seg(tab === id)}`}>
            {id === 'movearound' ? <Footprints className="w-7 h-7" /> : <GoIcon out={id === 'departure'} />}
            {label}
          </button>
        ))}
      </div>
      {question}{tab !== 'movearound' && picker}
    </>
  );

  if (v === 'B') return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {([['arrival', L.arrival, 'Voy al apartamento'], ['departure', L.departure, 'Dejo el apartamento']] as [Tab, string, string][]).map(([id, label, sub]) => (
          <button key={id} type="button" onClick={() => setTab(id)} data-testid={`tab-${id}`}
            className={`rounded-2xl overflow-hidden bg-white text-left shadow-sm border-[3px] ${tab === id ? 'border-primary' : 'border-white'}`}>
            <Scene out={id === 'departure'} />
            <span className={`block px-3 py-2 ${seg(tab === id)}`}>
              <span className="block text-base font-bold leading-tight">{label}</span>
              <span className="block text-xs leading-tight mt-0.5">{sub}</span>
            </span>
          </button>
        ))}
      </div>
      <button type="button" onClick={() => setTab('movearound')} data-testid="tab-movearound"
        className={`w-full rounded-2xl border border-border shadow-sm py-3 flex items-center justify-center gap-2 text-sm font-semibold ${tab === 'movearound' ? 'bg-primary text-white' : 'bg-white'}`}>
        <Footprints className="w-5 h-5" /> {L.move}
      </button>
      {question}{tab !== 'movearound' && picker}
    </>
  );

  if (v === 'C') return (
    <>
      <div className="relative grid grid-cols-3 rounded-2xl bg-white/95 border border-border shadow-sm px-1 pt-4 pb-3">
        <span className="absolute left-[17%] right-[17%] top-[43px] border-t-[3px] border-dashed border-primary/40" />
        {([['arrival', L.arrival, 'vie, 15 ene'], ['movearound', L.move, 'Durante su estancia'], ['departure', L.departure, 'lun, 18 ene']] as [Tab, string, string][]).map(([id, label, sub]) => (
          <button key={id} type="button" onClick={() => setTab(id)} data-testid={`tab-${id}`} className="relative flex flex-col items-center gap-1 text-center px-1">
            <span className={`w-14 h-14 rounded-full flex items-center justify-center border-[3px] ${tab === id ? 'bg-primary border-primary text-white' : 'bg-white border-primary/40 text-foreground'}`}>
              {id === 'movearound' ? <Footprints className="w-6 h-6" /> : <GoIcon out={id === 'departure'} className="w-10 h-6" />}
            </span>
            <span className={`text-[13px] font-bold leading-tight ${tab === id ? 'text-primary' : ''}`}>{label}</span>
            <span className="text-[11px] text-muted-foreground leading-tight">{sub}</span>
          </button>
        ))}
      </div>
      {question}{tab !== 'movearound' && picker}
    </>
  );

  // D: origen y destino, con botón para invertir
  const places = [['airport', Plane, L.airport], ['station', Train, L.station], ['car', Car, L.car]] as [Place, typeof Plane, string][];
  const cur = places.find((x) => x[0] === place)!;
  const PIcon = cur[1];
  const placeRow = <span className="flex items-center gap-3"><span className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center"><PIcon className="w-6 h-6" /></span><span className="font-bold text-base">{cur[2]}</span></span>;
  const homeRow = <span className="flex items-center gap-3"><span className="w-11 h-11 rounded-full bg-white text-primary flex items-center justify-center"><Home className="w-6 h-6" /></span><span className="font-bold text-base">{L.home}</span></span>;
  return (
    <>
      <div className="grid grid-cols-2 gap-1.5 p-1.5 bg-white/90 border border-border shadow-sm rounded-xl">
        {([['go', 'Llegada y salida'], ['movearound', L.move]] as [string, string][]).map(([id, label]) => {
          const on = (id === 'movearound') === (tab === 'movearound');
          return <button key={id} type="button" onClick={() => setTab(id === 'go' ? 'arrival' : 'movearound')} className={`rounded-lg py-2.5 text-[13px] font-semibold ${seg(on)}`}>{label}</button>;
        })}
      </div>
      {tab !== 'movearound' && (
        <div className="rounded-2xl bg-primary text-white p-4 shadow-md">
          <p className="text-lg font-extrabold leading-tight mb-3">{out ? 'Salida: dejo el apartamento' : 'Llegada: voy al apartamento'}</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <span className="block text-xs mb-1">Desde</span>{out ? homeRow : placeRow}
              <span className="block ml-[21px] h-4 my-1 border-l-2 border-dashed border-white/80" />
              <span className="block text-xs mb-1">Hasta</span>{out ? placeRow : homeRow}
            </div>
            <button type="button" onClick={() => setTab(out ? 'arrival' : 'departure')} data-testid={out ? 'tab-arrival' : 'tab-departure'} className="shrink-0 w-[88px] rounded-2xl bg-white text-primary py-3 px-1 flex flex-col items-center gap-1 text-xs font-bold leading-tight">
              <ArrowUpDown className="w-7 h-7" />{out ? 'Cambiar a llegada' : 'Cambiar a salida'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {places.map(([id, I, label]) => (
              <button key={id} type="button" onClick={() => setPlace(id)} data-testid={`place-${id}`}
                className={`rounded-xl py-2 px-1 flex flex-col items-center gap-1 text-[11px] font-semibold leading-tight ${place === id ? 'bg-white text-primary' : 'bg-white/15'}`}>
                <I className="w-5 h-5" />{id === 'station' ? 'Santa Justa' : label}
              </button>
            ))}
          </div>
          {routeUrl && <a href={routeUrl} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold pt-1"><Navigation className="w-4 h-4" />{L.route}</a>}
        </div>
      )}
    </>
  );
}
