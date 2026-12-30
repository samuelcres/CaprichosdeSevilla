// «Rutas a pie desde el apartamento» (Transporte › Moverse por Sevilla):
// paseos circulares de distinta duración y tema, con filtro para parejas y familias.
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useLocation } from 'wouter';
import { Baby, ChevronDown, ChevronRight, Clock, Footprints, Headphones, Heart, Lightbulb, Loader2, Navigation, Sunset } from 'lucide-react';
import type { Apartment, Language } from '@/lib/i18n';
import { AUDIO_UI, defaultAudioLang, guideById } from '@/lib/audioguiasContent';
import { startGuide } from '@/lib/audioguidePlayer';
import { ITINERARY_UI, POIS } from '@/lib/itineraryData';
import { GUEST_WALKS, guestAudience } from '@/lib/guests';
import { formatKm } from '@/lib/itineraryPlanner';
import { STOP_GUIDE, STOP_NAME, WALK_TEXT, WALK_UI, legMinutes, sunsetPlan, walksFor, type Audience, type Walk } from '@/lib/walkRoutes';

const WalkMap = lazy(() => import('@/components/WalkMap'));
const AUDIENCE_ICON: Record<Audience, typeof Heart> = { parejas: Heart, familias: Baby };
const AUDIENCES: Audience[] = ['parejas', 'familias'];

const duration = (min: number) => (min < 60 ? `${min} min` : `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ''}`);
const stopName = (place: string, lang: Language) => STOP_NAME[place]?.[lang] ?? POIS[place].title[lang];

