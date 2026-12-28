// «Tu llave digital»: botón para abrir la puerta con la llave de Baintex de esta reserva.
// El botón «Abrir la puerta» está siempre a mano durante la reserva; al pulsarlo:
// 1) sin llave (no ha hecho el check-in online): pide hacerlo, con su enlace;
// 2) antes de las 15:00 del día de entrada: avisa de que aún no funciona;
// 3) dentro del horario: recuerda estar delante de la puerta y pide confirmarlo antes de abrir.
// La llave caduca a las 11:00 del día de salida (ver lib/digitalKey).
import { useEffect, useState } from 'react';
import { KeyRound, ExternalLink, Clock, ShieldCheck, ClipboardCheck, DoorOpen } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { markCheckinOpened, onlineCheckinUrl } from '@/lib/reservation';
import { APT_NAME, DOOR_STEP, baintexScreen } from '@/lib/doorStep';
import { SiWhatsapp } from 'react-icons/si';
import { digitalKey, KEY_FROM, KEY_UNTIL, type KeyState } from '@/lib/digitalKey';
import { stayPhase } from '@/components/Extras';
import { hostWhatsAppLink } from '@/lib/whatsapp';
import type { Apartment, Language } from '@/lib/i18n';

interface KeyTexts {
  title: string;
  open: string;
  atDoor: string;
  validUntil: (date: string, time: string) => string;
  early: (time: string) => string;
  soon: (date: string, time: string) => string;
  pending: string;
  personal: string;
  backup: string;
  noCheckinTitle: string;
  noCheckinText: string;
  noCheckinCta: string;
  noCheckinNoLink: string;
  notYetTitle: string;
  notYet: (date: string, time: string) => string;
  atDoorTitle: string;
  atDoorConfirm: string;
  close: string;
}

