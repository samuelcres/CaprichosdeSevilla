// Textos del plan hecho con las fechas de la reserva y enlaces para contratar visitas (Civitatis).
import type { Language } from '@/lib/i18n';

type L8 = Record<Language, string>;
const T = (es: string, en: string, fr: string, de: string, it: string, zh: string, pl: string, pt: string): L8 => ({ es, en, fr, de, it, zh, pl, pt });

export const STAY_PLAN = {
  arrival: {
    title: T('Llegada y primer paseo', 'Arrival and first stroll', 'Arrivée et première balade', 'Ankunft und erster Spaziergang', 'Arrivo e prima passeggiata', '抵达与初次漫步', 'Przyjazd i pierwszy spacer', 'Chegada e primeiro passeio'),
    intro: T('Dejad las maletas y empezad con calma. La entrada es desde las 15:00.', 'Drop your bags and take it easy. Check-in is from 15:00.', 'Posez vos valises et commencez en douceur. Arrivée à partir de 15h.', 'Koffer abstellen und ruhig beginnen. Check-in ist ab 15:00 Uhr.', 'Lasciate le valigie e iniziate con calma. Check-in dalle 15:00.', '放下行李，轻松开始。15:00 起可入住。', 'Zostawcie bagaże i zacznijcie spokojnie. Zameldowanie od 15:00.', 'Deixem as malas e comecem com calma. Entrada a partir das 15:00.'),
  },
  departure: {
    title: T('Desayuno y salida', 'Breakfast and check-out', 'Petit-déjeuner et départ', 'Frühstück und Abreise', 'Colazione e partenza', '早餐与退房', 'Śniadanie i wyjazd', 'Café da manhã e saída'),
    intro: T('La salida es a las 11:00.', 'Check-out is at 11:00.', 'Le départ est à 11h.', 'Check-out ist um 11:00 Uhr.', 'Il check-out è alle 11:00.', '退房时间为 11:00。', 'Wymeldowanie do 11:00.', 'A saída é às 11:00.'),
  },
  free: {
    title: T('Día libre', 'Free day', 'Journée libre', 'Freier Tag', 'Giornata libera', '自由活动日', 'Dzień wolny', 'Dia livre'),
    intro: T('Para volver a lo que más os ha gustado o hacer una excursión.', 'Go back to your favourite spots or take a day trip.', 'Pour revenir à vos lieux préférés ou faire une excursion.', 'Für Ihre Lieblingsorte oder einen Tagesausflug.', 'Per tornare nei posti preferiti o fare una gita.', '重游最喜欢的地方，或安排一次短途旅行。', 'Na powrót do ulubionych miejsc albo wycieczkę.', 'Para voltar ao que mais gostaram ou fazer uma excursão.'),
  },
  holiday: T('Es festivo y muchos monumentos cierran: día de paseo al aire libre.', 'It’s a public holiday and many monuments close: a day for strolling outdoors.', 'C’est férié et de nombreux monuments ferment : place à la balade en plein air.', 'Feiertag: Viele Sehenswürdigkeiten sind geschlossen, ideal für einen Spaziergang im Freien.', 'È festivo e molti monumenti chiudono: giornata di passeggiate all’aperto.', '当天是节假日，许多景点闭馆，适合户外漫步。', 'To święto i wiele zabytków jest zamkniętych: dzień na spacer.', 'É feriado e muitos monumentos fecham: dia de passeio ao ar livre.'),
};

export interface StayPlanUI {
  title: string; intro: string; otherDays: string; myDates: string;
  stepTitle: string; stepText: string; stepCta: string;
  events: string; noEvents: string; allEvents: string; late: string;
  toursTitle: string; tour: string; flamenco: string; boat: string; toursNote: string;
}