function WalkDetails({ walk, apartment, lang }: { walk: Walk; apartment: Apartment; lang: Language }) {
  const ui = WALK_UI[lang] ?? WALK_UI.en;
  const it = ITINERARY_UI[lang] ?? ITINERARY_UI.en;
  const [, setLocation] = useLocation();
  const text = WALK_TEXT[walk.id];
  const names = walk.stops.map((s) => stopName(s.place, lang));
  const sun = sunsetPlan(walk, new Date());
  const credit = guideById(walk.guide);
  const listen = (guide: string) => {
    startGuide(guide, defaultAudioLang(guideById(guide), lang)); // dentro del toque: el móvil deja sonar
    setLocation(`/audioguias?guia=${guide}`);
  };
  const leg = (m: number) => (
    <p className="ml-3.5 border-l-2 border-dashed border-primary/40 pl-6 py-1.5 text-xs text-muted-foreground">{it.minWalk(legMinutes(m))} · {formatKm(m, lang)}</p>
  );
  const home = (label: string) => (
    <p className="flex items-center gap-3 text-sm font-semibold"><span className="w-7 h-7 shrink-0 rounded-lg bg-gray-800 text-white text-sm flex items-center justify-center" aria-hidden="true">🏠</span>{label}</p>
  );
  return (
    <div className="px-3 pb-4 space-y-3">
      {sun && (
        <p className="rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm p-3 flex gap-2" data-testid="walk-sunset"><Sunset className="w-5 h-5 shrink-0" aria-hidden="true" />{ui.sunset(sun.sunset, sun.leave)}</p>
      )}
      {text.tip && (
        <p className="rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm p-3 flex gap-2"><Lightbulb className="w-5 h-5 shrink-0" aria-hidden="true" /><span><strong>{ui.tip}:</strong> {text.tip[lang]}</span></p>
      )}
      <Suspense fallback={<div className="h-[260px] rounded-2xl bg-muted flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" aria-hidden="true" /></div>}>
        <WalkMap walk={walk} apartment={apartment} names={names} homeLabel={it.start} />
      </Suspense>
      <a href={walk.mapsUrl} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold py-2.5 px-2" data-testid={`walk-gmaps-${walk.id}`}>
        <Navigation className="w-4 h-4" aria-hidden="true" /> {it.openRoute}
      </a>
      <div>
        {home(it.start)}
        <ol>
          {walk.stops.map((s, k) => (
            <li key={s.place}>
              {leg(walk.legs[k])}
              <div className="flex gap-3">
                <span className="w-7 h-7 shrink-0 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">{k + 1}</span>
                <div className="min-w-0 pt-0.5">
                  <p className="font-semibold text-sm leading-tight">{names[k]} <span className="font-normal text-xs text-muted-foreground whitespace-nowrap">· {s.minutes} min</span></p>
                  {text.notes?.[s.place] && <p className="text-sm text-muted-foreground leading-snug mt-0.5">{text.notes[s.place][lang]}</p>}
                  {STOP_GUIDE[s.place] && (
                    <button type="button" onClick={() => listen(STOP_GUIDE[s.place])} className="mt-0.5 min-h-8 inline-flex items-center gap-1.5 text-xs font-semibold text-primary" data-testid={`walk-listen-${STOP_GUIDE[s.place]}`}>
                      <Headphones className="w-3.5 h-3.5" aria-hidden="true" /> {it.listen}
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
        {leg(walk.legs[walk.legs.length - 1])}
        {home(it.back)}
      </div>
      <p className="text-[10px] text-muted-foreground">
        {(AUDIO_UI[lang] ?? AUDIO_UI.en).photo}:{' '}
        <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{credit.credit.author}</a>{' ('}
        <a href={credit.credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline">{credit.credit.license}</a>{'), Wikimedia Commons'}
      </p>
    </div>
  );
}

/** Aviso en Llegada y Salida: durante la estancia hay paseos, también para familias. */
export function WalksTeaser({ lang, onOpen }: { lang: Language; onOpen: () => void }) {
  const audience = guestAudience();
  const ui = WALK_UI[lang] ?? WALK_UI.en;
  return (
    <button type="button" onClick={onOpen} className="w-full rounded-2xl bg-white border border-border shadow-sm p-3 flex items-center gap-3 text-left" data-testid="walks-teaser">
      <img src={guideById('03').photoSmall} alt="" loading="lazy" className="w-16 h-16 rounded-xl object-cover shrink-0" />
      <span className="min-w-0 flex-1">
        <span className="block font-bold leading-tight">{audience ? GUEST_WALKS[audience][lang].walks : ui.title}</span>
        <span className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-primary">
          {audience ? ui.title : AUDIENCES.map((a) => {
            const Icon = AUDIENCE_ICON[a];
            return <span key={a} className="inline-flex items-center gap-1"><Icon className="w-3.5 h-3.5" aria-hidden="true" />{ui[a]}</span>;
          })}
        </span>
      </span>
      <ChevronRight className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
    </button>
  );
}

export default function WalkRoutes({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const ui = WALK_UI[lang] ?? WALK_UI.en;
  const [, setLocation] = useLocation();
  const [initial] = useState(() => new URLSearchParams(window.location.search).get('ruta')); // enlace directo (?ruta=id, o ?ruta=todas)
  const [open, setOpen] = useState<string | null>(initial);
  const [filter, setFilter] = useState<Audience | null>(() => (initial && initial in WALK_TEXT ? null : guestAudience())); // según los huéspedes de la reserva;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!initial) return;
    const t = window.setTimeout(() => {
      (document.getElementById(`ruta-${initial}`) ?? root.current)?.scrollIntoView({ block: 'start' });
    }, 80);
    return () => window.clearTimeout(t);
  }, [initial]);
  const walks = walksFor(apartment).filter((w) => !filter || w.audiences.includes(filter));

  return (
    <section ref={root} className="space-y-3 scroll-mt-20" data-testid="walk-routes" aria-labelledby="walk-routes-title">
      <div className="px-1">
        <h2 id="walk-routes-title" className="font-bold text-lg leading-tight flex items-center gap-2"><Footprints className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />{ui.title}</h2>
        <p className="text-sm text-muted-foreground leading-snug mt-1">{ui.intro}</p>
      </div>
      <div className="grid grid-cols-[auto_1fr_1fr] gap-2" role="group" aria-label={ui.title}>
        {[null, ...AUDIENCES].map((a) => {
          const Icon = a && AUDIENCE_ICON[a];
          return (
            <button key={a ?? 'all'} type="button" aria-pressed={filter === a} onClick={() => setFilter(a)}
              className={`min-h-11 px-3 rounded-full border text-sm font-semibold inline-flex items-center justify-center gap-1.5 ${filter === a ? 'bg-primary text-primary-foreground border-primary' : 'bg-white border-border'}`}
              data-testid={`walk-filter-${a ?? 'all'}`}>
              {Icon && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}{a ? ui[a] : ui.all}
            </button>
          );
        })}
      </div>

      {walks.map((w) => {
        const text = WALK_TEXT[w.id];
        const isOpen = open === w.id;
        return (
          <article key={w.id} id={`ruta-${w.id}`} className="rounded-2xl bg-white border border-border shadow-sm overflow-hidden scroll-mt-20" data-testid={`walk-${w.id}`}>
            <button type="button" onClick={() => setOpen(isOpen ? null : w.id)} aria-expanded={isOpen} className="w-full text-left p-3 flex gap-3">
              <img src={guideById(w.guide).photoSmall} alt="" loading="lazy" className="w-20 h-24 rounded-xl object-cover shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="flex items-start gap-2">
                  <span className="flex-1 font-bold leading-tight">{text.title[lang]}</span>
                  <ChevronDown className={`w-5 h-5 text-primary shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </span>
                <span className="block text-sm text-muted-foreground leading-snug mt-0.5">{text.why[lang]}</span>
                <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                  <span className="inline-flex items-center gap-1 text-emerald-800"><Clock className="w-3.5 h-3.5" aria-hidden="true" />{duration(w.totalMinutes)} {ui.withStops}</span>
                  <span className="inline-flex items-center gap-1 text-muted-foreground"><Footprints className="w-3.5 h-3.5" aria-hidden="true" />{formatKm(w.metres, lang)} · {duration(w.walkMinutes)}</span>
                  {w.audiences.map((a) => {
                    const Icon = AUDIENCE_ICON[a];
                    return <span key={a} className="inline-flex items-center gap-1 text-primary"><Icon className="w-3.5 h-3.5" aria-hidden="true" />{ui[a]}</span>;
                  })}
                </span>
              </span>
            </button>
            {isOpen && <WalkDetails walk={w} apartment={apartment} lang={lang} />}
          </article>
        );
      })}

      <p className="text-xs text-muted-foreground px-1">{ui.note}</p>
      <button type="button" onClick={() => setLocation('/tourism?tab=itinerary')} className="w-full min-h-11 rounded-xl border border-border bg-white text-sm font-semibold px-3 inline-flex items-center justify-center gap-1" data-testid="walk-to-itineraries">
        {ui.itineraries}<ChevronRight className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
      </button>
    </section>
  );
}