const KEY_I18N: Record<Language, KeyTexts> = {
  es: {
    title: 'Tu llave digital',
    open: 'Abrir la puerta',
    atDoor: "Abre solo cuando estés delante de la puerta, para que nunca se abra a distancia con la casa sola. No hace falta instalar ninguna app.",
    validUntil: (d, t) => `Válida hasta las ${t} del ${d}.`,
    early: (t) => `Tu llave funcionará hoy a partir de las ${t}.`,
    soon: (d, t) => `Tu llave ya está guardada en este móvil. Aparecerá aquí el ${d} a partir de las ${t}.`,
    pending: 'Tu llave digital llegará cuando completes el check-in online. Abre la guía desde ese mensaje y aparecerá aquí.',
    personal: 'Es personal y solo funciona durante tu estancia: no la compartas.',
    backup: 'Si no abre, hay llaves físicas de respaldo. Escríbenos por WhatsApp.',
    noCheckinTitle: "Primero, el check-in online",
    noCheckinText: "Tu llave digital se envía cuando completas el check-in online (registro de viajeros). Si ya lo hiciste, abre la guía desde el mensaje con tu llave.",
    noCheckinCta: "Hacer el check-in online",
    noCheckinNoLink: "Encontrarás el enlace del check-in online en el mensaje de confirmación de tu reserva.",
    notYetTitle: "Todavía no funciona",
    notYet: (d, t) => `Tu llave funciona a partir del ${d} a las ${t} (hora de entrada). Antes de esa hora la puerta no se abrirá.`,
    atDoorTitle: "¿Estás delante de la puerta?",
    atDoorConfirm: "Sí, estoy en la puerta: abrir",
    close: "Cerrar",
  },
  en: {
    title: 'Your digital key',
    open: 'Open the door',
    atDoor: "Only open it when you are standing in front of the door, so it never opens remotely with nobody there. No app needed.",
    validUntil: (d, t) => `Valid until ${t} on ${d}.`,
    early: (t) => `Your key will work today from ${t}.`,
    soon: (d, t) => `Your key is saved on this phone. It will appear here on ${d} from ${t}.`,
    pending: 'Your digital key will arrive once you complete the online check-in. Open the guide from that message and it will appear here.',
    personal: 'It is personal and only works during your stay: please do not share it.',
    backup: 'If it does not open, physical keys are available. Message us on WhatsApp.',
    noCheckinTitle: "First, the online check-in",
    noCheckinText: "Your digital key is sent once you complete the online check-in (guest registration). If you already did it, open the guide from the message with your key.",
    noCheckinCta: "Do the online check-in",
    noCheckinNoLink: "You will find the online check-in link in your booking confirmation message.",
    notYetTitle: "Not active yet",
    notYet: (d, t) => `Your key works from ${t} on ${d} (check-in time). The door will not open before then.`,
    atDoorTitle: "Are you in front of the door?",
    atDoorConfirm: "Yes, I'm at the door: open",
    close: "Close",
  },
  fr: {
    title: 'Votre clé numérique',
    open: 'Ouvrir la porte',
    atDoor: "N’ouvrez que lorsque vous êtes devant la porte, pour qu’elle ne s’ouvre jamais à distance. Aucune application à installer.",
    validUntil: (d, t) => `Valable jusqu’à ${t} le ${d}.`,
    early: (t) => `Votre clé fonctionnera aujourd’hui à partir de ${t}.`,
    soon: (d, t) => `Votre clé est enregistrée sur ce téléphone. Elle apparaîtra ici le ${d} à partir de ${t}.`,
    pending: 'Votre clé numérique arrivera une fois l’enregistrement en ligne terminé. Ouvrez le guide depuis ce message et elle apparaîtra ici.',
    personal: 'Elle est personnelle et ne fonctionne que pendant votre séjour : ne la partagez pas.',
    backup: 'Si la porte ne s’ouvre pas, des clés physiques sont disponibles. Écrivez-nous sur WhatsApp.',
    noCheckinTitle: "D’abord, l’enregistrement en ligne",
    noCheckinText: "Votre clé numérique est envoyée une fois l’enregistrement en ligne terminé. Si c’est déjà fait, ouvrez le guide depuis le message contenant votre clé.",
    noCheckinCta: "Faire l’enregistrement en ligne",
    noCheckinNoLink: "Vous trouverez le lien de l’enregistrement en ligne dans le message de confirmation de votre réservation.",
    notYetTitle: "Pas encore active",
    notYet: (d, t) => `Votre clé fonctionne à partir du ${d} à ${t} (heure d’arrivée). Avant, la porte ne s’ouvrira pas.`,
    atDoorTitle: "Êtes-vous devant la porte ?",
    atDoorConfirm: "Oui, je suis devant la porte : ouvrir",
    close: "Fermer",
  },
  de: {
    title: 'Ihr digitaler Schlüssel',
    open: 'Tür öffnen',
    atDoor: "Öffnen Sie nur, wenn Sie vor der Tür stehen, damit sie nie aus der Ferne aufgeht. Keine App nötig.",
    validUntil: (d, t) => `Gültig bis ${t} Uhr am ${d}.`,
    early: (t) => `Ihr Schlüssel funktioniert heute ab ${t} Uhr.`,
    soon: (d, t) => `Ihr Schlüssel ist auf diesem Handy gespeichert. Er erscheint hier am ${d} ab ${t} Uhr.`,
    pending: 'Ihr digitaler Schlüssel kommt, sobald Sie den Online-Check-in abgeschlossen haben. Öffnen Sie den Guide über diese Nachricht, dann erscheint er hier.',
    personal: 'Er ist persönlich und funktioniert nur während Ihres Aufenthalts: bitte nicht weitergeben.',
    backup: 'Falls die Tür nicht aufgeht, gibt es physische Ersatzschlüssel. Schreiben Sie uns per WhatsApp.',
    noCheckinTitle: "Zuerst der Online-Check-in",
    noCheckinText: "Ihr digitaler Schlüssel wird nach dem Online-Check-in (Gästeregistrierung) gesendet. Falls schon erledigt, öffnen Sie den Guide über die Nachricht mit Ihrem Schlüssel.",
    noCheckinCta: "Online-Check-in machen",
    noCheckinNoLink: "Den Link zum Online-Check-in finden Sie in der Bestätigung Ihrer Buchung.",
    notYetTitle: "Noch nicht aktiv",
    notYet: (d, t) => `Ihr Schlüssel funktioniert ab ${t} Uhr am ${d} (Check-in-Zeit). Vorher öffnet sich die Tür nicht.`,
    atDoorTitle: "Stehen Sie vor der Tür?",
    atDoorConfirm: "Ja, ich stehe vor der Tür: öffnen",
    close: "Schließen",
  },
  it: {
    title: 'La tua chiave digitale',
    open: 'Apri la porta',
    atDoor: "Apri solo quando sei davanti alla porta, così non si apre mai a distanza. Non serve installare nessuna app.",
    validUntil: (d, t) => `Valida fino alle ${t} del ${d}.`,
    early: (t) => `La tua chiave funzionerà oggi dalle ${t}.`,
    soon: (d, t) => `La tua chiave è salvata su questo telefono. Apparirà qui il ${d} dalle ${t}.`,
    pending: 'La tua chiave digitale arriverà quando completerai il check-in online. Apri la guida da quel messaggio e apparirà qui.',
    personal: 'È personale e funziona solo durante il soggiorno: non condividerla.',
    backup: 'Se non si apre, ci sono chiavi fisiche di riserva. Scrivici su WhatsApp.',
    noCheckinTitle: "Prima, il check-in online",
    noCheckinText: "La chiave digitale viene inviata dopo il check-in online (registrazione degli ospiti). Se l’hai già fatto, apri la guida dal messaggio con la tua chiave.",
    noCheckinCta: "Fai il check-in online",
    noCheckinNoLink: "Trovi il link del check-in online nel messaggio di conferma della prenotazione.",
    notYetTitle: "Non ancora attiva",
    notYet: (d, t) => `La tua chiave funziona dal ${d} alle ${t} (orario di check-in). Prima di allora la porta non si apre.`,
    atDoorTitle: "Sei davanti alla porta?",
    atDoorConfirm: "Sì, sono alla porta: apri",
    close: "Chiudi",
  },
  zh: {
    title: '您的电子钥匙',
    open: '开门',
    atDoor: "请仅在门前时开门，避免远程开门。无需安装任何应用。",
    validUntil: (d, t) => `有效期至 ${d} ${t}。`,
    early: (t) => `您的钥匙今天 ${t} 起可用。`,
    soon: (d, t) => `钥匙已保存在此手机上，将于 ${d} ${t} 起显示在这里。`,
    pending: '完成在线入住登记后，您会收到电子钥匙。从那条消息打开指南，钥匙就会显示在这里。',
    personal: '钥匙仅供您本人在入住期间使用，请勿分享。',
    backup: '如果打不开，我们备有实体钥匙。请通过 WhatsApp 联系我们。',
    noCheckinTitle: "请先完成在线入住登记",
    noCheckinText: "完成在线入住登记（住客登记）后，我们会发送电子钥匙。如已完成，请从含有钥匙的消息中打开指南。",
    noCheckinCta: "进行在线入住登记",
    noCheckinNoLink: "在线入住登记的链接在您的预订确认消息中。",
    notYetTitle: "尚未生效",
    notYet: (d, t) => `您的钥匙自 ${d} ${t}（入住时间）起生效。在此之前门无法打开。`,
    atDoorTitle: "您在门前吗？",
    atDoorConfirm: "是的，我在门前：开门",
    close: "关闭",
  },
  pl: {
    title: 'Twój klucz cyfrowy',
    open: 'Otwórz drzwi',
    atDoor: "Otwieraj tylko, gdy stoisz przed drzwiami, aby nigdy nie otworzyły się zdalnie. Nie trzeba instalować aplikacji.",
    validUntil: (d, t) => `Ważny do ${t} dnia ${d}.`,
    early: (t) => `Twój klucz zadziała dziś od ${t}.`,
    soon: (d, t) => `Klucz jest zapisany w tym telefonie. Pojawi się tutaj ${d} od ${t}.`,
    pending: 'Klucz cyfrowy otrzymasz po zakończeniu odprawy online. Otwórz przewodnik z tej wiadomości, a pojawi się tutaj.',
    personal: 'Jest osobisty i działa tylko podczas pobytu: nie udostępniaj go.',
    backup: 'Jeśli drzwi się nie otworzą, mamy zapasowe klucze. Napisz do nas na WhatsAppie.',
    noCheckinTitle: "Najpierw odprawa online",
    noCheckinText: "Klucz cyfrowy wysyłamy po zakończeniu odprawy online (rejestracji gości). Jeśli już ją zrobiłeś, otwórz przewodnik z wiadomości z kluczem.",
    noCheckinCta: "Zrób odprawę online",
    noCheckinNoLink: "Link do odprawy online znajdziesz w potwierdzeniu rezerwacji.",
    notYetTitle: "Jeszcze nieaktywny",
    notYet: (d, t) => `Klucz działa od ${d}, od ${t} (godzina zameldowania). Wcześniej drzwi się nie otworzą.`,
    atDoorTitle: "Czy stoisz przed drzwiami?",
    atDoorConfirm: "Tak, jestem przy drzwiach: otwórz",
    close: "Zamknij",
  },
  pt: {
    title: 'A sua chave digital',
    open: 'Abrir a porta',
    atDoor: "Abra só quando estiver em frente à porta, para que nunca se abra à distância. Não é preciso instalar nenhuma app.",
    validUntil: (d, t) => `Válida até às ${t} de ${d}.`,
    early: (t) => `A sua chave funcionará hoje a partir das ${t}.`,
    soon: (d, t) => `A sua chave já está guardada neste telemóvel. Aparecerá aqui a ${d} a partir das ${t}.`,
    pending: 'A sua chave digital chegará quando concluir o check-in online. Abra o guia a partir dessa mensagem e ela aparecerá aqui.',
    personal: 'É pessoal e só funciona durante a estadia: não a partilhe.',
    backup: 'Se não abrir, há chaves físicas de reserva. Escreva-nos pelo WhatsApp.',
    noCheckinTitle: "Primeiro, o check-in online",
    noCheckinText: "A sua chave digital é enviada quando concluir o check-in online (registo de hóspedes). Se já o fez, abra o guia a partir da mensagem com a sua chave.",
    noCheckinCta: "Fazer o check-in online",
    noCheckinNoLink: "Encontra o link do check-in online na mensagem de confirmação da reserva.",
    notYetTitle: "Ainda não está ativa",
    notYet: (d, t) => `A sua chave funciona a partir de ${d} às ${t} (hora de entrada). Antes disso a porta não abre.`,
    atDoorTitle: "Está em frente à porta?",
    atDoorConfirm: "Sim, estou na porta: abrir",
    close: "Fechar",
  },
};

