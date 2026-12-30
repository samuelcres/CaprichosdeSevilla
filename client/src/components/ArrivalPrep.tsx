// «Planifica tu llegada»: lista de pasos antes del viaje (registro de viajeros, hora de llegada,
// reservar visitas, itinerarios, cómo llegar, cómo entrar, consignas y guardar la app). Cada paso se marca en el móvil del huésped.
import { useEffect, useState } from 'react';
import { useLocation } from 'wouter';
import { Check, ClipboardCheck, Clock, Bus, DoorOpen, Ticket, Map as MapIcon, Luggage, Smartphone, ChevronRight, ExternalLink, PartyPopper, Users } from 'lucide-react';
import PageHeader from './PageHeader';
import { ArrivalTimeCard, requestScrollTo } from './StayHelp';
import { ARRIVAL, REGISTRATION_URL, PrepItemId, PREP_ORDER as ORDER, isStandalone, readDone, registrationConfirmed, writeDone } from '@/lib/arrivalContent';
import type { Apartment, Language } from '@/lib/i18n';
import { visitDetails } from '@/lib/visitData';
import { arrivalTimeOnFile, knownArrival } from '@/lib/arrivalTime';
import { checkinOpened, clearCheckinOpened, markCheckinOpened, onlineCheckinUrl, toursAllowed } from '@/lib/reservation';
import { STAY_PLAN_UI, tourUrl } from '@/lib/stayPlanContent';
import { useStayPlan } from '@/lib/useStayPlan';
import { StayPreview } from './StayEvents';
import ibarraImageUrl from '@assets/FotoIbarra_1759702831594.webp';
import quevedoImageUrl from '@assets/FotoQuevedo_1759702831586.webp';

const visitUrl = (id: string) => visitDetails.find((v) => v.id === id)?.website;

const ICONS: Record<PrepItemId, JSX.Element> = {
  registration: <ClipboardCheck className="w-5 h-5" />,
  arrival: <Clock className="w-5 h-5" />,
  visits: <Ticket className="w-5 h-5" />,
  itinerary: <MapIcon className="w-5 h-5" />,
  route: <Bus className="w-5 h-5" />,
  entry: <DoorOpen className="w-5 h-5" />,
  luggage: <Luggage className="w-5 h-5" />,
  app: <Smartphone className="w-5 h-5" />,
};

interface Props {
  apartment: Apartment;
  lang: Language;
  t: any;
  onBack: () => void;
  onLanguageChange: (lang: Language) => void;
}

