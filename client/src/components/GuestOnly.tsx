// Sin el enlace personal de la reserva: explica dónde está y, a quien no se aloja, cómo reservar.
import { CalendarHeart, KeyRound } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { waMessage } from '@/components/StayHelp';
import { reserveUrl } from '@/lib/guestAccess';
import type { Apartment, Language } from '@/lib/i18n';

interface Texts { title: string; wifi: string; access: string; ask: string; askMsg: string; noStay: string; reserve: string }

export const GUEST_ONLY: Record<Language, Texts> = {
  es: { title: 'Solo para huéspedes', wifi: 'Para ver la clave del wifi, abre la guía desde el enlace que te enviamos con tu reserva.', access: 'Para ver cómo entrar paso a paso, abre la guía desde el enlace que te enviamos con tu reserva.', ask: 'No encuentro mi enlace', askMsg: 'No encuentro el enlace de la guía de mi reserva. ¿Me lo podéis enviar?', noStay: '¿Todavía no tienes reserva?', reserve: 'Reserva tu estancia' },
  en: { title: 'Guests only', wifi: 'To see the Wi-Fi password, open the guide from the link we sent you with your booking.', access: 'To see how to get in step by step, open the guide from the link we sent you with your booking.', ask: 'I can’t find my link', askMsg: 'I can’t find the guide link for my booking. Could you send it to me?', noStay: 'Haven’t booked yet?', reserve: 'Book your stay' },
  fr: { title: 'Réservé aux voyageurs', wifi: 'Pour voir le code wifi, ouvrez le guide depuis le lien envoyé avec votre réservation.', access: 'Pour voir comment entrer pas à pas, ouvrez le guide depuis le lien envoyé avec votre réservation.', ask: 'Je ne trouve pas mon lien', askMsg: 'Je ne trouve pas le lien du guide de ma réservation. Pouvez-vous me l’envoyer ?', noStay: 'Pas encore de réservation ?', reserve: 'Réservez votre séjour' },
  de: { title: 'Nur für Gäste', wifi: 'Um das WLAN-Passwort zu sehen, öffnen Sie den Guide über den Link, den wir Ihnen zur Buchung geschickt haben.', access: 'Um den Zugang Schritt für Schritt zu sehen, öffnen Sie den Guide über den Link, den wir Ihnen zur Buchung geschickt haben.', ask: 'Ich finde meinen Link nicht', askMsg: 'Ich finde den Link zum Guide meiner Buchung nicht. Können Sie ihn mir schicken?', noStay: 'Noch nicht gebucht?', reserve: 'Aufenthalt buchen' },
  it: { title: 'Solo per gli ospiti', wifi: 'Per vedere la password del wifi, apri la guida dal link che ti abbiamo inviato con la prenotazione.', access: 'Per vedere come entrare passo dopo passo, apri la guida dal link che ti abbiamo inviato con la prenotazione.', ask: 'Non trovo il mio link', askMsg: 'Non trovo il link della guida della mia prenotazione. Potete inviarmelo?', noStay: 'Non hai ancora prenotato?', reserve: 'Prenota il soggiorno' },
  zh: { title: '仅限住客', wifi: '如需查看 Wi-Fi 密码，请通过我们随预订发送的链接打开本指南。', access: '如需查看入住步骤，请通过我们随预订发送的链接打开本指南。', ask: '找不到我的链接', askMsg: '我找不到预订的指南链接，可以再发给我吗？', noStay: '还没有预订？', reserve: '预订住宿' },
  pl: { title: 'Tylko dla gości', wifi: 'Aby zobaczyć hasło Wi-Fi, otwórz przewodnik z linku wysłanego razem z rezerwacją.', access: 'Aby zobaczyć, jak wejść krok po kroku, otwórz przewodnik z linku wysłanego razem z rezerwacją.', ask: 'Nie mogę znaleźć linku', askMsg: 'Nie mogę znaleźć linku do przewodnika mojej rezerwacji. Czy możecie go przesłać?', noStay: 'Nie masz jeszcze rezerwacji?', reserve: 'Zarezerwuj pobyt' },
  pt: { title: 'Só para hóspedes', wifi: 'Para ver a senha do wifi, abra o guia pelo link que enviamos com a sua reserva.', access: 'Para ver como entrar passo a passo, abra o guia pelo link que enviamos com a sua reserva.', ask: 'Não encontro o meu link', askMsg: 'Não encontro o link do guia da minha reserva. Podem enviá-lo?', noStay: 'Ainda não tem reserva?', reserve: 'Reserve a sua estadia' },
};

export default function GuestOnly({ what, apartment, lang }: { what: 'wifi' | 'access'; apartment: Apartment; lang: Language }) {
  const T = GUEST_ONLY[lang] || GUEST_ONLY.en;
  return (
    <section className="rounded-2xl bg-white dark:bg-card border border-border shadow-sm p-4 space-y-3" data-testid={`guest-only-${what}`}>
      <div className="flex gap-3">
        <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><KeyRound className="w-5 h-5" /></span>
        <div>
          <h2 className="font-bold text-foreground">{T.title}</h2>
          <p className="text-sm text-muted-foreground leading-snug">{T[what]}</p>
        </div>
      </div>
      <a href={waMessage(apartment, lang, T.askMsg)} target="_blank" rel="noopener noreferrer" className="w-full min-h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm py-2.5" data-testid="button-ask-link">
        <SiWhatsapp className="w-4 h-4" />{T.ask}
      </a>
      <div className="border-t border-border pt-3 text-center space-y-2">
        <p className="text-sm text-muted-foreground">{T.noStay}</p>
        <a href={reserveUrl(lang)} target="_blank" rel="noopener noreferrer" className="w-full min-h-11 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-semibold text-sm py-2.5" data-testid="button-reserve">
          <CalendarHeart className="w-4 h-4" />{T.reserve}
        </a>
      </div>
    </section>
  );
}
