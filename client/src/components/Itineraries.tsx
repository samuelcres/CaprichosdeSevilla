// «Itinerarios» (pestaña de Comer y visitar): planes de 1 a 6 días con salida y vuelta
// al apartamento, mapa del recorrido y dónde comer en cada momento.
import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'wouter';
import { Clock, Footprints, Headphones, Home, Map as MapIcon, Navigation, Bus, Info, UtensilsCrossed, LocateFixed, Loader2, ChevronDown } from 'lucide-react';
import type { Apartment, Language } from '@/lib/i18n';
import { ITINERARY_UI, mealForTime, type MealKind } from '@/lib/itineraryData';
import StayEvents from '@/components/StayEvents';
import { STAY_PLAN_UI } from '@/lib/stayPlanContent';
import { shortDay, useStayPlan } from '@/lib/useStayPlan';
import { madridNow } from '@/lib/digitalKey';
import { formatKm, nearestRestaurants, resolvePlan, restaurantCoords, walkMins, type LatLng, type ResolvedItem, type Segment } from '@/lib/itineraryPlanner';
import { restaurantText, type Restaurant } from '@/lib/restaurantData';
import { APARTMENT_COORDS, defaultAudioLang, guideById } from '@/lib/audioguiasContent';
import { startGuide } from '@/lib/audioguidePlayer';

const ItineraryMap = lazy(() => import('@/components/ItineraryMap'));
const MEAL_EMOJI: Record<MealKind, string> = { breakfast: '🥐', lunch: '🍽️', coffee: '☕', dinner: '🍷' };
const STORE_KEY = 'cs.itinerary.days';

function readDays(): number {
  try { const n = Number(localStorage.getItem(STORE_KEY)); return n >= 1 && n <= 6 ? n : 0; } catch { return 0; }
}

function SegmentLine({ seg, lang }: { seg: Segment; lang: Language }) {
  const ui = ITINERARY_UI[lang] ?? ITINERARY_UI.en;
  const longWalk = seg.mode === 'walk' && seg.minutes >= 25;
  return (
    <div className="flex items-center gap-2 pl-[1.15rem] py-1 text-xs text-muted-foreground">
      <span className="w-0.5 h-5 bg-primary/30 rounded" aria-hidden="true" />
      {seg.mode === 'bus' ? <Bus className="w-3.5 h-3.5" aria-hidden="true" /> : <Footprints className="w-3.5 h-3.5" aria-hidden="true" />}
      <span>
        {seg.mode === 'bus' ? `≈ ${seg.minutes} min ${ui.bus} (M-170A / M-170B)` : `${ui.minWalk(seg.minutes)} · ${formatKm(seg.metres, lang)}`}
        {longWalk && ' · 🚕 / 🚌'}
      </span>
    </div>
  );
}

// Foto del sitio: la del local (aportada) manda; si no, la del plato.
const placePhoto = (r: Restaurant): string | undefined => r.localPhoto?.src || r.photo;

