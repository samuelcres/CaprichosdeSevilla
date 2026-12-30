// «¿Qué hacemos hoy?»: botón de la portada durante la estancia, con los eventos de hoy y de mañana en Sevilla.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'wouter';
import { CalendarDays, CarTaxiFront, ChevronRight, Clock, Footprints, MapPin, PartyPopper, UtensilsCrossed, X } from 'lucide-react';
import { TEXTS, type LiveEvent } from '@/components/LiveEventCard';
import { getEventsForDate } from '@/lib/eventsData';
import { madridNow } from '@/lib/digitalKey';
import { STAY_HELP } from '@/lib/stayHelpContent';
import { translations, type Apartment, type Language } from '@/lib/i18n';

const UI: Record<Language, { eventsToday: string; count: (n: number) => string; tomorrow: string; seeTime: string; agenda: string; none: string; noneTomorrow: string; close: string }> = {
  es: { eventsToday: 'Eventos de hoy', count: (n) => (n === 1 ? '1 evento hoy' : `${n} eventos hoy`), agenda: 'Ver agenda', none: 'Ahora mismo no hay eventos de hoy en la agenda.', tomorrow: 'Mañana', seeTime: 'Hora en su web', noneTomorrow: 'De momento no hay eventos de mañana en la agenda.', close: 'Cerrar' },
  en: { eventsToday: 'Today’s events', count: (n) => (n === 1 ? '1 event today' : `${n} events today`), agenda: 'What’s on', none: 'There are no events listed for today right now.', tomorrow: 'Tomorrow', seeTime: 'Time on its website', noneTomorrow: 'There are no events listed for tomorrow yet.', close: 'Close' },
  fr: { eventsToday: 'Événements du jour', count: (n) => (n === 1 ? '1 événement' : `${n} événements`), agenda: 'Voir l’agenda', none: 'Aucun événement à l’agenda aujourd’hui pour le moment.', tomorrow: 'Demain', seeTime: 'Horaire sur le site', noneTomorrow: 'Aucun événement à l’agenda demain pour le moment.', close: 'Fermer' },
  de: { eventsToday: 'Events heute', count: (n) => (n === 1 ? '1 Event heute' : `${n} Events heute`), agenda: 'Zum Kalender', none: 'Für heute sind im Moment keine Veranstaltungen eingetragen.', tomorrow: 'Morgen', seeTime: 'Uhrzeit auf der Website', noneTomorrow: 'Für morgen sind noch keine Veranstaltungen eingetragen.', close: 'Schließen' },
  it: { eventsToday: 'Eventi di oggi', count: (n) => (n === 1 ? '1 evento oggi' : `${n} eventi oggi`), agenda: 'Vedi agenda', none: 'Al momento non ci sono eventi in agenda per oggi.', tomorrow: 'Domani', seeTime: 'Orario sul sito', noneTomorrow: 'Al momento non ci sono eventi in agenda per domani.', close: 'Chiudi' },
  zh: { eventsToday: '今日活动', count: (n) => `今日 ${n} 场活动`, agenda: '查看日程', none: '目前没有今天的活动信息。', tomorrow: '明天', seeTime: '时间见官网', noneTomorrow: '目前没有明天的活动信息。', close: '关闭' },
  pl: { eventsToday: 'Dziś w Sewilli', count: (n) => `Wydarzenia: ${n}`, agenda: 'Zobacz program', none: 'Na dziś nie ma teraz wydarzeń w programie.', tomorrow: 'Jutro', seeTime: 'Godzina na stronie', noneTomorrow: 'Na jutro nie ma jeszcze wydarzeń w programie.', close: 'Zamknij' },
  pt: { eventsToday: 'Eventos de hoje', count: (n) => (n === 1 ? '1 evento hoje' : `${n} eventos hoje`), agenda: 'Ver agenda', none: 'De momento não há eventos na agenda para hoje.', tomorrow: 'Amanhã', seeTime: 'Hora no site', noneTomorrow: 'De momento não há eventos na agenda para amanhã.', close: 'Fechar' },
};

