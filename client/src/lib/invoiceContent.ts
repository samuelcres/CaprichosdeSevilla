// «Pedir factura»: el huésped escribe sus datos fiscales y elige dónde recibirla. El aviso le llega al anfitrión
// (functions/api/factura.ts), que revisa la factura y la envía. Si el aviso falla, los datos salen por WhatsApp o correo.
import type { Apartment, Language } from '@/lib/i18n';
import { HOST_EMAIL } from '@/lib/feedbackContent';
import { HOST_WHATSAPP } from '@/lib/whatsapp';

export interface InvoiceText {
  title: string; intro: string; name: string; taxId: string; address: string; email: string;
  stay: string; subject: string; hint: string;
  where: string; phone: string; submit: string; sending: string; done: (to: string) => string; failed: string; privacy: string;
  /** Mensaje con el que el anfitrión envía la factura. */
  ready: string;
}

export const INVOICE: Record<Language, InvoiceText> = {
  es: { title: '¿Necesitas factura?', intro: 'Escribe tus datos y te la preparamos.', name: 'Nombre o empresa', taxId: 'NIF, CIF o pasaporte', address: 'Dirección completa', email: 'Correo para recibirla', stay: 'Estancia', subject: 'Solicitud de factura', hint: 'El mensaje se abre ya escrito con tu estancia; solo tienes que enviarlo.',
    where: '¿Dónde te la enviamos?', phone: 'WhatsApp (con prefijo)', submit: 'Pedir factura', sending: 'Enviando…', done: (to) => `¡Recibido! Te enviaremos la factura en breve a ${to}.`,
    failed: 'No hemos podido enviarlo. Mándanos los datos por aquí:', privacy: 'Solo usaremos estos datos para tu factura.', ready: 'Hola, aquí tienes la factura de tu estancia en Caprichos de Sevilla. ¡Gracias!' },
  en: { title: 'Do you need an invoice?', intro: 'Enter your details and we’ll prepare it.', name: 'Name or company', taxId: 'Tax ID or passport number', address: 'Full address', email: 'Email to receive it', stay: 'Stay', subject: 'Invoice request', hint: 'The message opens already written with your stay; you just have to send it.',
    where: 'Where should we send it?', phone: 'WhatsApp (with country code)', submit: 'Request invoice', sending: 'Sending…', done: (to) => `Got it! We’ll send your invoice shortly to ${to}.`,
    failed: 'We couldn’t send it. Please send us the details here:', privacy: 'We’ll only use these details for your invoice.', ready: 'Hello, here is the invoice for your stay at Caprichos de Sevilla. Thank you!' },
  fr: { title: 'Besoin d’une facture ?', intro: 'Indiquez vos coordonnées et nous la préparons.', name: 'Nom ou société', taxId: 'N° fiscal, TVA ou passeport', address: 'Adresse complète', email: 'E-mail pour la recevoir', stay: 'Séjour', subject: 'Demande de facture', hint: 'Le message s’ouvre déjà rédigé avec votre séjour ; il ne vous reste qu’à l’envoyer.',
    where: 'Où souhaitez-vous la recevoir ?', phone: 'WhatsApp (avec indicatif)', submit: 'Demander la facture', sending: 'Envoi…', done: (to) => `Bien reçu ! Nous vous enverrons la facture sous peu à ${to}.`,
    failed: 'L’envoi a échoué. Envoyez-nous vos coordonnées ici :', privacy: 'Ces données ne serviront que pour votre facture.', ready: 'Bonjour, voici la facture de votre séjour à Caprichos de Sevilla. Merci !' },
  de: { title: 'Brauchen Sie eine Rechnung?', intro: 'Geben Sie Ihre Daten ein, wir erstellen sie.', name: 'Name oder Firma', taxId: 'Steuer-, USt-ID oder Passnummer', address: 'Vollständige Adresse', email: 'E-Mail für den Empfang', stay: 'Aufenthalt', subject: 'Rechnungsanfrage', hint: 'Die Nachricht öffnet sich fertig geschrieben mit Ihrem Aufenthalt; Sie müssen sie nur noch absenden.',
    where: 'Wohin sollen wir sie senden?', phone: 'WhatsApp (mit Ländervorwahl)', submit: 'Rechnung anfordern', sending: 'Wird gesendet…', done: (to) => `Erhalten! Wir senden Ihnen die Rechnung in Kürze an ${to}.`,
    failed: 'Das Senden hat nicht geklappt. Schicken Sie uns die Daten hier:', privacy: 'Wir verwenden diese Daten nur für Ihre Rechnung.', ready: 'Hallo, hier ist die Rechnung für Ihren Aufenthalt bei Caprichos de Sevilla. Vielen Dank!' },
  it: { title: 'Ti serve la fattura?', intro: 'Inserisci i tuoi dati e la prepariamo.', name: 'Nome o azienda', taxId: 'Codice fiscale, P. IVA o passaporto', address: 'Indirizzo completo', email: 'E-mail per riceverla', stay: 'Soggiorno', subject: 'Richiesta di fattura', hint: 'Il messaggio si apre già scritto con il tuo soggiorno; devi solo inviarlo.',
    where: 'Dove te la mandiamo?', phone: 'WhatsApp (con prefisso)', submit: 'Richiedi la fattura', sending: 'Invio…', done: (to) => `Ricevuto! Ti invieremo la fattura a breve a ${to}.`,
    failed: 'Invio non riuscito. Mandaci i dati da qui:', privacy: 'Useremo questi dati solo per la tua fattura.', ready: 'Ciao, ecco la fattura del tuo soggiorno a Caprichos de Sevilla. Grazie!' },
  zh: { title: '需要发票吗？', intro: '填写您的信息，我们为您准备。', name: '姓名或公司名称', taxId: '税号或护照号码', address: '完整地址', email: '接收发票的邮箱', stay: '入住日期', subject: '申请发票', hint: '消息会自动写好并附上入住信息，您只需点击发送。',
    where: '发送到哪里？', phone: 'WhatsApp（含国家区号）', submit: '申请发票', sending: '正在发送…', done: (to) => `已收到！我们会尽快将发票发送至 ${to}。`,
    failed: '发送失败，请通过以下方式将信息发给我们：', privacy: '这些信息仅用于开具您的发票。', ready: '您好，这是您在 Caprichos de Sevilla 住宿的发票。谢谢！' },
  pl: { title: 'Potrzebujesz faktury?', intro: 'Podaj swoje dane, a my ją przygotujemy.', name: 'Imię i nazwisko lub firma', taxId: 'NIP lub numer paszportu', address: 'Pełny adres', email: 'E-mail do wysyłki', stay: 'Pobyt', subject: 'Prośba o fakturę', hint: 'Wiadomość otworzy się już napisana, z datami pobytu; wystarczy ją wysłać.',
    where: 'Gdzie ją wysłać?', phone: 'WhatsApp (z numerem kierunkowym)', submit: 'Poproś o fakturę', sending: 'Wysyłanie…', done: (to) => `Otrzymaliśmy! Wkrótce wyślemy fakturę na: ${to}.`,
    failed: 'Nie udało się wysłać. Prześlij nam dane tutaj:', privacy: 'Użyjemy tych danych tylko do wystawienia faktury.', ready: 'Dzień dobry, przesyłamy fakturę za pobyt w Caprichos de Sevilla. Dziękujemy!' },
  pt: { title: 'Precisa de fatura?', intro: 'Escreva os seus dados e nós a preparamos.', name: 'Nome ou empresa', taxId: 'NIF, CPF/CNPJ ou passaporte', address: 'Endereço completo', email: 'E-mail para recebê-la', stay: 'Estadia', subject: 'Pedido de fatura', hint: 'A mensagem abre já escrita com a sua estadia; basta enviá-la.',
    where: 'Para onde a enviamos?', phone: 'WhatsApp (com indicativo)', submit: 'Pedir fatura', sending: 'A enviar…', done: (to) => `Recebido! Enviaremos a fatura em breve para ${to}.`,
    failed: 'Não foi possível enviar. Mande-nos os dados por aqui:', privacy: 'Só usaremos estes dados para a sua fatura.', ready: 'Olá, aqui está a fatura da sua estadia em Caprichos de Sevilla. Obrigado!' },
};

