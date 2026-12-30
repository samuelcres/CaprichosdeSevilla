// Eventos de un día de la estancia, dentro del plan, y resumen día a día para «Planifica tu llegada».
import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, ChevronRight, ExternalLink } from 'lucide-react';
import { useLocation } from 'wouter';
import type { LiveEvent } from '@/components/LiveEventCard';
import { cityEventsOn, useDayEvents } from '@/components/TodayPlans';
import { guestAudience } from '@/lib/guests';
import { translations, type Apartment, type Language } from '@/lib/i18n';
import type { StayDay } from '@/lib/itineraryPlanner';
import { STAY_PLAN_UI } from '@/lib/stayPlanContent';
import { shortDay } from '@/lib/useStayPlan';

/** Los de familia, primero si vienen con niños y al final si son pareja; los mercadillos, siempre al final. El resto, como en la agenda. */
function ranked(events: LiveEvent[]): LiveEvent[] {
  const who = guestAudience();
  const score = (e: LiveEvent) => (/mercadillo/i.test(e.name) ? 3 : /familia/i.test(e.category ?? '') ? (who === 'familias' ? 0 : who === 'parejas' ? 2 : 1) : 1);
  return [...events].sort((a, b) => score(a) - score(b));
}

const cityNames = (date: string, lang: Language) => {
  const names = (translations[lang] || translations.en).events.eventNames as Record<string, string>;
  return cityEventsOn(date).map((e) => names[e.nameKey]).filter(Boolean);
};

export default function StayEvents({ date, apartment, lang }: { date: string; apartment: Apartment; lang: Language }) {
  const S = STAY_PLAN_UI[lang] ?? STAY_PLAN_UI.en;
  const [, setLocation] = useLocation();
  const events = useDayEvents(date, lang, apartment);
  const city = cityNames(date, lang);
  const total = (events?.length ?? 0) + city.length;
  return (
    <div className="rounded-xl bg-primary/5 border border-primary/20 px-3 py-2" data-testid="stay-events">
      <p className="text-sm font-bold flex items-center gap-1.5"><CalendarDays className="w-4 h-4 text-primary" aria-hidden="true" />{S.events}</p>
      {city.map((n) => <p key={n} className="py-1 text-sm font-semibold">{n}</p>)}
      {events === null && <div className="my-2 h-10 rounded-lg bg-muted animate-pulse" />}
      <ul className="divide-y divide-border">
        {ranked(events ?? []).slice(0, 3).map((e) => (
          <li key={e.id}>
            <a href={e.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-2">
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-semibold leading-snug line-clamp-2">{e.name}</span>
                <span className="block text-xs text-muted-foreground truncate">{[e.hours ?? e.time, e.venue?.name].filter(Boolean).join(' · ')}</span>
              </span>
              <ExternalLink className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      {events && total === 0 && <p className="py-1 text-sm text-muted-foreground">{S.noEvents}</p>}
      {total > 0 && (
        <button type="button" onClick={() => setLocation(`/events?dia=${date}`)} className="min-h-10 text-sm font-semibold text-primary inline-flex items-center gap-1" data-testid="stay-events-all">
          {S.allEvents} ({total})<ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/** Última hora del evento: el día de llegada no se destaca lo que acaba antes de poder ir. */
const lastHour = (e: LiveEvent) => (e.hours ?? e.time ?? '').match(/\d{2}:\d{2}/g)?.sort().pop() ?? '';

/** Un evento destacado por día, sin repetir los que duran varios días. */
function useHighlights(stay: StayDay[], apartment: Apartment, lang: Language): Record<string, string> {
  const [byDate, setByDate] = useState<Record<string, LiveEvent[]>>({});
  const dates = stay.filter((d) => d.kind !== 'departure').slice(0, 10).map((d) => d.date).join(',');
  useEffect(() => {
    setByDate({});
    const ctrl = new AbortController();
    dates.split(',').filter(Boolean).forEach((date) => {
      fetch(`/api/events?date=${date}&lang=${lang}&apartment=${apartment}`, { signal: ctrl.signal })
        .then((r) => (r.ok && (r.headers.get('content-type') || '').includes('json') ? r.json() : null))
        .then((d) => { if (Array.isArray(d?.events) && !ctrl.signal.aborted) setByDate((prev) => ({ ...prev, [date]: d.events })); })
        .catch(() => { /* sin conexión: el plan se ve igual */ });
    });
    return () => ctrl.abort();
  }, [dates, apartment, lang]);
  return useMemo(() => {
    const seen = new Set<string>();
    const out: Record<string, string> = {};
    dates.split(',').filter(Boolean).forEach((date) => {
      const city = cityNames(date, lang)[0];
      if (city) { out[date] = city; return; }
      const e = ranked(byDate[date] ?? []).find((x) => !seen.has(x.id) && !/mercadillo/i.test(x.name) && (date !== stay[0].date || lastHour(x) >= '17:00'));
      if (e) { seen.add(e.id); out[date] = `${e.time ? `${e.time} · ` : ''}${e.name}`; }
    });
    return out;
  }, [byDate, dates, lang]);
}

export function StayPreview({ stay, apartment, lang, onDay }: { stay: StayDay[]; apartment: Apartment; lang: Language; onDay: (date: string) => void }) {
  const highlights = useHighlights(stay, apartment, lang);
  return (
    <ul className="divide-y divide-border" data-testid="stay-preview">
      {stay.map((d) => (
        <li key={d.date}>
          <button type="button" onClick={() => onDay(d.date)} className="w-full min-h-14 flex items-center gap-3 py-2 text-left" data-testid={`stay-day-${d.date}`}>
            <span className="w-14 shrink-0 text-sm font-bold text-primary leading-tight">{shortDay(d.date, lang)}</span>
            <span className="flex-1 min-w-0">
              <span className="block text-sm font-semibold leading-snug">{d.day.plan.title[lang]}</span>
              {highlights[d.date] && <span className="flex items-center gap-1 text-xs text-muted-foreground"><CalendarDays className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /><span className="truncate">{highlights[d.date]}</span></span>}
            </span>
            <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}