/** Fecha de hoy en Sevilla (AAAA-MM-DD); se actualiza si la app queda abierta de un día para otro. */
function useSevilleDate(): string {
  const [date, setDate] = useState(() => madridNow().slice(0, 10));
  useEffect(() => {
    const update = () => { if (document.visibilityState === 'visible') setDate(madridNow().slice(0, 10)); };
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  return date;
}

/** Agenda de un día (la misma que la sección Eventos); null mientras carga o si no hay fecha. */
export function useDayEvents(date: string | null, lang: Language, apartment: Apartment): LiveEvent[] | null {
  const [events, setEvents] = useState<LiveEvent[] | null>(null);
  useEffect(() => {
    setEvents(null);
    if (!date) return;
    const ctrl = new AbortController();
    fetch(`/api/events?date=${date}&lang=${lang}&apartment=${apartment}`, { signal: ctrl.signal })
      .then((r) => (r.ok && (r.headers.get('content-type') || '').includes('json') ? r.json() : { events: [] }))
      .then((d) => setEvents(Array.isArray(d?.events) ? d.events : []))
      .catch((err) => { if (err?.name !== 'AbortError') setEvents([]); });
    return () => ctrl.abort();
  }, [date, lang, apartment]);
  return events;
}

const toDate = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
/** Fiestas y grandes citas de la ciudad, que no vienen en la agenda. */
export const cityEventsOn = (iso: string) => getEventsForDate(toDate(iso));
const nextDay = (iso: string) => new Date(Date.parse(`${iso}T12:00:00Z`) + 864e5).toISOString().slice(0, 10);

/** De más temprano a más tarde; los que no tienen hora, al final. */
const byTime = (events: LiveEvent[] | null) => {
  const key = (e: LiveEvent) => e.hours ?? e.time ?? '99';
  return events && [...events].sort((a, b) => key(a).localeCompare(key(b)));
};

export default function PlansButton({ lang, apartment, className }: { lang: Language; apartment: Apartment; className: string }) {
  const U = UI[lang] || UI.en;
  const T = (STAY_HELP[lang] || STAY_HELP.en).today.during;
  const [open, setOpen] = useState(false);
  const date = useSevilleDate();
  const events = useDayEvents(date, lang, apartment);
  const cityEvents = cityEventsOn(date);
  const total = (events?.length ?? 0) + cityEvents.length;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} data-testid="button-today">
        <span className="flex-1 min-w-0">
          {T.title}{' '}
          <span data-cta className="text-xs sm:text-sm font-medium leading-tight">{T.cta}</span>
          <span className="flex items-center gap-1 text-xs sm:text-sm font-medium leading-tight" data-testid="today-events-count">
            <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />{events && total > 0 ? U.count(total) : U.eventsToday}
          </span>
        </span>
        <ChevronRight className="w-5 h-5" />
      </button>
      {open && <PlansSheet lang={lang} apartment={apartment} today={date} todayEvents={events} onClose={() => setOpen(false)} />}
    </>
  );
}

