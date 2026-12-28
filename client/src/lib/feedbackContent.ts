// «Tu opinión sobre esta guía»: el huésped valora la propia web app y propone mejoras en su idioma.
// No hay servidor: el mensaje sale ya escrito por WhatsApp o por correo.
import type { Apartment, Language } from '@/lib/i18n';
import { HOST_WHATSAPP } from '@/lib/whatsapp';

export const HOST_EMAIL = 'info@caprichosdesevilla.com';

export type Mood = 'love' | 'ok' | 'bad';
export const MOODS: { id: Mood; emoji: string }[] = [
  { id: 'love', emoji: '😍' },
  { id: 'ok', emoji: '🙂' },
  { id: 'bad', emoji: '😕' },
];

export interface FeedbackText {
  title: string; intro: string; moodLabel: string; moods: Record<Mood, string>;
  textLabel: string; placeholder: string; whatsapp: string; email: string; hint: string; subject: string;
}

export const FEEDBACK: Record<Language, FeedbackText> = {
  es: {
    title: '¿Qué te parece esta guía web?', intro: 'Danos tu opinión o propón una mejora. Puedes escribir en tu idioma.',
    moodLabel: 'Tu valoración', moods: { love: 'Me encanta', ok: 'Está bien', bad: 'Mejorable' },
    textLabel: 'Tu opinión o sugerencia', placeholder: '¿Qué echas en falta? ¿Algo no funciona o no se entiende?',
    whatsapp: 'Enviar por WhatsApp', email: 'Enviar por correo', hint: 'El mensaje se abre ya escrito; solo tienes que enviarlo.',
    subject: 'Opinión sobre la guía web',
  },
  en: {
    title: 'What do you think of this web guide?', intro: 'Share your opinion or suggest an improvement. You can write in your own language.',
    moodLabel: 'Your rating', moods: { love: 'I love it', ok: 'It’s good', bad: 'Could be better' },
    textLabel: 'Your opinion or suggestion', placeholder: 'Is anything missing? Is something unclear or not working?',
    whatsapp: 'Send by WhatsApp', email: 'Send by email', hint: 'The message opens already written; you just have to send it.',
    subject: 'Feedback on the web guide',
  },
  fr: {
    title: 'Que pensez-vous de ce guide web ?', intro: 'Donnez votre avis ou proposez une amélioration. Vous pouvez écrire dans votre langue.',
    moodLabel: 'Votre appréciation', moods: { love: 'Je l’adore', ok: 'Il est bien', bad: 'À améliorer' },
    textLabel: 'Votre avis ou suggestion', placeholder: 'Que manque-t-il ? Quelque chose ne fonctionne pas ou n’est pas clair ?',
    whatsapp: 'Envoyer par WhatsApp', email: 'Envoyer par e-mail', hint: 'Le message s’ouvre déjà rédigé ; il ne vous reste qu’à l’envoyer.',
    subject: 'Avis sur le guide web',
  },
  de: {
    title: 'Wie finden Sie diesen Web-Guide?', intro: 'Sagen Sie uns Ihre Meinung oder schlagen Sie eine Verbesserung vor. Sie können in Ihrer Sprache schreiben.',
    moodLabel: 'Ihre Bewertung', moods: { love: 'Super', ok: 'Gut', bad: 'Ausbaufähig' },
    textLabel: 'Ihre Meinung oder Ihr Vorschlag', placeholder: 'Fehlt Ihnen etwas? Funktioniert etwas nicht oder ist etwas unklar?',
    whatsapp: 'Per WhatsApp senden', email: 'Per E-Mail senden', hint: 'Die Nachricht öffnet sich fertig geschrieben; Sie müssen sie nur noch absenden.',
    subject: 'Feedback zum Web-Guide',
  },
  it: {
    title: 'Cosa ne pensi di questa guida web?', intro: 'Dicci la tua opinione o suggerisci un miglioramento. Puoi scrivere nella tua lingua.',
    moodLabel: 'La tua valutazione', moods: { love: 'La adoro', ok: 'Va bene', bad: 'Migliorabile' },
    textLabel: 'La tua opinione o il tuo suggerimento', placeholder: 'Manca qualcosa? C’è qualcosa che non funziona o non è chiaro?',
    whatsapp: 'Invia con WhatsApp', email: 'Invia per e-mail', hint: 'Il messaggio si apre già scritto; devi solo inviarlo.',
    subject: 'Opinione sulla guida web',
  },
  zh: {
    title: '您觉得这个网页指南怎么样？', intro: '欢迎分享您的看法或提出改进建议，可以用您自己的语言书写。',
    moodLabel: '您的评价', moods: { love: '非常喜欢', ok: '还不错', bad: '有待改进' },
    textLabel: '您的意见或建议', placeholder: '缺少什么内容吗？有哪里无法使用或不清楚吗？',
    whatsapp: '通过 WhatsApp 发送', email: '通过电子邮件发送', hint: '消息会自动写好，您只需点击发送。',
    subject: '对网页指南的意见',
  },
  pl: {
    title: 'Co sądzisz o tym przewodniku?', intro: 'Podziel się opinią lub zaproponuj ulepszenie. Możesz pisać w swoim języku.',
    moodLabel: 'Twoja ocena', moods: { love: 'Świetny', ok: 'Dobry', bad: 'Do poprawy' },
    textLabel: 'Twoja opinia lub sugestia', placeholder: 'Czego brakuje? Coś nie działa albo jest niejasne?',
    whatsapp: 'Wyślij przez WhatsApp', email: 'Wyślij e-mailem', hint: 'Wiadomość otworzy się już napisana, wystarczy ją wysłać.',
    subject: 'Opinia o przewodniku internetowym',
  },
  pt: {
    title: 'O que acha deste guia web?', intro: 'Dê a sua opinião ou sugira uma melhoria. Pode escrever no seu idioma.',
    moodLabel: 'A sua avaliação', moods: { love: 'Adoro', ok: 'É bom', bad: 'Pode melhorar' },
    textLabel: 'A sua opinião ou sugestão', placeholder: 'Falta alguma coisa? Algo não funciona ou não está claro?',
    whatsapp: 'Enviar por WhatsApp', email: 'Enviar por e-mail', hint: 'A mensagem abre já escrita; basta enviá-la.',
    subject: 'Opinião sobre o guia web',
  },
};

const APT_NAME: Record<Apartment, string> = { ibarra: 'Capricho de Ibarra', quevedo: 'Capricho de Quevedo' };

export function feedbackMessage(apartment: Apartment, lang: Language, mood: Mood | null, text: string): string {
  const F = FEEDBACK[lang] || FEEDBACK.en;
  const m = MOODS.find((x) => x.id === mood);
  return [
    `💡 ${F.subject} · ${APT_NAME[apartment]}`,
    m && `${m.emoji} ${F.moods[m.id]}`,
    text.trim(),
  ].filter(Boolean).join('\n\n');
}

export const feedbackWhatsAppLink = (message: string) => `https://wa.me/${HOST_WHATSAPP}?text=${encodeURIComponent(message)}`;

export const feedbackMailLink = (apartment: Apartment, lang: Language, message: string) =>
  `mailto:${HOST_EMAIL}?subject=${encodeURIComponent(`${(FEEDBACK[lang] || FEEDBACK.en).subject} · ${APT_NAME[apartment]}`)}&body=${encodeURIComponent(message.replace(/\n/g, '\r\n'))}`;
