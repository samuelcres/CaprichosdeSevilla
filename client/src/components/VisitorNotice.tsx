// Quien abre la guía sin una reserva en curso: se le dice que no está personalizada y se le lleva a la web oficial para reservar.
import { CalendarHeart } from 'lucide-react';
import { isGuest, reserveUrl } from '@/lib/guestAccess';
import { GUEST_ONLY } from '@/components/GuestOnly';
import type { Language } from '@/lib/i18n';

interface Texts { title: string; text: string; locked: string; events: string }

export const VISITOR: Record<Language, Texts> = {
  es: { title: 'Guía sin personalizar', text: 'No hay ninguna reserva activa. Al reservar, tendrás la guía hecha a tu medida.', locked: 'Solo para huéspedes', events: 'Agenda de Sevilla' },
  en: { title: 'Guide not personalised', text: 'There’s no active booking. Book with us and the guide will be tailored to you.', locked: 'Guests only', events: 'What’s on in Seville' },
  fr: { title: 'Guide non personnalisé', text: 'Aucune réservation active. En réservant, vous aurez un guide adapté à votre séjour.', locked: 'Réservé aux voyageurs', events: 'L’agenda de Séville' },
  de: { title: 'Guide nicht personalisiert', text: 'Keine aktive Buchung. Nach der Buchung ist der Guide auf Sie zugeschnitten.', locked: 'Nur für Gäste', events: 'Veranstaltungen in Sevilla' },
  it: { title: 'Guida non personalizzata', text: 'Nessuna prenotazione attiva. Prenotando avrai la guida su misura per te.', locked: 'Solo per gli ospiti', events: 'Eventi a Siviglia' },
  zh: { title: '未个性化的指南', text: '目前没有有效预订。预订后，您将获得专属定制的指南。', locked: '仅限住客', events: '塞维利亚活动' },
  pl: { title: 'Przewodnik ogólny', text: 'Nie jest spersonalizowany, bo nie ma aktywnej rezerwacji. Po rezerwacji dopasujemy go do Ciebie.', locked: 'Tylko dla gości', events: 'Wydarzenia w Sewilli' },
  pt: { title: 'Guia não personalizado', text: 'Não há nenhuma reserva ativa. Ao reservar, terá o guia feito à sua medida.', locked: 'Só para hóspedes', events: 'Agenda de Sevilha' },
};

/** `bar`: versión de una línea, bajo la cabecera de cada sección. */
export default function VisitorNotice({ lang, bar = false }: { lang: Language; bar?: boolean }) {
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
    <section className="rounded-2xl bg-white dark:bg-card border-2 border-primary/40 shadow-sm px-3 py-2 flex items-center gap-3" data-testid="visitor-notice">
      <div className="flex-1 min-w-0">
        <p className="font-bold text-sm sm:text-base text-foreground leading-tight">{V.title}</p>
        <p className="text-xs sm:text-sm text-muted-foreground leading-snug">{V.text}</p>
      </div>
      {button}
    </section>
  );
}