function PlansSheet({ lang, apartment, today, todayEvents, onClose }: {
  lang: Language; apartment: Apartment; today: string; todayEvents: LiveEvent[] | null; onClose: () => void;
}) {
  const [day, setDay] = useState<'today' | 'tomorrow'>('today');
  const tomorrow = nextDay(today);
  // Se pide al abrir el panel, para que «Mañana» salga al momento.
  const tomorrowEvents = useDayEvents(tomorrow, lang, apartment);
  const events = byTime(day === 'today' ? todayEvents : tomorrowEvents);
  const cityEvents = cityEventsOn(day === 'today' ? today : tomorrow);
  const list = useRef<HTMLDivElement>(null);
  const U = UI[lang] || UI.en;
  const T = (STAY_HELP[lang] || STAY_HELP.en).today.during;
  const L = TEXTS[lang] || TEXTS.en;
  const names = (translations[lang] || translations.en).events.eventNames as Record<string, string>;
  const [, setLocation] = useLocation();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, []);

  const shortcut = 'flex items-center justify-center gap-2 rounded-xl text-sm font-semibold py-3 px-2';
  const row = 'flex items-center gap-3 rounded-2xl bg-white dark:bg-card border border-border p-2 text-left';

  return createPortal(
    <div className="fixed inset-0 z-[100] bg-black/50 flex items-end sm:items-center justify-center" onClick={onClose} data-testid="today-sheet">
      <div role="dialog" aria-modal="true" aria-label={T.title} className="w-full sm:max-w-md h-[88dvh] sm:max-h-[720px] flex flex-col bg-background rounded-t-3xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 pb-3 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg">{T.title}</h2>
            <button type="button" onClick={onClose} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center" aria-label={U.close}><X className="w-5 h-5" /></button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setLocation('/tourism')} className={`${shortcut} bg-primary text-primary-foreground`} data-testid="today-tourism"><UtensilsCrossed className="w-4 h-4 shrink-0" />{T.cta}</button>
            <button type="button" onClick={() => setLocation('/events')} className={`${shortcut} border border-primary/40 bg-white dark:bg-card text-primary`} data-testid="today-agenda"><CalendarDays className="w-4 h-4 shrink-0" />{U.agenda}</button>
          </div>
          <div role="tablist" className="grid grid-cols-2 gap-1 rounded-xl bg-muted p-1">
            {([['today', L.today, today], ['tomorrow', U.tomorrow, tomorrow]] as const).map(([id, label, iso]) => (
              <button
                key={id} type="button" role="tab" aria-selected={day === id}
                onClick={() => { setDay(id); list.current?.scrollTo(0, 0); }}
                className={`rounded-lg py-2 px-2 text-sm leading-tight ${day === id ? 'bg-white dark:bg-card text-primary font-bold shadow-sm' : 'text-muted-foreground font-semibold'}`}
                data-testid={`tab-${id}`}
              >
                {label} <span className="font-normal">· {toDate(iso).toLocaleDateString(lang === 'zh' ? 'zh-CN' : lang, { weekday: 'short', day: 'numeric' })}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={list} role="tabpanel" className="flex-1 overflow-y-auto overscroll-contain px-4 pb-6 space-y-2">
          {cityEvents.map((e) => (
            <button key={e.id} type="button" onClick={() => setLocation('/events')} className={`${row} w-full`}>
              <span className="w-16 h-16 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><PartyPopper className="w-7 h-7" /></span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold leading-snug">{names[e.nameKey]}</span>
                <span className="mt-0.5 flex items-start gap-1 text-xs"><MapPin className="w-3.5 h-3.5 shrink-0 mt-px text-primary" />{e.location}</span>
              </span>
            </button>
          ))}
          {events === null && [0, 1, 2].map((i) => <div key={i} className="h-20 rounded-2xl bg-muted animate-pulse" />)}
          {events?.map((e) => (
            <a key={e.id} href={e.url} target="_blank" rel="noopener noreferrer" className={row} data-testid="today-event">
              <span className="relative w-16 h-16 shrink-0 rounded-xl bg-muted overflow-hidden">
                {e.image && <img src={e.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />}
              </span>
              <span className="flex-1 min-w-0">
                <span className="text-sm font-bold leading-snug line-clamp-2">{e.name}</span>
                <span className="mt-1 flex items-start gap-1 text-xs font-semibold text-primary" data-testid="event-time">
                  <Clock className="w-3.5 h-3.5 shrink-0 mt-px" />{e.hours ?? e.time ?? <span className="font-normal text-muted-foreground">{U.seeTime}</span>}
                </span>
                {e.venue?.name && (
                  <span className="mt-0.5 flex items-start gap-1 text-xs" data-testid="event-place"><MapPin className="w-3.5 h-3.5 shrink-0 mt-px text-primary" />{e.venue.name}</span>
                )}
                <span className="mt-0.5 flex items-center text-xs text-muted-foreground">
                  {e.distance && (e.distance.walkMinutes <= 30
                    ? <span className="inline-flex items-center gap-1"><Footprints className="w-3.5 h-3.5" />{e.distance.walkMinutes} min {L.walk}</span>
                    : <span className="inline-flex items-center gap-1"><CarTaxiFront className="w-3.5 h-3.5" />{e.distance.taxiMinutes} min {L.taxi}</span>)}
                </span>
              </span>
              <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground" />
            </a>
          ))}
          {events?.length === 0 && cityEvents.length === 0 && <p className="text-sm text-muted-foreground py-4 text-center">{day === 'today' ? U.none : U.noneTomorrow}</p>}
          {!!events?.length && <p className="text-[11px] text-muted-foreground text-center pt-1">{L.disclaimer}</p>}
        </div>
      </div>
    </div>,
    document.body,
  );
}
