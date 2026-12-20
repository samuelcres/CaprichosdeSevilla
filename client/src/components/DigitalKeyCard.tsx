// «Tu llave digital»: botón para abrir la puerta con la llave de Baintex de esta reserva.
// Solo aparece de las 15:00 del día de llegada a las 11:00 del día de salida (ver lib/digitalKey).
import { useEffect, useState } from 'react';
import { KeyRound, ExternalLink, Clock, ShieldCheck } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { digitalKey, KEY_FROM, KEY_UNTIL } from '@/lib/digitalKey';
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
}

const KEY_I18N: Record<Language, KeyTexts> = {
  es: {
    title: 'Tu llave digital',
    open: 'Abrir la puerta',
    atDoor: 'Pulsa el botón solo cuando estés delante de la puerta. No hace falta instalar ninguna app.',
    validUntil: (d, t) => `Válida hasta las ${t} del ${d}.`,
    early: (t) => `Tu llave funcionará hoy a partir de las ${t}.`,
    soon: (d, t) => `Tu llave ya está guardada en este móvil. Aparecerá aquí el ${d} a partir de las ${t}.`,
    pending: 'Tu llave digital llegará cuando completes el check-in online. Abre la guía desde ese mensaje y aparecerá aquí.',
    personal: 'Es personal y solo funciona durante tu estancia: no la compartas.',
    backup: 'Si no abre, hay llaves físicas de respaldo. Escríbenos por WhatsApp.',
  },
  en: {
    title: 'Your digital key',
    open: 'Open the door',
    atDoor: 'Only tap the button when you are standing in front of the door. No app needed.',
    validUntil: (d, t) => `Valid until ${t} on ${d}.`,
    early: (t) => `Your key will work today from ${t}.`,
    soon: (d, t) => `Your key is saved on this phone. It will appear here on ${d} from ${t}.`,
    pending: 'Your digital key will arrive once you complete the online check-in. Open the guide from that message and it will appear here.',
    personal: 'It is personal and only works during your stay: please do not share it.',
    backup: 'If it does not open, physical keys are available. Message us on WhatsApp.',
  },
  fr: {
    title: 'Votre clé numérique',
    open: 'Ouvrir la porte',
    atDoor: 'Appuyez sur le bouton uniquement devant la porte. Aucune application à installer.',
    validUntil: (d, t) => `Valable jusqu’à ${t} le ${d}.`,
    early: (t) => `Votre clé fonctionnera aujourd’hui à partir de ${t}.`,
    soon: (d, t) => `Votre clé est enregistrée sur ce téléphone. Elle apparaîtra ici le ${d} à partir de ${t}.`,
    pending: 'Votre clé numérique arrivera une fois l’enregistrement en ligne terminé. Ouvrez le guide depuis ce message et elle apparaîtra ici.',
    personal: 'Elle est personnelle et ne fonctionne que pendant votre séjour : ne la partagez pas.',
    backup: 'Si la porte ne s’ouvre pas, des clés physiques sont disponibles. Écrivez-nous sur WhatsApp.',
  },
  de: {
    title: 'Ihr digitaler Schlüssel',
    open: 'Tür öffnen',
    atDoor: 'Tippen Sie erst auf den Button, wenn Sie vor der Tür stehen. Keine App nötig.',
    validUntil: (d, t) => `Gültig bis ${t} Uhr am ${d}.`,
    early: (t) => `Ihr Schlüssel funktioniert heute ab ${t} Uhr.`,
    soon: (d, t) => `Ihr Schlüssel ist auf diesem Handy gespeichert. Er erscheint hier am ${d} ab ${t} Uhr.`,
    pending: 'Ihr digitaler Schlüssel kommt, sobald Sie den Online-Check-in abgeschlossen haben. Öffnen Sie den Guide über diese Nachricht, dann erscheint er hier.',
    personal: 'Er ist persönlich und funktioniert nur während Ihres Aufenthalts: bitte nicht weitergeben.',
    backup: 'Falls die Tür nicht aufgeht, gibt es physische Ersatzschlüssel. Schreiben Sie uns per WhatsApp.',
  },
  it: {
    title: 'La tua chiave digitale',
    open: 'Apri la porta',
    atDoor: 'Premi il pulsante solo quando sei davanti alla porta. Non serve installare nessuna app.',
    validUntil: (d, t) => `Valida fino alle ${t} del ${d}.`,
    early: (t) => `La tua chiave funzionerà oggi dalle ${t}.`,
    soon: (d, t) => `La tua chiave è salvata su questo telefono. Apparirà qui il ${d} dalle ${t}.`,
    pending: 'La tua chiave digitale arriverà quando completerai il check-in online. Apri la guida da quel messaggio e apparirà qui.',
    personal: 'È personale e funziona solo durante il soggiorno: non condividerla.',
    backup: 'Se non si apre, ci sono chiavi fisiche di riserva. Scrivici su WhatsApp.',
  },
  zh: {
    title: '您的电子钥匙',
    open: '开门',
    atDoor: '请在门前再点击按钮。无需安装任何应用。',
    validUntil: (d, t) => `有效期至 ${d} ${t}。`,
    early: (t) => `您的钥匙今天 ${t} 起可用。`,
    soon: (d, t) => `钥匙已保存在此手机上，将于 ${d} ${t} 起显示在这里。`,
    pending: '完成在线入住登记后，您会收到电子钥匙。从那条消息打开指南，钥匙就会显示在这里。',
    personal: '钥匙仅供您本人在入住期间使用，请勿分享。',
    backup: '如果打不开，我们备有实体钥匙。请通过 WhatsApp 联系我们。',
  },
  pl: {
    title: 'Twój klucz cyfrowy',
    open: 'Otwórz drzwi',
    atDoor: 'Naciśnij przycisk dopiero, gdy staniesz przed drzwiami. Nie trzeba instalować aplikacji.',
    validUntil: (d, t) => `Ważny do ${t} dnia ${d}.`,
    early: (t) => `Twój klucz zadziała dziś od ${t}.`,
    soon: (d, t) => `Klucz jest zapisany w tym telefonie. Pojawi się tutaj ${d} od ${t}.`,
    pending: 'Klucz cyfrowy otrzymasz po zakończeniu odprawy online. Otwórz przewodnik z tej wiadomości, a pojawi się tutaj.',
    personal: 'Jest osobisty i działa tylko podczas pobytu: nie udostępniaj go.',
    backup: 'Jeśli drzwi się nie otworzą, mamy zapasowe klucze. Napisz do nas na WhatsAppie.',
  },
  pt: {
    title: 'A sua chave digital',
    open: 'Abrir a porta',
    atDoor: 'Carregue no botão só quando estiver em frente à porta. Não é preciso instalar nenhuma app.',
    validUntil: (d, t) => `Válida até às ${t} de ${d}.`,
    early: (t) => `A sua chave funcionará hoje a partir das ${t}.`,
    soon: (d, t) => `A sua chave já está guardada neste telemóvel. Aparecerá aqui a ${d} a partir das ${t}.`,
    pending: 'A sua chave digital chegará quando concluir o check-in online. Abra o guia a partir dessa mensagem e ela aparecerá aqui.',
    personal: 'É pessoal e só funciona durante a estadia: não a partilhe.',
    backup: 'Se não abrir, há chaves físicas de reserva. Escreva-nos pelo WhatsApp.',
  },
};

