// Enlace de WhatsApp con un mensaje ya escrito: el anfitrión sabe al momento
// de qué apartamento le escriben y en qué idioma.
import { isGuest } from '@/lib/guestAccess';
import { Apartment, Language } from '@/lib/i18n';

export const HOST_WHATSAPP = '34664602010';

const APT_NAME: Record<Apartment, string> = { ibarra: 'Capricho de Ibarra', quevedo: 'Capricho de Quevedo' };

const GREETING: Record<Language, (apt: string) => string> = {
  es: (a) => `Hola, soy huésped de ${a}. `,
  en: (a) => `Hello, I'm a guest at ${a}. `,
  fr: (a) => `Bonjour, je suis client à ${a}. `,
  de: (a) => `Hallo, ich bin Gast im ${a}. `,
  it: (a) => `Ciao, sono ospite al ${a}. `,
  zh: (a) => `您好，我是 ${a} 的住客。`,
  pl: (a) => `Dzień dobry, jestem gościem w ${a}. `,
  pt: (a) => `Olá, sou hóspede do ${a}. `,
};

// Sin una reserva en curso no se presenta como huésped.
const INTERESTED: Record<Language, string> = {
  es: 'Hola, me interesa Caprichos de Sevilla. ', en: 'Hello, I’m interested in Caprichos de Sevilla. ',
  fr: 'Bonjour, je suis intéressé(e) par Caprichos de Sevilla. ', de: 'Hallo, ich interessiere mich für Caprichos de Sevilla. ',
  it: 'Ciao, mi interessa Caprichos de Sevilla. ', zh: '您好，我对 Caprichos de Sevilla 感兴趣。',
  pl: 'Dzień dobry, interesują mnie apartamenty Caprichos de Sevilla. ', pt: 'Olá, tenho interesse no Caprichos de Sevilla. ',
};

export function hostWhatsAppLink(apartment: Apartment | null | undefined, lang: Language) {
  const name = apartment ? APT_NAME[apartment] : 'Caprichos de Sevilla';
  const text = !isGuest() ? (INTERESTED[lang] || INTERESTED.en) : (GREETING[lang] || GREETING.en)(name);
  return `https://wa.me/${HOST_WHATSAPP}?text=${encodeURIComponent(text)}`;
}
