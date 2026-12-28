// «¿Qué hacemos hoy?»: botón de la portada durante la estancia, con los eventos del día en Sevilla.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'wouter';
import { CalendarDays, CarTaxiFront, ChevronRight, Clock, Footprints, PartyPopper, UtensilsCrossed, X } from 'lucide-react';
import { TEXTS, type LiveEvent } from '@/components/LiveEventCard';
import { getEventsForDate } from '@/lib/eventsData';
import { madridNow } from '@/lib/digitalKey';
import { STAY_HELP } from '@/lib/stayHelpContent';
import { translations, type Apartment, type Language } from '@/lib/i18n';

const UI: Record<Language, { eventsToday: string; count: (n: number) => string; heading: string; agenda: string; none: string; close: string }> = {
  es: { eventsToday: 'Eventos de hoy', count: (n) => (n === 1 ? '1 evento hoy' : `${n} eventos hoy`), heading: 'Hoy en Sevilla', agenda: 'Ver agenda', none: 'Ahora mismo no hay eventos de hoy en la agenda.', close: 'Cerrar' },
  en: { eventsToday: 'Today’s events', count: (n) => (n === 1 ? '1 event today' : `${n} events today`), heading: 'Today in Seville', agenda: 'What’s on', none: 'There are no events listed for today right now.', close: 'Close' },
  fr: { eventsToday: 'Événements du jour', count: (n) => (n === 1 ? '1 événement' : `${n} événements`), heading: 'Aujourd’hui à Séville', agenda: 'Voir l’agenda', none: 'Aucun événement à l’agenda aujourd’hui pour le moment.', close: 'Fermer' },
  de: { eventsToday: 'Events heute', count: (n) => (n === 1 ? '1 Event heute' : `${n} Events heute`), heading: 'Heute in Sevilla', agenda: 'Zum Kalender', none: 'Für heute sind im Moment keine Veranstaltungen eingetragen.', close: 'Schließen' },
  it: { eventsToday: 'Eventi di oggi', count: (n) => (n === 1 ? '1 evento oggi' : `${n} eventi oggi`), heading: 'Oggi a Siviglia', agenda: 'Vedi agenda', none: 'Al momento non ci sono eventi in agenda per oggi.', close: 'Chiudi' },
  zh: { eventsToday: '今日活动', count: (n) => `今日 ${n} 场活动`, heading: '今天的塞维利亚', agenda: '查看日程', none: '目前没有今天的活动信息。', close: '关闭' },
  pl: { eventsToday: 'Dziś w Sewilli', count: (n) => `Wydarzenia: ${n}`, heading: 'Dziś w Sewilli', agenda: 'Zobacz program', none: 'Na dziś nie ma teraz wydarzeń w programie.', close: 'Zamknij' },
  pt: { eventsToday: 'Eventos de hoje', count: (n) => (n === 1 ? '1 evento hoje' : `${n} eventos hoje`), heading: 'Hoje em Sevilha', agenda: 'Ver agenda', none: 'De momento não há eventos na agenda para hoje.', close: 'Fechar' },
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

/** Agenda del día (la misma que la sección Eventos); null mientras carga. */
function useTodayEvents(date: string, lang: Language, apartment: Apartment): LiveEvent[] | null {
  const [events, setEvents] = useState<LiveEvent[] | null>(null);
  useEffect(() => {
    const ctrl = new AbortController();
    setEvents(null);
    fetch(`/api/events?date=${date}&lang=${lang}&apartment=${apartment}`, { signal: ctrl.signal })
      .then((r) => (r.ok && (r.headers.get('content-type') || '').includes('json') ? r.json() : { events: [] }))
      .then((d) => setEvents(Array.isArray(d?.events) ? d.events : []))
      .catch((err) => { if (err?.name !== 'AbortError') setEvents([]); });
    return () => ctrl.abort();
  }, [date, lang, apartment]);
  return events;
}

export default function PlansButton({ lang, apartment, className }: { lang: Language; apartment: Apartment; className: string }) {
  const U = UI[lang] || UI.en;
  const T = (STAY_HELP[lang] || STAY_HELP.en).today.during;
  const [open, setOpen] = useState(false);
  const date = useSevilleDate();
  const events = useTodayEvents(date, lang, apartment);
  // Fiestas y grandes citas de la ciudad, que no vienen en la agenda.
  const [y, m, d] = date.split('-').map(Number);
  const cityEvents = getEventsForDate(new Date(y, m - 1, d));
  const total = (events?.length ?? 0) + cityEvents.length;

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className} data-testid="button-today">
        <span className="flex-1 min-w-0">
          {T.title}{' '}
          <span className="text-xs sm:text-sm font-medium leading-tight">{T.cta}</span>
          <span className="flex items-center gap-1 text-xs sm:text-sm font-medium leading-tight" data-testid="today-events-count">
            <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />{events && total > 0 ? U.count(total) : U.eventsToday}
          </span>
        </span>
        <ChevronRight className="w-5 h-5" />
      </button>
      {open && <PlansSheet lang={lang} events={events} cityEvents={cityEvents} onClose={() => setOpen(false)} />}
    </>
  );
}

function PlansSheet({ lang, events, cityEvents, onClose }: {
  lang: Language; events: LiveEvent[] | null; cityEvents: ReturnType<typeof getEventsForDate>; onClose: () => void;
}) {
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
      <div role="dialog" aria-modal="true" aria-label={T.title} className="w-full sm:max-w-md max-h-[88dvh] flex flex-col bg-background rounded-t-3xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 pb-3 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg">{T.title}</h2>
            <button type="button" onClick={onClose} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center" aria-label={U.close}><X className="w-5 h-5" /></button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setLocation('/tourism')} className={`${shortcut} bg-primary text-primary-foreground`} data-testid="today-tourism"><UtensilsCrossed className="w-4 h-4 shrink-0" />{T.cta}</button>
            <button type="button" onClick={() => setLocation('/events')} className={`${shortcut} border border-primary/40 bg-white dark:bg-card text-primary`} data-testid="today-agenda"><CalendarDays className="w-4 h-4 shrink-0" />{U.agenda}</button>
          </div>
          <h3 className="font-bold">{U.heading}</h3>
        </div>

        <div className="overflow-y-auto overscroll-contain px-4 pb-6 space-y-2">
          {cityEvents.map((e) => (
            <button key={e.id} type="button" onClick={() => setLocation('/events')} className={`${row} w-full`}>
              <span className="w-16 h-16 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><PartyPopper className="w-7 h-7" /></span>
              <span className="flex-1 min-w-0 text-sm font-bold leading-snug">{names[e.nameKey]}</span>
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
                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground">
                  {e.time && <span className="inline-flex items-center gap-1 font-semibold text-primary"><Clock className="w-3.5 h-3.5" />{e.time}</span>}
                  {e.distance && (e.distance.walkMinutes <= 30
                    ? <span className="inline-flex items-center gap-1"><Footprints className="w-3.5 h-3.5" />{e.distance.walkMinutes} min {L.walk}</span>
                    : <span className="inline-flex items-center gap-1"><CarTaxiFront className="w-3.5 h-3.5" />{e.distance.taxiMinutes} min {L.taxi}</span>)}
                </span>
              </span>
              <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground" />
            </a>
          ))}
          {events?.length === 0 && cityEvents.length === 0 && <p className="text-sm text-muted-foreground py-4 text-center">{U.none}</p>}
          {!!events?.length && <p className="text-[11px] text-muted-foreground text-center pt-1">{L.disclaimer}</p>}
        </div>
      </div>
    </div>,
    document.body,
  );
}