export const STAY_PLAN_UI: Record<Language, StayPlanUI> = {
  es: {
    title: 'Vuestro plan', intro: 'Hecho con las fechas de vuestra reserva y los horarios de cada día.', otherDays: 'Ver planes por número de días', myDates: 'Volver a mis fechas',
    stepTitle: 'Vuestro plan, día a día', stepText: 'Una propuesta con las fechas de vuestra reserva. Tocad un día para verlo completo.', stepCta: 'Ver el plan completo',
    events: 'Eventos de este día', noEvents: 'Todavía no hay eventos publicados para este día.', allEvents: 'Ver todos los eventos', late: 'Descansad: mañana empieza vuestro plan.',
    toursTitle: 'Con guía, en barco o con flamenco', tour: 'Alcázar, Catedral y Giralda con guía', flamenco: 'Espectáculo flamenco', boat: 'Paseo en barco', toursNote: 'Se contratan en Civitatis. El apartamento recibe una pequeña comisión.',
  },
  en: {
    title: 'Your plan', intro: 'Made with your booking dates and each day’s opening hours.', otherDays: 'See plans by number of days', myDates: 'Back to my dates',
    stepTitle: 'Your plan, day by day', stepText: 'A suggestion based on your booking dates. Tap a day to see it in full.', stepCta: 'See the full plan',
    events: 'Events on this day', noEvents: 'No events have been published for this day yet.', allEvents: 'See all events', late: 'Get some rest: your plan starts tomorrow.',
    toursTitle: 'Guided tour, boat trip or flamenco', tour: 'Guided Alcázar, Cathedral and Giralda', flamenco: 'Flamenco show', boat: 'Boat trip', toursNote: 'Booked through Civitatis. The apartment receives a small commission.',
  },
  fr: {
    title: 'Votre programme', intro: 'Établi selon les dates de votre réservation et les horaires de chaque jour.', otherDays: 'Voir les programmes par nombre de jours', myDates: 'Revenir à mes dates',
    stepTitle: 'Votre programme, jour par jour', stepText: 'Une proposition selon les dates de votre réservation. Touchez un jour pour le voir en entier.', stepCta: 'Voir le programme complet',
    events: 'Événements de ce jour', noEvents: 'Aucun événement publié pour ce jour pour le moment.', allEvents: 'Voir tous les événements', late: 'Reposez-vous : votre programme commence demain.',
    toursTitle: 'Visite guidée, bateau ou flamenco', tour: 'Alcázar, cathédrale et Giralda avec guide', flamenco: 'Spectacle de flamenco', boat: 'Promenade en bateau', toursNote: 'Réservation sur Civitatis. L’appartement perçoit une petite commission.',
  },
  de: {
    title: 'Ihr Plan', intro: 'Erstellt nach Ihren Buchungsdaten und den Öffnungszeiten jedes Tages.', otherDays: 'Pläne nach Anzahl der Tage', myDates: 'Zurück zu meinen Daten',
    stepTitle: 'Ihr Plan, Tag für Tag', stepText: 'Ein Vorschlag passend zu Ihren Buchungsdaten. Tippen Sie auf einen Tag, um ihn ganz zu sehen.', stepCta: 'Ganzen Plan ansehen',
    events: 'Veranstaltungen an diesem Tag', noEvents: 'Für diesen Tag sind noch keine Veranstaltungen veröffentlicht.', allEvents: 'Alle Veranstaltungen', late: 'Ruhen Sie sich aus: Morgen beginnt Ihr Plan.',
    toursTitle: 'Führung, Bootsfahrt oder Flamenco', tour: 'Alcázar, Kathedrale und Giralda mit Führung', flamenco: 'Flamenco-Show', boat: 'Bootsfahrt', toursNote: 'Buchung über Civitatis (auf Englisch). Die Unterkunft erhält eine kleine Provision.',
  },
  it: {
    title: 'Il vostro programma', intro: 'Preparato con le date della vostra prenotazione e gli orari di ogni giorno.', otherDays: 'Vedi programmi per numero di giorni', myDates: 'Torna alle mie date',
    stepTitle: 'Il vostro programma, giorno per giorno', stepText: 'Una proposta con le date della vostra prenotazione. Toccate un giorno per vederlo completo.', stepCta: 'Vedi il programma completo',
    events: 'Eventi di questo giorno', noEvents: 'Non ci sono ancora eventi pubblicati per questo giorno.', allEvents: 'Vedi tutti gli eventi', late: 'Riposatevi: il vostro programma inizia domani.',
    toursTitle: 'Con guida, in barca o con flamenco', tour: 'Alcázar, Cattedrale e Giralda con guida', flamenco: 'Spettacolo di flamenco', boat: 'Giro in barca', toursNote: 'Si prenota su Civitatis. L’appartamento riceve una piccola commissione.',
  },
  zh: {
    title: '您的行程', intro: '根据您的预订日期和每天的开放时间安排。', otherDays: '按天数查看行程', myDates: '返回我的日期',
    stepTitle: '您的每日行程', stepText: '根据您的预订日期推荐。点击某一天查看完整安排。', stepCta: '查看完整行程',
    events: '当天活动', noEvents: '当天暂无已公布的活动。', allEvents: '查看所有活动', late: '好好休息，行程明天开始。',
    toursTitle: '导览、游船或弗拉门戈', tour: '王宫、主教座堂和吉拉尔达塔导览', flamenco: '弗拉门戈演出', boat: '游船', toursNote: '通过 Civitatis 预订（英文页面）。公寓会获得少量佣金。',
  },
  pl: {
    title: 'Wasz plan', intro: 'Ułożony według dat rezerwacji i godzin otwarcia każdego dnia.', otherDays: 'Zobacz plany według liczby dni', myDates: 'Wróć do moich dat',
    stepTitle: 'Wasz plan, dzień po dniu', stepText: 'Propozycja według dat Waszej rezerwacji. Dotknijcie dnia, aby zobaczyć całość.', stepCta: 'Zobacz cały plan',
    events: 'Wydarzenia tego dnia', noEvents: 'Na ten dzień nie opublikowano jeszcze wydarzeń.', allEvents: 'Zobacz wszystkie wydarzenia', late: 'Odpocznijcie: Wasz plan zaczyna się jutro.',
    toursTitle: 'Z przewodnikiem, statkiem lub flamenco', tour: 'Alcázar, katedra i Giralda z przewodnikiem', flamenco: 'Pokaz flamenco', boat: 'Rejs statkiem', toursNote: 'Rezerwacja w Civitatis (po angielsku). Apartament otrzymuje niewielką prowizję.',
  },
  pt: {
    title: 'O seu plano', intro: 'Feito com as datas da sua reserva e os horários de cada dia.', otherDays: 'Ver planos por número de dias', myDates: 'Voltar às minhas datas',
    stepTitle: 'O seu plano, dia a dia', stepText: 'Uma proposta com as datas da sua reserva. Toque num dia para vê-lo completo.', stepCta: 'Ver o plano completo',
    events: 'Eventos deste dia', noEvents: 'Ainda não há eventos publicados para este dia.', allEvents: 'Ver todos os eventos', late: 'Descanse: o seu plano começa amanhã.',
    toursTitle: 'Com guia, de barco ou com flamenco', tour: 'Alcázar, Catedral e Giralda com guia', flamenco: 'Espetáculo de flamenco', boat: 'Passeio de barco', toursNote: 'Reserva na Civitatis. O apartamento recebe uma pequena comissão.',
  },
};