function MealCard({ item, lang }: { item: Extract<ResolvedItem, { kind: 'meal' }>; lang: Language }) {
  const ui = ITINERARY_UI[lang] ?? ITINERARY_UI.en;
  const [more, setMore] = useState(false);
  const r = item.place;
  const { description } = restaurantText(r, lang);
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/70 dark:bg-amber-950/20 dark:border-amber-900 p-3" data-testid={`itinerary-meal-${item.meal}`}>
      <p className="text-xs font-bold uppercase tracking-wide text-amber-700 dark:text-amber-400">{MEAL_EMOJI[item.meal]} {item.time} · {ui.meals[item.meal]}</p>
      <div className="mt-1 flex gap-3">
        {placePhoto(r) && <img src={placePhoto(r)} alt="" loading="lazy" className="w-20 h-20 rounded-lg object-cover shrink-0" />}
        <div className="min-w-0">
          <p className="font-semibold text-sm">{r.name}</p>
          <p className="text-xs text-muted-foreground leading-snug line-clamp-3">{description}</p>
        </div>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        <a href={r.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-card border border-border px-2.5 py-1 text-xs font-semibold text-primary">
          <Navigation className="w-3.5 h-3.5" aria-hidden="true" /> {ui.directions}
        </a>
        {item.alternatives.length > 0 && (
          <button type="button" onClick={() => setMore((v) => !v)} aria-expanded={more} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-muted-foreground hover:text-foreground">
            {ui.alternatives} <ChevronDown className={`w-3.5 h-3.5 transition-transform ${more ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        )}
      </div>
      {more && (
        <ul className="mt-2 space-y-1">
          {item.alternatives.map((a) => (
            <li key={a.id}>
              <a href={a.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-xs underline">{a.name}</a>
              <span className="text-xs text-muted-foreground"> · {ui.minWalk(walkMins(item.coords, restaurantCoords(a)))}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function StopCard({ item, n, lang, onSeeVisit }: { item: Extract<ResolvedItem, { kind: 'stop' }>; n: number; lang: Language; onSeeVisit?: (visitId: string) => void }) {
  const ui = ITINERARY_UI[lang] ?? ITINERARY_UI.en;
  const [, setLocation] = useLocation();
  const p = item.poi;
  const listen = () => {
    if (!p.guide) return;
    startGuide(p.guide, defaultAudioLang(guideById(p.guide), lang)); // dentro del toque: el móvil deja sonar
    setLocation(`/audioguias?guia=${p.guide}`);
  };
  return (
    <div className="flex gap-3" data-testid={`itinerary-stop-${p.id}`}>
      <span className="mt-0.5 w-9 h-9 shrink-0 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center shadow">{n}</span>
      <div className="min-w-0 flex-1 rounded-xl border border-border bg-card p-3 shadow-sm">
        <p className="text-xs font-semibold text-primary">{item.time}</p>
        <p className="font-bold leading-tight">{p.title[lang] ?? p.title.es}</p>
        <p className="text-sm text-muted-foreground leading-snug mt-0.5">{p.text[lang] ?? p.text.es}</p>
        <p className="mt-1 text-xs text-muted-foreground inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" aria-hidden="true" />{ui.atPlace}: {p.minutes >= 60 ? `${Math.floor(p.minutes / 60)} h${p.minutes % 60 ? ` ${p.minutes % 60} min` : ''}` : `${p.minutes} min`}</p>
        {p.tip && <p className="mt-1 text-xs text-amber-700 dark:text-amber-400 flex gap-1"><Info className="w-3.5 h-3.5 shrink-0 mt-px" aria-hidden="true" />{p.tip[lang] ?? p.tip.es}</p>}
        {(p.guide || (p.visitId && onSeeVisit)) && (
          <div className="mt-2 flex flex-wrap gap-2">
            {p.guide && (
              <button type="button" onClick={listen} className="inline-flex items-center gap-1.5 rounded-lg bg-primary text-primary-foreground px-2.5 py-1.5 text-xs font-semibold" data-testid={`itinerary-listen-${p.guide}`}>
                <Headphones className="w-3.5 h-3.5" aria-hidden="true" /> {ui.listen}
              </button>
            )}
            {p.visitId && onSeeVisit && (
              <button type="button" onClick={() => onSeeVisit(p.visitId!)} className="rounded-lg border border-border px-2.5 py-1.5 text-xs font-medium">{ui.seeVisit}</button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// «¿Dónde comer ahora?»: según la hora, los sitios recomendados más cercanos.
function EatNow({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const ui = ITINERARY_UI[lang] ?? ITINERARY_UI.en;
  const [now, setNow] = useState(() => new Date());
  const [origin, setOrigin] = useState<{ pos: LatLng; mine: boolean }>({ pos: APARTMENT_COORDS[apartment], mine: false });
  const [locating, setLocating] = useState(false);
  useEffect(() => { const t = window.setInterval(() => setNow(new Date()), 60000); return () => window.clearInterval(t); }, []);
  useEffect(() => { setOrigin({ pos: APARTMENT_COORDS[apartment], mine: false }); }, [apartment]);
  const meal = mealForTime(now);
  const places: Restaurant[] = useMemo(() => (meal ? nearestRestaurants(meal, origin.pos, new Set(), 3) : []), [meal, origin]);

  const nearMe = () => {
    if (!('geolocation' in navigator)) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => { setOrigin({ pos: [p.coords.latitude, p.coords.longitude], mine: true }); setLocating(false); },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  };

  return (
    <section className="rounded-2xl border border-primary/30 bg-white/95 dark:bg-card p-4 shadow-sm" aria-labelledby="eat-now" data-testid="eat-now">
      <div className="flex items-center justify-between gap-2">
        <h3 id="eat-now" className="font-bold flex items-center gap-2"><UtensilsCrossed className="w-5 h-5 text-primary" aria-hidden="true" />{ui.now}</h3>
        <span className="text-xs font-semibold text-primary">{meal ? `${MEAL_EMOJI[meal]} ${ui.meals[meal]}` : '🌙'}</span>
      </div>
      {meal ? (
        <>
          <p className="text-xs text-muted-foreground mt-0.5">{ui.nowIntro}</p>
          <div className="mt-2 flex gap-2" role="radiogroup" aria-label={ui.now}>
            <button type="button" role="radio" aria-checked={!origin.mine} onClick={() => setOrigin({ pos: APARTMENT_COORDS[apartment], mine: false })} className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold border ${!origin.mine ? 'bg-primary text-primary-foreground border-primary' : 'border-border'}`}>
              <Home className="w-3.5 h-3.5" aria-hidden="true" />{ui.nearApt}
            </button>
            <button type="button" role="radio" aria-checked={origin.mine} onClick={nearMe} className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold border ${origin.mine ? 'bg-primary text-primary-foreground border-primary' : 'border-border'}`} data-testid="eat-now-near-me">
              {locating ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />}{ui.nearMe}
            </button>
          </div>
          <ul className="mt-2 divide-y divide-border">
            {places.map((r) => (
              <li key={r.id} className="py-2 flex items-center justify-between gap-2">
                {placePhoto(r) && <img src={placePhoto(r)} alt="" loading="lazy" className="w-14 h-14 rounded-lg object-cover shrink-0" />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold truncate">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{ui.minWalk(walkMins(origin.pos, restaurantCoords(r)))}</p>
                </div>
                <a href={r.mapsUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-xs font-semibold text-primary">
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />{ui.directions}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-muted-foreground">{ui.confirmHours}</p>
        </>
      ) : (
        <p className="text-sm text-muted-foreground mt-1">{ui.nothingNow}</p>
      )}
    </section>
  );
}

export default function Itineraries({ apartment, lang, onSeeVisit }: { apartment: Apartment; lang: Language; onSeeVisit?: (visitId: string) => void }) {
  const ui = ITINERARY_UI[lang] ?? ITINERARY_UI.en;
  const [days, setDays] = useState<number>(readDays);
  const stay = useStayPlan(apartment);
  const su = STAY_PLAN_UI[lang] ?? STAY_PLAN_UI.en;
  const [byStay, setByStay] = useState(stay.length > 0);
  // Día del enlace (?dia=), hoy si la estancia ya ha empezado o, si no, el primero.
  const [dayIdx, setDayIdx] = useState(() => {
    const linked = new URLSearchParams(window.location.search).get('dia');
    const today = madridNow().slice(0, 10);
    return Math.max(0, stay.findIndex((d) => d.date === linked), linked ? 0 : stay.findIndex((d) => d.date === today));
  });
  const [showMap, setShowMap] = useState(false);
  const plan = useMemo(() => (byStay ? stay.map((d) => d.day) : days ? resolvePlan(apartment, days) : []), [apartment, days, byStay, stay]);
  const day = plan[Math.min(dayIdx, plan.length - 1)];
  const stayDay = byStay ? stay[Math.min(dayIdx, stay.length - 1)] : undefined;
  // Desde «Planifica tu llegada» (?dia=) se baja directamente al plan, que queda debajo de otras tarjetas.
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!stay.length || !new URLSearchParams(window.location.search).has('dia')) return;
    const t = window.setTimeout(() => top.current?.scrollIntoView({ block: 'start' }), 150);
    return () => window.clearTimeout(t);
  }, []);
  const switchMode = (dated: boolean) => { setByStay(dated); setDayIdx(0); setShowMap(false); };

  const choose = (n: number) => {
    setDays(n); setDayIdx(0); setShowMap(false);
    try { localStorage.setItem(STORE_KEY, String(n)); } catch { /* sin almacenamiento */ }
  };

  let stopN = 0;
  return (
    <div ref={top} className="space-y-4 scroll-mt-24" data-testid="itineraries">
      <div className="rounded-2xl bg-white/95 dark:bg-card border border-border p-4 shadow-sm">
        <h2 className="text-xl font-bold leading-tight">{byStay ? su.title : ui.title}</h2>
        <p className="text-sm text-muted-foreground mt-1">{byStay ? su.intro : ui.intro}</p>
        {stay.length > 0 && (
          <button type="button" onClick={() => switchMode(!byStay)} className="mt-1 min-h-10 text-sm font-semibold text-primary underline underline-offset-2" data-testid="itinerary-mode">
            {byStay ? su.otherDays : su.myDates}
          </button>
        )}
        {!byStay && <>
        <p className="mt-3 text-sm font-semibold" id="itinerary-days-label">{ui.howMany}</p>
        <div className="mt-2 grid grid-cols-6 gap-1.5" role="radiogroup" aria-labelledby="itinerary-days-label">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={days === n}
              aria-label={ui.days(n)}
              onClick={() => choose(n)}
              className={`h-12 rounded-xl border text-lg font-bold transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 ${days === n ? 'bg-primary text-primary-foreground border-primary' : 'bg-white dark:bg-card border-border hover:border-primary'}`}
              data-testid={`itinerary-days-${n}`}
            >
              {n}
            </button>
          ))}
        </div>
        </>}
      </div>

      {day && (
        <>
          {plan.length > 1 && (
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar" role="tablist" aria-label={ui.title}>
              {plan.map((_, k) => (
                <button key={k} type="button" role="tab" aria-selected={k === dayIdx} onClick={() => { setDayIdx(k); setShowMap(false); }}
                  className={`shrink-0 rounded-full px-4 h-9 text-sm font-semibold border ${k === dayIdx ? 'bg-primary text-primary-foreground border-primary' : 'bg-white dark:bg-card border-border'}`}
                  data-testid={`itinerary-day-${k + 1}`}>
                  {byStay ? shortDay(stay[k].date, lang) : ui.day(k + 1)}
                </button>
              ))}
            </div>
          )}

          <section className="rounded-2xl bg-white/95 dark:bg-card border border-border p-4 shadow-sm space-y-3" aria-labelledby="itinerary-day-title">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-primary">{stayDay ? shortDay(stayDay.date, lang, true) : `${ui.day(dayIdx + 1)} · ${ui.days(days)}`}</p>
              <h3 id="itinerary-day-title" className="text-lg font-bold leading-tight">{day.plan.title[lang] ?? day.plan.title.es}</h3>
              <p className="text-sm text-muted-foreground">{day.plan.intro[lang] ?? day.plan.intro.es}</p>
              {day.items.length > 0 && <p className="mt-1 text-xs font-semibold inline-flex items-center gap-1" data-testid="itinerary-total">
                <Footprints className="w-3.5 h-3.5" aria-hidden="true" />{ui.total} {formatKm(day.walkMetres, lang)} · ≈ {Math.round(day.walkMinutes / 5) * 5} min{day.hasBus ? ` + 🚌` : ''}
              </p>}
              {stayDay && day.items.length === 0 && <p className="mt-1 text-sm font-semibold">{su.late}</p>}
            </div>

            {stayDay && stayDay.kind !== 'departure' && <StayEvents date={stayDay.date} apartment={apartment} lang={lang} />}

            {day.items.length > 0 && <>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => setShowMap((v) => !v)} aria-expanded={showMap} className="inline-flex items-center gap-1.5 rounded-xl border border-primary/40 px-3 h-10 text-sm font-semibold text-primary" data-testid="itinerary-map-toggle">
                <MapIcon className="w-4 h-4" aria-hidden="true" />{showMap ? ui.hideMap : ui.mapRoute}
              </button>
              <a href={day.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 text-white px-3 h-10 text-sm font-semibold" data-testid="itinerary-gmaps">
                <Navigation className="w-4 h-4" aria-hidden="true" />{ui.openRoute}
              </a>
            </div>
            {showMap && (
              <Suspense fallback={<div className="h-[300px] rounded-2xl bg-muted flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" aria-hidden="true" /></div>}>
                <ItineraryMap day={day} apartment={apartment} lang={lang} />
              </Suspense>
            )}

            <ol className="space-y-1" aria-label={day.plan.title[lang] ?? day.plan.title.es}>
              <li className="flex items-center gap-3 text-sm font-semibold">
                <span className="w-9 h-9 rounded-xl bg-gray-800 text-white flex items-center justify-center" aria-hidden="true">🏠</span>{ui.start}
              </li>
              {day.items.map((it, k) => (
                <li key={k}>
                  <SegmentLine seg={it.segment} lang={lang} />
                  {it.kind === 'stop'
                    ? <StopCard item={it} n={++stopN} lang={lang} onSeeVisit={onSeeVisit} />
                    : <div className="pl-12"><MealCard item={it} lang={lang} /></div>}
                </li>
              ))}
              <li>
                <SegmentLine seg={day.back} lang={lang} />
                <div className="flex items-center gap-3 text-sm font-semibold">
                  <span className="w-9 h-9 rounded-xl bg-gray-800 text-white flex items-center justify-center" aria-hidden="true">🏠</span>{ui.back}
                </div>
              </li>
            </ol>
            <p className="text-xs text-muted-foreground flex gap-1"><Info className="w-3.5 h-3.5 shrink-0 mt-px" aria-hidden="true" />{ui.orientative}</p>
            </>}
          </section>
        </>
      )}

      <EatNow apartment={apartment} lang={lang} />
    </div>
  );
}
