// Ayudas de la estancia: hora de llegada, salida, extras, «¿Algún problema?» y la tarjeta «Hoy» de la portada.
import { useState } from 'react';
import { useLocation } from 'wouter';
import { Clock, LogOut, Sparkles, LifeBuoy, ChevronDown, ChevronRight, Check, MapPin, Router as RouterIcon, RotateCcw } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import type { Apartment, Language } from '@/lib/i18n';
import { STAY_HELP } from '@/lib/stayHelpContent';
import { isGuest } from '@/lib/guestAccess';
import { knownArrival, saveToldArrival } from '@/lib/arrivalTime';
import { HOST_WHATSAPP } from '@/lib/whatsapp';
import PlansButton from '@/components/TodayPlans';
import { stayPhase, stayRangeLabel } from '@/components/Extras';
import wasteIbarra from '@assets/basura-ibarra.webp';
import lockPhoto from '@assets/cerradura-apartamento.webp';
import wasteQuevedo1 from '@assets/basura-quevedo-1.webp';
import wasteQuevedo2 from '@assets/basura-quevedo-2.webp';
import routerIbarra from '@assets/router-ibarra.webp';

// Contenedores de basura más cercanos a cada apartamento.
const WASTE: Record<Apartment, { photo: string; map: string }[]> = {
  ibarra: [{ photo: wasteIbarra, map: 'https://maps.app.goo.gl/77wLxu2YX8mJqU4Y7' }],
  quevedo: [
    { photo: wasteQuevedo1, map: 'https://maps.google.com/?q=37.396019,-5.991125' },
    { photo: wasteQuevedo2, map: 'https://maps.google.com/?q=37.394508,-5.992567' },
  ],
};

const APT_NAME: Record<Apartment, string> = { ibarra: 'Capricho de Ibarra', quevedo: 'Capricho de Quevedo' };
const GREET: Record<Language, (a: string) => string> = {
  es: (a) => `Hola, soy huésped de ${a}. `,
  en: (a) => `Hello, I'm a guest at ${a}. `,
  fr: (a) => `Bonjour, je suis client à ${a}. `,
  de: (a) => `Hallo, ich bin Gast im ${a}. `,
  it: (a) => `Ciao, sono ospite al ${a}. `,
  zh: (a) => `您好，我是 ${a} 的住客。`,
  pl: (a) => `Dzień dobry, jestem gościem w ${a}. `,
  pt: (a) => `Olá, sou hóspede do ${a}. `,
};