export default function ArrivalPrep({ apartment, lang, t, onBack, onLanguageChange }: Props) {
  const A = ARRIVAL[lang] || ARRIVAL.en;
  const [, setLocation] = useLocation();
  const S = STAY_PLAN_UI[lang] || STAY_PLAN_UI.en;
  const stay = useStayPlan(apartment);
  const [tours] = useState(() => toursAllowed());
  // La llave digital ya está en el móvil: Kross da por hecho el check-in online.
  const [confirmed] = useState(registrationConfirmed);
  // La hora de llegada ya está en la reserva: no hay que volver a pedírsela.
  const [timeOnFile] = useState(arrivalTimeOnFile);
  const [done, setDone] = useState<PrepItemId[]>(() => {
    const d = new Set(readDone());
    if (isStandalone()) d.add('app');
    if (confirmed) d.add('registration');
    if (timeOnFile) d.add('arrival');
    return Array.from(d);
  });
  const [open, setOpen] = useState<PrepItemId | null>(() => ORDER.find((id) => !done.includes(id)) ?? null);
  const [asking, setAsking] = useState(checkinOpened);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  // Al volver del portal de Kross (otra pestaña), preguntar si ha terminado.
  useEffect(() => {
    const onReturn = () => {
      if (document.visibilityState !== 'visible' || !checkinOpened()) return;
      setAsking(true);
      setOpen('registration');
    };
    document.addEventListener('visibilitychange', onReturn);
    return () => document.removeEventListener('visibilitychange', onReturn);
  }, []);

  const answer = (finished: boolean) => {
    clearCheckinOpened();
    setAsking(false);
    if (finished && !done.includes('registration')) toggle('registration');
  };

  const toggle = (id: PrepItemId) => {
    const isDone = done.includes(id);
    const next = isDone ? done.filter((x) => x !== id) : [...done, id];
    setDone(next);
    writeDone(next);
    if (!isDone) setOpen(ORDER.find((x) => !next.includes(x)) ?? null);
  };

  const go = (path: string, scrollId?: string) => {
    if (scrollId) requestScrollTo(scrollId);
    setLocation(path);
  };

  const arrivalTime = knownArrival(apartment)?.time;
  const count = ORDER.filter((id) => done.includes(id)).length;
  const bg = apartment === 'ibarra' ? ibarraImageUrl : quevedoImageUrl;
  const linkBtn = 'w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-semibold text-sm py-2.5 px-3';

  // Enlace personal de Kross (si el enlace de la guía traía ?tag=) o, si no, el genérico.
  const registrationUrl = onlineCheckinUrl(lang) || REGISTRATION_URL;

  const body = (id: PrepItemId) => {
    const I = A.items[id];
    switch (id) {
      case 'registration':
        if (confirmed) return <p className="text-sm font-semibold text-emerald-700" data-testid="registration-confirmed">{A.registrationAuto}</p>;
        if (asking && !done.includes('registration')) {
          return (
            <div className="rounded-xl bg-primary/10 border border-primary/30 p-3 space-y-3" data-testid="registration-ask">
              <p className="font-semibold">{A.registrationAsk}</p>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => answer(true)} className={linkBtn} data-testid="button-registration-yes"><Check className="w-4 h-4" />{A.registrationYes}</button>
                <button type="button" onClick={() => answer(false)} className="rounded-xl border-2 border-border bg-white dark:bg-card text-sm font-semibold py-2 px-3" data-testid="button-registration-no">{A.registrationNo}</button>
              </div>
            </div>
          );
        }
        return (
          <>
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 p-3 flex gap-2.5" data-testid="registration-reminder">
              <Users className="w-5 h-5 shrink-0 text-amber-700 dark:text-amber-300" aria-hidden="true" />
              <div className="space-y-1">
                <p className="text-sm font-semibold">{A.registrationReminder}</p>
                <p className="text-xs text-muted-foreground">{A.registrationReminderText}</p>
              </div>
            </div>
            <p className="text-sm font-semibold">{A.registrationNeed}</p>
            <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-0.5">
              {A.registrationList.map((x) => <li key={x}>{x}</li>)}
            </ul>
            {registrationUrl ? (
              <a href={registrationUrl} target="_blank" rel="noopener noreferrer" onClick={markCheckinOpened} className={linkBtn} data-testid="button-registration">
                {A.registrationCta}<ExternalLink className="w-4 h-4" />
              </a>
            ) : (
              <p className="text-sm rounded-xl bg-primary/10 border border-primary/30 p-3" data-testid="registration-no-link">{A.registrationNoLink}</p>
            )}
            <p className="text-[11px] text-muted-foreground">{A.registrationLegal}</p>
          </>
        );
      case 'arrival':
        return <ArrivalTimeCard apartment={apartment} lang={lang} />;
      case 'visits':
        return (
          <>
            <a href={visitUrl('alcazar')} target="_blank" rel="noopener noreferrer" className={linkBtn} data-testid="link-book-alcazar">{A.visitAlcazar}<ExternalLink className="w-4 h-4" /></a>
            <a href={visitUrl('catedral')} target="_blank" rel="noopener noreferrer" className={linkBtn} data-testid="link-book-catedral">{A.visitCathedral}<ExternalLink className="w-4 h-4" /></a>
            <button type="button" onClick={() => go('/tourism?tab=visits')} className="w-full inline-flex items-center justify-center gap-1 text-sm font-semibold text-primary py-1" data-testid="button-all-visits">{I.cta}<ChevronRight className="w-4 h-4" /></button>
            {tours && (
              <div className="border-t border-border pt-3" data-testid="arrival-tours">
                <p className="text-sm font-semibold">{S.toursTitle}</p>
                <div className="divide-y divide-border">
                  {(['tour', 'flamenco', 'boat'] as const).map((k) => (
                    <a key={k} href={tourUrl(k, lang)} target="_blank" rel="noopener noreferrer sponsored" className="flex items-center justify-between gap-2 min-h-12 py-2 text-sm font-semibold text-primary" data-testid={`link-tour-${k}`}>
                      {S[k]}<ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground">{S.toursNote}</p>
              </div>
            )}
          </>
        );
      case 'itinerary':
        if (stay.length) {
          return (
            <>
              <StayPreview stay={stay} apartment={apartment} lang={lang} onDay={(d) => go(`/tourism?tab=itinerary&dia=${d}`)} />
              <button type="button" onClick={() => go(`/tourism?tab=itinerary&dia=${stay[0].date}`)} className={linkBtn} data-testid="button-itineraries">{S.stepCta}<ChevronRight className="w-4 h-4" /></button>
            </>
          );
        }
        return <button type="button" onClick={() => go('/tourism?tab=itinerary')} className={linkBtn} data-testid="button-itineraries">{I.cta}<ChevronRight className="w-4 h-4" /></button>;
      case 'route':
        return <button type="button" onClick={() => go('/transport')} className={linkBtn}>{I.cta}<ChevronRight className="w-4 h-4" /></button>;
      case 'entry':
        return <button type="button" onClick={() => go('/checkin', 'checkin-steps')} className={linkBtn}>{I.cta}<ChevronRight className="w-4 h-4" /></button>;
      case 'luggage':
        return <button type="button" onClick={() => go('/checkin', 'luggage')} className={linkBtn}>{I.cta}<ChevronRight className="w-4 h-4" /></button>;
      case 'app':
        return (
          <>
            <p className="text-sm text-muted-foreground">{A.installIos}<br />{A.installAndroid}</p>
            <button type="button" onClick={() => go('/audioguias')} className={linkBtn}>{I.cta}<ChevronRight className="w-4 h-4" /></button>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background relative">
      <div className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-[0.12] pointer-events-none" style={{ backgroundImage: `url(${bg})` }} />
      <PageHeader
        onBack={onBack}
        onHome={onBack}
        title={A.title}
        currentLanguage={lang}
        onLanguageChange={onLanguageChange}
        changeLanguageLabel={t.common.changeLanguage}
        apartment={apartment}
        apartmentLabel={apartment === 'ibarra' ? t.apartment.ibarra : t.apartment.quevedo}
      />

      <div className="relative z-10 max-w-3xl mx-auto p-4 md:p-6 space-y-4 pb-28">
        <section className="rounded-2xl bg-white dark:bg-card border border-border shadow-sm p-4 space-y-3" data-testid="arrival-progress">
          <p className="text-sm text-muted-foreground">{A.intro}</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(count / ORDER.length) * 100}%` }} />
            </div>
            <span className="text-xs font-semibold text-primary shrink-0">{A.progress(count, ORDER.length)}</span>
          </div>
          {count === ORDER.length && (
            <p className="flex items-center gap-2 text-sm font-semibold text-emerald-700"><PartyPopper className="w-4 h-4" />{A.allDone}</p>
          )}
        </section>

        <ol className="space-y-3" data-testid="arrival-steps">
          {ORDER.map((id, i) => {
            const I = id === 'itinerary' && stay.length ? { title: S.stepTitle, text: S.stepText } : A.items[id];
            const isDone = done.includes(id);
            const isOpen = open === id;
            return (
              <li key={id} className={`rounded-2xl border shadow-sm bg-white dark:bg-card ${isDone ? 'border-emerald-300' : 'border-border'} ${id === 'registration' && !isDone ? 'ring-2 ring-primary/40' : ''}`} data-testid={`arrival-step-${id}`}>
                <button type="button" onClick={() => setOpen(isOpen ? null : id)} className="w-full flex items-center gap-3 p-4 text-left" aria-expanded={isOpen}>
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isDone ? 'bg-emerald-100 text-emerald-700' : 'bg-primary/10 text-primary'}`}>
                    {isDone ? <Check className="w-5 h-5" /> : ICONS[id]}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[11px] text-muted-foreground">{i + 1} / {ORDER.length}</span>
                    <span className={`block font-semibold leading-snug ${isDone ? 'text-muted-foreground line-through' : ''}`}>{I.title}</span>
                    {id === 'arrival' && arrivalTime && <span className="block text-sm font-semibold text-primary" data-testid="arrival-time-known">{arrivalTime}</span>}
                  </span>
                  <ChevronRight className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 space-y-3">
                    {id !== 'arrival' && !(id === 'registration' && confirmed) && <p className="text-sm text-muted-foreground">{I.text}</p>}
                    {body(id)}
                    {!(id === 'registration' && (confirmed || (asking && !isDone))) && !(id === 'arrival' && timeOnFile) && <button
                      type="button"
                      onClick={() => toggle(id)}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl border-2 text-sm font-semibold py-2 ${isDone ? 'border-emerald-300 text-emerald-700' : 'border-border text-foreground'}`}
                      aria-pressed={isDone}
                      data-testid={`button-done-${id}`}
                    >
                      <Check className="w-4 h-4" />{isDone ? A.done : A.markDone}
                    </button>}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