const LOCALE: Record<Language, string> = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', zh: 'zh-CN', pl: 'pl-PL', pt: 'pt-PT' };
const dayLabel = (isoDate: string, lang: Language) =>
  new Date(`${isoDate}T12:00:00Z`).toLocaleDateString(LOCALE[lang] || 'en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });

// Vuelve a pintar cada minuto, para que el botón aparezca a las 15:00 sin recargar.
function useMinuteTick() {
  const [, setN] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setN((n) => n + 1), 60_000);
    return () => window.clearInterval(id);
  }, []);
}

/**
 * variant="home": solo el botón grande, y solo cuando la llave está activa.
 * variant="full" (página de Check-in): todos los estados, con los avisos.
 */
export default function DigitalKeyCard({ lang, apartment, variant = 'full' }: { lang: Language; apartment: Apartment; variant?: 'home' | 'full' }) {
  useMinuteTick();
  const K = KEY_I18N[lang] || KEY_I18N.en;
  const k = digitalKey();

  const openBtn = (url: string) => (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      referrerPolicy="no-referrer"
      className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-lg py-3.5 shadow-md"
      data-testid="button-open-door"
    >
      <KeyRound className="w-6 h-6" />{K.open}<ExternalLink className="w-4 h-4 opacity-80" />
    </a>
  );

  if (variant === 'home') {
    if (k.state !== 'active') return null;
    return (
      <div className="w-full max-w-2xl mx-auto space-y-1" data-testid="home-digital-key">
        {openBtn(k.url)}
        <p className="text-[11px] text-center text-foreground/80 leading-tight">{K.atDoor}</p>
      </div>
    );
  }

  if (k.state === 'none') {
    const phase = stayPhase();
    if (!(phase === 'unknown' || phase === 'before' || phase === 'arrival' || phase === 'during')) return null;
  }

  return (
    <section
      id="digital-key"
      className={`rounded-2xl border shadow-sm p-4 space-y-3 scroll-mt-24 ${k.state === 'active' ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800' : 'bg-white dark:bg-card border-border'}`}
      data-testid="card-digital-key"
      data-state={k.state}
    >
      <h3 className="font-semibold flex items-center gap-2"><KeyRound className="w-5 h-5 text-primary" />{K.title}</h3>

      {k.state === 'none' && <p className="text-sm text-muted-foreground">{K.pending}</p>}

      {k.state === 'soon' && <p className="text-sm text-muted-foreground flex gap-2"><Clock className="w-4 h-4 shrink-0 mt-0.5" />{K.soon(dayLabel(k.from, lang), KEY_FROM)}</p>}

      {k.state === 'early' && (
        <>
          <p className="text-sm font-semibold flex gap-2"><Clock className="w-4 h-4 shrink-0 mt-0.5 text-primary" />{K.early(KEY_FROM)}</p>
          <p className="text-sm text-muted-foreground">{K.atDoor}</p>
        </>
      )}

      {k.state === 'active' && (
        <>
          {openBtn(k.url)}
          <p className="text-sm">{K.atDoor}</p>
          <p className="text-xs text-muted-foreground">{K.validUntil(dayLabel(k.to, lang), KEY_UNTIL)}</p>
        </>
      )}

      {k.state !== 'none' && (
        <>
          <p className="text-xs text-muted-foreground flex gap-2"><ShieldCheck className="w-4 h-4 shrink-0" />{K.personal}</p>
          <a href={hostWhatsAppLink(apartment, lang)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs font-semibold text-green-700 dark:text-green-500" data-testid="link-key-backup">
            <SiWhatsapp className="w-4 h-4 shrink-0" />{K.backup}
          </a>
        </>
      )}
    </section>
  );
}