export interface InvoiceData { name: string; taxId: string; address: string; contact: string; channel: 'email' | 'whatsapp' }

const APT_NAME: Record<Apartment, string> = { ibarra: 'Capricho de Ibarra', quevedo: 'Capricho de Quevedo' };

export function invoiceMessage(apartment: Apartment, lang: Language, data: InvoiceData, stay: string | null): string {
  const F = INVOICE[lang] || INVOICE.en;
  const line = (label: string, value: string | null) => (value && value.trim() ? `${label}: ${value.trim()}` : null);
  return [
    // El título también en español, para que el anfitrión lo reconozca en cualquier idioma.
    `🧾 ${lang === 'es' ? F.subject : `${F.subject} (${INVOICE.es.subject})`} · ${APT_NAME[apartment]}`,
    '',
    line(F.stay, stay), line(F.name, data.name), line(F.taxId, data.taxId), line(F.address, data.address), line(data.channel === 'email' ? F.email : 'WhatsApp', data.contact),
  ].filter((l) => l !== null).join('\n');
}

export const invoiceWhatsAppLink = (message: string) => `https://wa.me/${HOST_WHATSAPP}?text=${encodeURIComponent(message)}`;

export const invoiceMailLink = (apartment: Apartment, message: string) =>
  `mailto:${HOST_EMAIL}?subject=${encodeURIComponent(`${INVOICE.es.subject} · ${APT_NAME[apartment]}`)}&body=${encodeURIComponent(message.replace(/\n/g, '\r\n'))}`;