const LOCALE: Record<Language, string> = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', zh: 'zh-CN', pl: 'pl-PL', pt: 'pt-PT' };
const dayLabel = (isoDate: string, lang: Language) =>
  new Date(`${isoDate}T12:00:00Z`).toLocaleDateString(LOCALE[lang] || 'en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

// Vuelve a pintar cada minuto, para que el estado cambie a las 15:00 sin recargar.
function useMinuteTick() {
  const [, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((n) => n + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);
}

// Fechas de la estancia en las que tiene sentido el botón (sin fechas en el enlace también se muestra).
function showButton(state: KeyState['state']) {
  if (state !== 'none') return true;
  const phase = stayPhase();
  return phase === 'unknown' || phase === 'before' || phase === 'arrival' || phase === 'during';
}

/**
 * variant="home": el botón grande de la portada.
 * variant="full" (página de Check-in): tarjeta con el botón y el estado de la llave.
 */
export default function DigitalKeyCard({ lang, apartment, variant = 'full' }: { lang: Language; apartment: Apartment; variant?: 'home' | 'full' }) {
  useMinuteTick();
  const K = KEY_I18N[lang] || KEY_I18N.en;
  const k = digitalKey();
  const [open, setOpen] = useState(false);
  if (!showButton(k.state)) return null;

  const active = k.state === 'active';
  const button = (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl font-bold text-white shadow-md ${variant === 'home' ? 'text-base py-2.5' : 'text-lg py-3.5'} ${active ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-emerald-600/85 hover:bg-emerald-700'}`}
      data-testid="button-open-door"
      data-state={k.state}
    >
      <KeyRound className="w-6 h-6" />{K.open}
    </button>
  );

  const backup = (
    <a href={hostWhatsAppLink(apartment, lang)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-semibold text-green-700 dark:text-green-500" data-testid="link-key-backup">
      <SiWhatsapp className="w-4 h-4 shrink-0" />{K.backup}
    </a>
  );

  const dialog = (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-sm rounded-2xl" data-testid="dialog-open-door" data-state-key={k.state}>
        {k.state === 'none' && (() => {
          const url = onlineCheckinUrl(lang);
          return (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2"><ClipboardCheck className="w-5 h-5 text-primary" />{K.noCheckinTitle}</DialogTitle>
                <DialogDescription>{K.noCheckinText}</DialogDescription>
              </DialogHeader>
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" onClick={markCheckinOpened} className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-semibold py-3" data-testid="button-key-checkin">
                  {K.noCheckinCta}<ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <p className="text-sm rounded-xl bg-primary/10 border border-primary/30 p-3">{K.noCheckinNoLink}</p>
              )}
            </>
          );
        })()}

        {(k.state === 'soon' || k.state === 'early') && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><Clock className="w-5 h-5 text-primary" />{K.notYetTitle}</DialogTitle>
              <DialogDescription>{K.notYet(dayLabel(k.from, lang), KEY_FROM)}</DialogDescription>
            </DialogHeader>
          </>
        )}

        {k.state === 'active' && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><DoorOpen className="w-5 h-5 text-primary" />{K.atDoorTitle}</DialogTitle>
              <DialogDescription>{K.atDoor}</DialogDescription>
            </DialogHeader>
            <a
              href={k.url}
              target="_blank"
              rel="noopener noreferrer"
              referrerPolicy="no-referrer"
              onClick={() => setOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3"
              data-testid="button-confirm-open"
            >
              <KeyRound className="w-5 h-5" />{K.atDoorConfirm}<ExternalLink className="w-4 h-4 opacity-80" />
            </a>
            <div className="flex gap-3 items-center" data-testid="baintex-preview">
              <img src={baintexScreen(apartment)} alt="" className="w-28 shrink-0 rounded-lg" />
              <p className="text-xs text-muted-foreground">{(DOOR_STEP[lang] || DOOR_STEP.en).screen(APT_NAME[apartment])}</p>
            </div>
            <p className="text-xs text-muted-foreground flex gap-2"><ShieldCheck className="w-4 h-4 shrink-0" />{K.personal}</p>
            {backup}
          </>
        )}
      </DialogContent>
    </Dialog>
  );

  if (variant === 'home') {
    return <div className="w-full max-w-2xl mx-auto" data-testid="home-digital-key">{button}{dialog}</div>;
  }

  return (
    <section
      id="digital-key"
      className={`rounded-2xl border shadow-sm p-4 space-y-3 scroll-mt-24 ${active ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800' : 'bg-white dark:bg-card border-border'}`}
      data-testid="card-digital-key"
      data-state={k.state}
    >
      <h3 className="font-semibold flex items-center gap-2"><KeyRound className="w-5 h-5 text-primary" />{K.title}</h3>
      {button}
      {k.state === 'none' && <p className="text-sm text-muted-foreground">{K.pending}</p>}
      {k.state === 'soon' && <p className="text-sm text-muted-foreground flex gap-2"><Clock className="w-4 h-4 shrink-0 mt-0.5" />{K.soon(dayLabel(k.from, lang), KEY_FROM)}</p>}
      {k.state === 'early' && <p className="text-sm text-muted-foreground flex gap-2"><Clock className="w-4 h-4 shrink-0 mt-0.5" />{K.early(KEY_FROM)}</p>}
      {active && <p className="text-xs text-muted-foreground">{K.validUntil(dayLabel(k.to, lang), KEY_UNTIL)}</p>}
      {k.state !== 'none' && backup}
      {dialog}
    </section>
  );
}