// Civitatis no tiene alemán, polaco ni chino: esos idiomas van a la web en inglés.
type Tours = { tour: string; flamenco: string; boat: string };
const EN: Tours = { tour: 'en/seville/alcazar-cathedral-giralda-tour', flamenco: 'en/seville/flamenco-dance-museum-show', boat: 'en/seville/boat-tour' };
const TOURS: Partial<Record<Language, Tours>> = {
  es: { tour: 'es/sevilla/tour-sevilla', flamenco: 'es/sevilla/espectaculo-museo-baile-flamenco', boat: 'es/sevilla/paseo-barco-sevilla' },
  fr: { tour: 'fr/seville/visite-seville', flamenco: 'fr/seville/spectacle-teatro-flamenco-sevilla', boat: 'fr/seville/balade-bateau-seville' },
  it: { tour: 'it/siviglia/tour-alcazar-cattedrale-giralda', flamenco: 'it/siviglia/spettacolo-museo-baile-flamenco', boat: 'it/siviglia/giro-barca' },
  pt: { tour: 'pt/sevilha/tour-sevilha', flamenco: 'pt/sevilha/espetaculo-teatro-flamenco-sevilla', boat: 'pt/sevilha/passeio-barco-sevilha' },
};
/** ag_aid: la agencia de Samuel en Civitatis (la misma del escaparate de «Actividades»). */
export const tourUrl = (id: keyof Tours, lang: Language) => `https://www.civitatis.com/${(TOURS[lang] ?? EN)[id]}/?ag_aid=40972&ag_cmp=guia_llegada`;
