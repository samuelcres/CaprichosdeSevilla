// Quien abre la guía sin una reserva en curso: se le dice que no está personalizada y se le lleva a la web oficial para reservar.
import { useEffect, useState } from 'react';
import { CalendarHeart, ChevronRight } from 'lucide-react';
import HostCharacter from '@/components/HostCharacter';
import VisitorPitch, { PITCH, markPitchSeen, pitchSeen } from '@/components/VisitorPitch';
import { isGuest, reserveUrl } from '@/lib/guestAccess';
import { GUEST_ONLY } from '@/components/GuestOnly';
import type { Language } from '@/lib/i18n';

interface Texts { title: string; text: string; locked: string; events: string }

export const VISITOR: Record<Language, Texts> = {
  es: { title: 'Guía sin personalizar', text: 'Guía personalizada tras reservar.', locked: 'Solo para huéspedes', events: 'Agenda de Sevilla' },
  en: { title: 'Guide not personalised', text: 'Personalised guide once you book.', locked: 'Guests only', events: 'What’s on in Seville' },
  fr: { title: 'Guide non personnalisé', text: 'Guide personnalisé après réservation.', locked: 'Réservé aux voyageurs', events: 'L’agenda de Séville' },
  de: { title: 'Guide nicht personalisiert', text: 'Personalisierter Guide nach der Buchung.', locked: 'Nur für Gäste', events: 'Veranstaltungen in Sevilla' },
  it: { title: 'Guida non personalizzata', text: 'Guida personalizzata dopo la prenotazione.', locked: 'Solo per gli ospiti', events: 'Eventi a Siviglia' },
  zh: { title: '未个性化的指南', text: '预订后即可获得个性化指南。', locked: '仅限住客', events: '塞维利亚活动' },
  pl: { title: 'Przewodnik ogólny', text: 'Spersonalizowany przewodnik po rezerwacji.', locked: 'Tylko dla gości', events: 'Wydarzenia w Sewilli' },
  pt: { title: 'Guia não personalizado', text: 'Guia personalizado após a reserva.', locked: 'Só para hóspedes', events: 'Agenda de Sevilha' },
};

/** Vuelve a abrir la presentación de Rocío (botón de la ayuda). */
const OPEN_PITCH = 'cs:visitor-pitch';
export const openPitch = () => window.dispatchEvent(new Event(OPEN_PITCH));

/** `bar`: versión de una línea, bajo la cabecera de cada sección. */
export default function VisitorNotice({ lang, bar = false }: { lang: Language; bar?: boolean }) {
  const [pitch, setPitch] = useState(false);
  useEffect(() => {
    if (bar || isGuest()) return;
    const show = () => setPitch(true);
    window.addEventListener(OPEN_PITCH, show);
    // La primera vez, Rocío lo cuenta sin que haya que pulsar nada.
    const id = pitchSeen() ? 0 : window.setTimeout(() => { markPitchSeen(); show(); }, 700);
    return () => { window.removeEventListener(OPEN_PITCH, show); window.clearTimeout(id); };
  }, [bar]);
  if (isGuest()) return null;
  const V = VISITOR[lang] || VISITOR.en;
  const button = (
    <a href={reserveUrl(lang)} target="_blank" rel="noopener noreferrer" data-testid="button-reserve"
      className={`shrink-0 max-w-[45%] inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm leading-tight text-center ${bar ? 'min-h-10 px-3 py-1' : 'min-h-11 px-3 py-1.5 shadow-sm'}`}>
      <CalendarHeart className="w-5 h-5 shrink-0" aria-hidden="true" />{(GUEST_ONLY[lang] || GUEST_ONLY.en).reserve}
    </a>
  );
  if (bar) {
    return (
      <div className="relative z-10 bg-white dark:bg-card border-b border-border px-4 py-1.5" data-testid="visitor-bar">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-3"><span className="text-sm font-semibold text-foreground">{V.title}</span>{button}</div>
      </div>
    );
  }
  return (
    <section className="rounded-2xl bg-white dark:bg-card border-2 border-primary/40 shadow-sm pl-1.5 pr-3 py-1.5 flex items-center gap-2" data-testid="visitor-notice">
      <button type="button" onClick={() => setPitch(true)} className="flex-1 min-w-0 flex items-center gap-1.5 text-left" data-testid="button-pitch">
        <HostCharacter className="w-11 h-14 shrink-0" />
        <span className="min-w-0">
          <span className="block font-bold text-sm sm:text-base text-foreground leading-tight">{V.title}</span>
          <span className="block text-xs sm:text-sm text-muted-foreground leading-snug">{V.text}</span>
          <span className="flex items-center text-sm font-semibold text-primary leading-tight">{(PITCH[lang] || PITCH.en).more}<ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" /></span>
        </span>
      </button>
      {button}
      <VisitorPitch open={pitch} onOpenChange={setPitch} lang={lang} />
    </section>
  );
}
