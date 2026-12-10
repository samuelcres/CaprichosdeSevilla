import { useState } from 'react';
import { Plane, ExternalLink, Radar, Search, Car, Bus, Clock, AlertTriangle, Phone, Info, Pencil, Trash2 } from 'lucide-react';
import type { Apartment, Language } from '@/lib/i18n';
import {
  FLIGHT_I18N, FlightDir, Zone, SavedFlight, parseFlight, airlineName, departurePlan, arrivalPlan,
  loadFlight, saveFlight, stayDate, aenaFlightsUrl, flightradarUrl, googleFlightUrl, aenaLinks,
} from '@/lib/flightInfo';

const btnOutline = 'inline-flex items-center justify-center gap-1.5 rounded-xl border border-border bg-white text-sm font-semibold py-2.5 px-2 text-center';
const btnPrimary = 'inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold py-2.5 px-2 text-center';
const input = 'w-full rounded-xl border border-border bg-white px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-primary/40';

// Tarjeta «Tu vuelo» de la pantalla de Transporte (aeropuerto, llegada o salida)
export default function FlightCard({ dir, apartment, lang }: { dir: FlightDir; apartment: Apartment; lang: Language }) {
  const F = FLIGHT_I18N[lang] || FLIGHT_I18N.en;
  const saved = loadFlight(dir);
  const [flight, setFlight] = useState<SavedFlight | null>(saved);
  const [editing, setEditing] = useState(!saved);
  const [code, setCode] = useState(saved?.code || '');
  const [date, setDate] = useState(saved?.date || stayDate(dir));
  const [time, setTime] = useState(saved?.time || '');
  const [zone, setZone] = useState<Zone>(saved?.zone || 'schengen');
  const [error, setError] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFlight(code);
    if (!p) { setError(true); return; }
    const f: SavedFlight = { code: p.code, date, time, zone: dir === 'departure' ? zone : undefined };
    saveFlight(dir, f);
    setFlight(f);
    setCode(p.code);
    setError(false);
    setEditing(false);
  };
  const clear = () => {
    saveFlight(dir, null);
    setFlight(null);
    setCode(''); setTime(''); setDate(stayDate(dir));
    setEditing(true);
  };

  const links = aenaLinks(lang);
  const parsed = flight ? parseFlight(flight.code) : null;
  const airline = parsed ? airlineName(parsed.airline) : null;
  const dateLabel = flight?.date
    ? new Date(`${flight.date}T12:00:00`).toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang, { weekday: 'short', day: 'numeric', month: 'short' })
    : '';
  const dep = flight && dir === 'departure' && flight.time ? departurePlan(apartment, flight.time, flight.zone || 'schengen') : null;
  const arr = flight && dir === 'arrival' && flight.time ? arrivalPlan(apartment, flight.time) : null;
  const checkoutDay = stayDate('departure');
  const showCheckout = !!dep?.afterCheckout && (!checkoutDay || !flight?.date || flight.date === checkoutDay);

  return (
    <article className="rounded-2xl bg-white border-2 border-primary/30 shadow-sm p-4 space-y-3" data-testid={`flight-card-${dir}`}>
      <div className="flex items-center gap-3">
        <span className="shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center bg-primary/10 text-primary">
          <Plane className={`w-6 h-6 ${dir === 'arrival' ? 'rotate-45' : '-rotate-45'}`} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-base leading-tight">{F.title}</h3>
          {!flight && <p className="text-xs text-muted-foreground mt-0.5">{dir === 'arrival' ? F.introArrival : F.introDeparture}</p>}
        </div>
      </div>

      {editing ? (
        <form onSubmit={submit} className="space-y-3">
          <label className="block">
            <span className="text-xs font-semibold text-muted-foreground">{F.number}</span>
            <input
              className={`${input} uppercase tracking-wide font-semibold placeholder:normal-case placeholder:tracking-normal placeholder:font-normal`}
              value={code}
              onChange={(e) => { setCode(e.target.value); setError(false); }}
              placeholder={F.placeholder}
              autoCapitalize="characters"
              autoComplete="off"
              spellCheck={false}
              inputMode="text"
              maxLength={10}
              data-testid={`input-flight-${dir}`}
            />
          </label>
          {error && <p className="text-xs text-red-700">{F.invalid}</p>}
          <div className="grid grid-cols-2 gap-2">
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">{F.date}</span>
              <input type="date" className={input} value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label className="block">
              <span className="text-xs font-semibold text-muted-foreground">{dir === 'arrival' ? F.timeArrival : F.timeDeparture}</span>
              <input type="time" className={input} value={time} onChange={(e) => setTime(e.target.value)} data-testid={`input-flight-time-${dir}`} />
            </label>
          </div>
          {dir === 'departure' && (
            <fieldset className="space-y-1.5">
              <legend className="text-xs font-semibold text-muted-foreground mb-1">{F.zoneQ}</legend>
              {(['schengen', 'nonSchengen'] as Zone[]).map((z) => (
                <label key={z} className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm ${zone === z ? 'border-primary bg-primary/5' : 'border-border'}`}>
                  <input type="radio" name="zone" checked={zone === z} onChange={() => setZone(z)} className="accent-[hsl(var(--primary))]" />
                  {z === 'schengen' ? F.schengen : F.nonSchengen}
                </label>
              ))}
            </fieldset>
          )}
          <button type="submit" className={`${btnPrimary} w-full`} data-testid={`button-flight-save-${dir}`}>
            <Plane className="w-4 h-4" /> {F.save}
          </button>
          <p className="text-[11px] text-muted-foreground text-center">{F.savedHint}</p>
        </form>
      ) : flight && (
        <div className="space-y-3">
          {/* Resumen del vuelo */}
          <div className="rounded-xl bg-muted/60 p-3 flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <p className="text-2xl font-extrabold tracking-wide leading-none">{flight.code}</p>
              <p className="text-xs text-muted-foreground mt-1">
                {[airline, dateLabel, flight.time].filter(Boolean).join(' · ')}
              </p>
            </div>
            <button type="button" onClick={() => setEditing(true)} className="w-9 h-9 rounded-full bg-white border border-border flex items-center justify-center" aria-label={F.edit}>
              <Pencil className="w-4 h-4" />
            </button>
            <button type="button" onClick={clear} className="w-9 h-9 rounded-full bg-white border border-border flex items-center justify-center" aria-label={F.clear}>
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Estado del vuelo */}
          <div className="grid grid-cols-2 gap-2">
            <a href={aenaFlightsUrl(lang, dir)} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} col-span-2`} data-testid={`link-aena-${dir}`}>
              <ExternalLink className="w-4 h-4" /> {F.aena}
            </a>
            <a href={flightradarUrl(flight.code)} target="_blank" rel="noopener noreferrer" className={btnOutline}>
              <Radar className="w-4 h-4 text-primary" /> {F.live}
            </a>
            <a href={googleFlightUrl(flight.code, lang)} target="_blank" rel="noopener noreferrer" className={btnOutline}>
              <Search className="w-4 h-4 text-primary" /> {F.google}
            </a>
          </div>
          <p className="text-[11px] text-muted-foreground">{F.aenaHint}</p>

          {/* Salida: a qué hora irse */}
          {dir === 'departure' && (dep ? (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 space-y-2" data-testid="leave-plan">
              <p className="text-sm font-semibold text-amber-900 flex items-center gap-1.5"><Clock className="w-4 h-4" />{F.leaveTitle}</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white p-2.5 text-center">
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Car className="w-3.5 h-3.5" />{F.byTaxi}</p>
                  <p className="text-2xl font-extrabold text-foreground">{dep.taxi}</p>
                  <p className="text-[11px] text-muted-foreground">{F.ride(dep.taxiRide)}</p>
                </div>
                <div className={`rounded-lg bg-white p-2.5 text-center ${dep.busRuns ? '' : 'opacity-50'}`}>
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Bus className="w-3.5 h-3.5" />{F.byBus}</p>
                  <p className={`text-2xl font-extrabold text-foreground ${dep.busRuns ? '' : 'line-through'}`}>{dep.bus}</p>
                  <p className="text-[11px] text-muted-foreground">{F.ride(dep.busRide)}</p>
                </div>
              </div>
              <p className="text-xs text-amber-900">{F.rule(dep.margin / 60)}</p>
              {!dep.busRuns && <p className="text-xs text-amber-900 flex gap-1.5"><AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />{F.busOff}</p>}
              {dep.previousDay && <p className="text-xs text-amber-900 flex gap-1.5"><AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />{F.previousDay}</p>}
              {showCheckout && <p className="text-xs text-amber-900 flex gap-1.5"><Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />{F.checkout}</p>}
            </div>
          ) : <p className="text-xs text-muted-foreground">{F.needTime}</p>)}

          {/* Llegada: a qué hora estará en el apartamento */}
          {dir === 'arrival' && (arr ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 space-y-2" data-testid="arrival-plan">
              <p className="text-sm font-semibold text-emerald-900 flex items-center gap-1.5"><Clock className="w-4 h-4" />{F.arriveTitle}</p>
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-white p-2.5 text-center">
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Car className="w-3.5 h-3.5" />{F.byTaxi}</p>
                  <p className="text-2xl font-extrabold">{arr.taxi}</p>
                </div>
                <div className="rounded-lg bg-white p-2.5 text-center">
                  <p className="text-xs text-muted-foreground flex items-center justify-center gap-1"><Bus className="w-3.5 h-3.5" />{F.byBus}</p>
                  <p className="text-2xl font-extrabold">{arr.bus}</p>
                </div>
              </div>
              <p className="text-xs text-emerald-900">{F.arriveHint}</p>
            </div>
          ) : <p className="text-xs text-muted-foreground">{F.needTime}</p>)}

          <p className="text-[11px] text-muted-foreground flex gap-1.5"><Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />{F.airlineCheck}</p>
        </div>
      )}

      {/* Información oficial del aeropuerto (Aena) */}
      <div className="border-t border-border pt-3 space-y-2">
        <p className="text-xs font-semibold text-muted-foreground">{F.official}</p>
        <div className="grid grid-cols-2 gap-2">
          <a href={dir === 'arrival' ? links.arrivals : links.departures} target="_blank" rel="noopener noreferrer" className={btnOutline}>
            <ExternalLink className="w-4 h-4 text-primary" /> {dir === 'arrival' ? F.arrivalsArea : F.departuresArea}
          </a>
          <a href={links.bus} target="_blank" rel="noopener noreferrer" className={btnOutline}>
            <Bus className="w-4 h-4 text-primary" /> {F.busInfo}
          </a>
          <a href={links.taxi} target="_blank" rel="noopener noreferrer" className={btnOutline}>
            <Car className="w-4 h-4 text-primary" /> {F.taxiInfo}
          </a>
          <a href={`tel:${links.phone}`} className={btnOutline}>
            <Phone className="w-4 h-4 text-primary" /> {F.phone}
          </a>
        </div>
      </div>
    </article>
  );
}
