// «Pedir factura»: el huésped escribe sus datos fiscales y salen por WhatsApp o correo con el apartamento y las fechas.
// La factura la emite el anfitrión (número e importe); la web no la genera ni guarda estos datos.
import type { Apartment, Language } from '@/lib/i18n';
import { HOST_EMAIL } from '@/lib/feedbackContent';
import { HOST_WHATSAPP } from '@/lib/whatsapp';

export interface InvoiceText {
  title: string; intro: string; name: string; taxId: string; address: string; email: string;
  stay: string; subject: string; hint: string;
}

export const INVOICE: Record<Language, InvoiceText> = {
  es: { title: '¿Necesitas factura?', intro: 'Escribe tus datos y te la preparamos.', name: 'Nombre o empresa', taxId: 'NIF, CIF o pasaporte', address: 'Dirección completa', email: 'Correo para recibirla', stay: 'Estancia', subject: 'Solicitud de factura', hint: 'El mensaje se abre ya escrito con tu estancia; solo tienes que enviarlo.' },
  en: { title: 'Do you need an invoice?', intro: 'Enter your details and we’ll prepare it.', name: 'Name or company', taxId: 'Tax ID or passport number', address: 'Full address', email: 'Email to receive it', stay: 'Stay', subject: 'Invoice request', hint: 'The message opens already written with your stay; you just have to send it.' },
  fr: { title: 'Besoin d’une facture ?', intro: 'Indiquez vos coordonnées et nous la préparons.', name: 'Nom ou société', taxId: 'N° fiscal, TVA ou passeport', address: 'Adresse complète', email: 'E-mail pour la recevoir', stay: 'Séjour', subject: 'Demande de facture', hint: 'Le message s’ouvre déjà rédigé avec votre séjour ; il ne vous reste qu’à l’envoyer.' },
  de: { title: 'Brauchen Sie eine Rechnung?', intro: 'Geben Sie Ihre Daten ein, wir erstellen sie.', name: 'Name oder Firma', taxId: 'Steuer-, USt-ID oder Passnummer', address: 'Vollständige Adresse', email: 'E-Mail für den Empfang', stay: 'Aufenthalt', subject: 'Rechnungsanfrage', hint: 'Die Nachricht öffnet sich fertig geschrieben mit Ihrem Aufenthalt; Sie müssen sie nur noch absenden.' },
  it: { title: 'Ti serve la fattura?', intro: 'Inserisci i tuoi dati e la prepariamo.', name: 'Nome o azienda', taxId: 'Codice fiscale, P. IVA o passaporto', address: 'Indirizzo completo', email: 'E-mail per riceverla', stay: 'Soggiorno', subject: 'Richiesta di fattura', hint: 'Il messaggio si apre già scritto con il tuo soggiorno; devi solo inviarlo.' },
  zh: { title: '需要发票吗？', intro: '填写您的信息，我们为您准备。', name: '姓名或公司名称', taxId: '税号或护照号码', address: '完整地址', email: '接收发票的邮箱', stay: '入住日期', subject: '申请发票', hint: '消息会自动写好并附上入住信息，您只需点击发送。' },
  pl: { title: 'Potrzebujesz faktury?', intro: 'Podaj swoje dane, a my ją przygotujemy.', name: 'Imię i nazwisko lub firma', taxId: 'NIP lub numer paszportu', address: 'Pełny adres', email: 'E-mail do wysyłki', stay: 'Pobyt', subject: 'Prośba o fakturę', hint: 'Wiadomość otworzy się już napisana, z datami pobytu; wystarczy ją wysłać.' },
  pt: { title: 'Precisa de fatura?', intro: 'Escreva os seus dados e nós a preparamos.', name: 'Nome ou empresa', taxId: 'NIF, CPF/CNPJ ou passaporte', address: 'Endereço completo', email: 'E-mail para recebê-la', stay: 'Estadia', subject: 'Pedido de fatura', hint: 'A mensagem abre já escrita com a sua estadia; basta enviá-la.' },
};

export interface InvoiceData { name: string; taxId: string; address: string; email: string }

const APT_NAME: Record<Apartment, string> = { ibarra: 'Capricho de Ibarra', quevedo: 'Capricho de Quevedo' };

export function invoiceMessage(apartment: Apartment, lang: Language, data: InvoiceData, stay: string | null): string {
  const F = INVOICE[lang] || INVOICE.en;
  const line = (label: string, value: string | null) => (value && value.trim() ? `${label}: ${value.trim()}` : null);
  return [
    // El título también en español, para que el anfitrión lo reconozca en cualquier idioma.
    `🧾 ${lang === 'es' ? F.subject : `${F.subject} (${INVOICE.es.subject})`} · ${APT_NAME[apartment]}`,
    '',
    line(F.stay, stay), line(F.name, data.name), line(F.taxId, data.taxId), line(F.address, data.address), line(F.email, data.email),
  ].filter((l) => l !== null).join('\n');
}

export const invoiceWhatsAppLink = (message: string) => `https://wa.me/${HOST_WHATSAPP}?text=${encodeURIComponent(message)}`;

export const invoiceMailLink = (apartment: Apartment, message: string) =>
  `mailto:${HOST_EMAIL}?subject=${encodeURIComponent(`${INVOICE.es.subject} · ${APT_NAME[apartment]}`)}&body=${encodeURIComponent(message.replace(/\n/g, '\r\n'))}`;