export function waMessage(apartment: Apartment, lang: Language, msg: string) {
  const text = (GREET[lang] || GREET.en)(APT_NAME[apartment]) + msg;
  return `https://wa.me/${HOST_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

// Nombre del huésped en el enlace (?nombre=Anna o ?name=Anna), guardado en el móvil.
const NAME_KEY = 'cs_guest_name';
(function captureName() {
  if (typeof window === 'undefined') return;
  const p = new URLSearchParams(window.location.search);
  const n = (p.get('nombre') || p.get('name') || '').trim().slice(0, 40);
  if (n) { try { localStorage.setItem(NAME_KEY, n); } catch { /* */ } }
})();
export function guestName(): string {
  try { return localStorage.getItem(NAME_KEY) || ''; } catch { return ''; }
}

const card = 'rounded-2xl bg-white dark:bg-card border border-border shadow-sm p-4 space-y-3';
const waBtn = 'w-full inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm py-2.5';

export function ArrivalTimeCard({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const S = STAY_HELP[lang] || STAY_HELP.en;
  const phase = stayPhase();
  // Lo que ya sabemos por Kross, por lo que envió desde aquí o por su vuelo.
  const [known, setKnown] = useState(() => knownArrival(apartment));
  const [time, setTime] = useState(known?.time ?? '16:00');
  if (!(phase === 'unknown' || phase === 'before' || phase === 'arrival')) return null;
  const hours = Array.from({ length: 19 }, (_, i) => `${String(15 + Math.floor(i / 2)).padStart(2, '0')}:${i % 2 ? '30' : '00'}`);
  if (known && !hours.includes(known.time)) {
    // De madrugada va al final de la lista, no antes de las 15:00.
    const rank = (h: string) => (h < '06:00' ? '3' : '1') + h;
    hours.push(known.time);
    hours.sort((a, b) => rank(a).localeCompare(rank(b)));
  }
  // «Ha cambiado» solo si el anfitrión ya tenía otra hora.
  const msg = known?.source === 'flight' ? S.arrivalFirstMsg(time) : S.arrivalMsg(time);
  // La tarjeta se actualiza después de abrir WhatsApp, para no cambiar el mensaje del enlace a mitad del clic.
  const onSend = () => { saveToldArrival(time); setTimeout(() => setKnown({ time, source: 'told' }), 0); };
  return (
    <section className={card} data-testid="card-arrival-time">
      <h3 className="font-semibold flex items-center gap-2"><Clock className="w-5 h-5 text-primary" />{known ? S.arrivalKnown : S.arrivalTitle}</h3>
      {known ? (
        <>
          <div className="rounded-xl bg-primary/10 border border-primary/30 p-3 flex items-center gap-3" data-testid="arrival-known">
            <span className="text-2xl font-bold text-primary tabular-nums">{known.time}</span>
            <span className="text-sm">{S.arrivalFrom[known.source]}</span>
          </div>
          {known.source !== 'flight' && <p className="text-sm text-muted-foreground">{S.arrivalChange}</p>}
        </>
      ) : (
        <p className="text-sm text-muted-foreground">{S.arrivalText}</p>
      )}
      <div className="flex gap-2">
        <label className="sr-only" htmlFor="arrival-time">{S.arrivalPick}</label>
        <select id="arrival-time" value={time} onChange={(e) => setTime(e.target.value)} className="h-11 rounded-xl border border-border bg-white dark:bg-card px-3 font-semibold">
          {hours.map((h) => <option key={h} value={h}>{h}</option>)}
        </select>
        <a href={waMessage(apartment, lang, msg)} target="_blank" rel="noopener noreferrer" onClick={onSend} className={waBtn + ' flex-1'} data-testid="button-send-arrival">
          <SiWhatsapp className="w-4 h-4" />{S.arrivalSend}
        </a>
      </div>
    </section>
  );
}

// Dónde está el router (de momento, solo Ibarra).
function RouterWhere({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  if (apartment !== 'ibarra') return null;
  const S = STAY_HELP[lang] || STAY_HELP.en;
  return (
    <div className="space-y-2" data-testid="router-where">
      <p className="text-sm font-medium">{S.routerWhereIbarra}</p>
      <img src={routerIbarra} alt={S.routerWhereIbarra} loading="lazy" className="w-full rounded-lg" />
    </div>
  );
}

// Pestaña «Router» de Wi-Fi y Apartamento.
export const ROUTER_TAB_KEY = 'cs_wifi_tab';
export function RouterPanel({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const S = STAY_HELP[lang] || STAY_HELP.en;
  return (
    <section className={card} data-testid="panel-router">
      <h3 className="font-semibold flex items-center gap-2"><RouterIcon className="w-5 h-5 text-primary" />{S.routerTab}</h3>
      <p className="text-sm">{S.routerWhen}</p>
      <ol className="list-decimal pl-5 space-y-1 text-sm">{S.routerHow.map((h, i) => <li key={i}>{h}</li>)}</ol>
      <RouterWhere apartment={apartment} lang={lang} />
    </section>
  );
}

// Enlace que lleva a la pestaña Router.
function RouterLink({ lang }: { lang: Language }) {
  const S = STAY_HELP[lang] || STAY_HELP.en;
  const [, setLocation] = useLocation();
  return (
    <button
      type="button"
      onClick={() => { try { sessionStorage.setItem(ROUTER_TAB_KEY, 'router'); } catch { /* */ } setLocation('/wifi'); }}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
      data-testid="link-router"
    >
      <RotateCcw className="w-4 h-4" />{S.routerLink}
    </button>
  );
}

// Cerradura interior (igual en los dos apartamentos).
export function LockCard({ lang, apartment }: { lang: Language; apartment: Apartment }) {
  const S = STAY_HELP[lang] || STAY_HELP.en;
  const n = 'shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center';
  return (
    <section className={card} data-testid="card-lock">
      <h3 className="font-semibold">{S.lockTitle}</h3>
      <div className="flex gap-3 items-center">
        <img src={lockPhoto} alt={S.lockTitle} loading="lazy" className="w-32 shrink-0 rounded-xl" />
        <ol className="space-y-3 text-sm">
          <li className="flex gap-2"><span className={n}>1</span><span>{S.lockButton}</span></li>
          <li className="flex gap-2"><span className={n}>2</span><span>{S.lockWheel}</span></li>
        </ol>
      </div>
      <div className="text-sm rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3 space-y-1.5" data-testid="lock-router-tip">
        <p>{S.lockRouter}</p>
        <RouterLink lang={lang} />
      </div>
    </section>
  );
}

export function CheckoutCard({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const S = STAY_HELP[lang] || STAY_HELP.en;
  const [done, setDone] = useState<boolean[]>(() => S.checkoutList.map(() => false));
  return (
    <section id="checkout" className={card + ' scroll-mt-24'} data-testid="card-checkout">
      <h3 className="font-semibold flex items-center gap-2"><LogOut className="w-5 h-5 text-primary" />{S.checkoutTitle}</h3>
      <p className="text-sm text-muted-foreground">{S.checkoutIntro}</p>
      <ul className="space-y-1.5">
        {S.checkoutList.map((item, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => setDone((d) => d.map((v, k) => (k === i ? !v : v)))}
              className="w-full flex items-start gap-2.5 text-left text-sm py-1"
              aria-pressed={done[i]}
            >
              <span className={`mt-0.5 w-5 h-5 shrink-0 rounded-md border-2 flex items-center justify-center ${done[i] ? 'bg-primary border-primary text-white' : 'border-border'}`}>
                {done[i] && <Check className="w-3.5 h-3.5" />}
              </span>
              <span className={done[i] ? 'line-through text-muted-foreground' : ''}>{item}</span>
            </button>
          </li>
        ))}
      </ul>
      {WASTE[apartment]?.length > 0 && (
        <div className="rounded-xl bg-muted/60 p-3 space-y-2" data-testid="waste-info">
          <p className="text-sm font-semibold">{S.wasteTitle}</p>
          <p className="text-sm text-muted-foreground">{apartment === 'quevedo' ? S.wasteTextQuevedo : S.wasteText}</p>
          <div className={WASTE[apartment].length > 1 ? 'grid grid-cols-2 gap-2' : ''}>
            {WASTE[apartment].map((w, i) => (
              <div key={i} className="space-y-1">
                <img src={w.photo} alt={S.wasteTitle} loading="lazy" className="w-full rounded-lg aspect-[3/2] object-cover" />
                <a href={w.map} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-primary" data-testid={`link-waste-map-${i}`}>
                  <MapPin className="w-4 h-4" />{S.wasteMap}{WASTE[apartment].length > 1 ? ` ${i + 1}` : ''}
                </a>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export function ExtrasCard({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const S = STAY_HELP[lang] || STAY_HELP.en;
  return (
    <section className={card} data-testid="card-extras">
      <h3 className="font-semibold flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" />{S.extrasTitle}</h3>
      <p className="text-sm text-muted-foreground">{S.extrasText}</p>
      <div className="grid gap-2">
        {S.extras.map((x) => (
          <a key={x.id} href={waMessage(apartment, lang, x.msg)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-2 rounded-xl border border-border px-3 py-2.5 text-sm font-medium hover:border-primary" data-testid={`button-extra-${x.id}`}>
            <span>{x.label}</span><SiWhatsapp className="w-4 h-4 text-green-600 shrink-0" />
          </a>
        ))}
      </div>
    </section>
  );
}

export function IssuesCard({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const S = STAY_HELP[lang] || STAY_HELP.en;
  const [open, setOpen] = useState<string | null>(null);
  const current = S.issues.find((it) => it.id === open);
  return (
    <section className="rounded-2xl bg-white dark:bg-card border border-border shadow-sm p-3 space-y-2" data-testid="card-issues">
      <div>
        <h3 className="font-semibold flex items-center gap-2"><LifeBuoy className="w-5 h-5 text-primary" />{S.issuesTitle}</h3>
        <p className="text-xs text-muted-foreground leading-snug">{S.issuesIntro}</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {S.issues.map((it) => {
          const isOpen = open === it.id;
          return (
            <button key={it.id} type="button" onClick={() => setOpen(isOpen ? null : it.id)} className={`flex items-center justify-between gap-1 min-h-11 rounded-xl border-2 px-3 py-1.5 text-left text-sm font-medium leading-tight ${isOpen ? 'border-primary bg-primary/10' : 'border-transparent bg-muted'}`} aria-expanded={isOpen} data-testid={`issue-${it.id}`}>
              {it.title}<ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
          );
        })}
      </div>
      {current && (
        <div className="pt-1 space-y-3">
          <ol className="list-decimal pl-5 space-y-1 text-sm">{current.steps.map((s, k) => <li key={k}>{s}</li>)}</ol>
          {(current.id === 'wifi' || current.id === 'door') && <RouterLink lang={lang} />}
          <a href={waMessage(apartment, lang, current.msg)} target="_blank" rel="noopener noreferrer" className={waBtn}>
            <SiWhatsapp className="w-4 h-4" />{S.stillWrong}
          </a>
        </div>
      )}
    </section>
  );
}

/** Saludo de la portada con el nombre y, antes de la llegada, las fechas: «¡Hola, Laura! · 30 ene – 2 feb». */
export function stayGreeting(lang: Language): string | null {
  if (!isGuest()) return null;
  const phase = stayPhase();
  if (phase === 'unknown') return null;
  const name = guestName();
  return [name && (STAY_HELP[lang] || STAY_HELP.en).hello(name), phase === 'before' && stayRangeLabel(lang)].filter(Boolean).join(' · ') || null;
}

export type TodayTarget = 'checkin' | 'checkout' | 'review';

/** Botón «Hoy» de la portada, desde el día de llegada: check-in, planes del día, salida u opinión. */
export function TodayButton({ apartment, lang, onGo, className }: { apartment: Apartment; lang: Language; onGo: (target: TodayTarget) => void; className: string }) {
  const phase = stayPhase();
  if (phase === 'unknown' || phase === 'before') return null;
  if (phase === 'during') return <PlansButton lang={lang} apartment={apartment} className={className} />;
  const T = (STAY_HELP[lang] || STAY_HELP.en).today[phase];
  const target = phase === 'arrival' ? 'checkin' : phase === 'lastDay' ? 'checkout' : 'review';
  return (
    <button type="button" onClick={() => onGo(target)} className={className} data-testid="button-today">
      <span className="flex-1 min-w-0">
        <span className="block">{T.title}</span>
        <span className="block text-xs sm:text-sm font-medium leading-tight">{T.cta}</span>
      </span>
      <ChevronRight className="w-5 h-5" />
    </button>
  );
}

// Desplazamiento a una tarjeta concreta al llegar desde la portada.
const SCROLL_KEY = 'cs_scroll_to';
export function requestScrollTo(id: string) { try { sessionStorage.setItem(SCROLL_KEY, id); } catch { /* */ } }
export function consumeScrollTarget() {
  let id: string | null = null;
  try { id = sessionStorage.getItem(SCROLL_KEY); sessionStorage.removeItem(SCROLL_KEY); } catch { /* */ }
  if (!id) return;
  window.setTimeout(() => document.getElementById(id!)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
}
