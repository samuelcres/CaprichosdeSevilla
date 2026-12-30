// «Planifica tu llegada»: textos de la página /llegada en los 8 idiomas.
import type { Language } from '@/lib/i18n';
import { digitalKey } from '@/lib/digitalKey';
import { arrivalTimeOnFile } from '@/lib/arrivalTime';

// Enlace del servicio de check-in online (registro de viajeros para SES.Hospedajes).
// Mientras esté vacío, el botón abre WhatsApp con un mensaje para enviar los datos.
export const REGISTRATION_URL = '';

export type PrepItemId = 'registration' | 'arrival' | 'visits' | 'itinerary' | 'route' | 'entry' | 'luggage' | 'app';

// Pasos marcados en el móvil del huésped.
const PREP_KEY = 'cs_arrival_prep';
export const PREP_ORDER: PrepItemId[] = ['registration', 'arrival', 'visits', 'itinerary', 'route', 'entry', 'luggage', 'app'];

export function isStandalone() {
  try {
    return window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;
  } catch { return false; }
}

export function readDone(): PrepItemId[] {
  try {
    const v = JSON.parse(localStorage.getItem(PREP_KEY) || '[]');
    return Array.isArray(v) ? v.filter((x): x is PrepItemId => PREP_ORDER.includes(x)) : [];
  } catch { return []; }
}
export function writeDone(ids: PrepItemId[]) {
  try { localStorage.setItem(PREP_KEY, JSON.stringify(ids)); } catch { /* */ }
}

// Kross solo manda la llave digital cuando el check-in online está completo:
// si está en este móvil, el paso queda hecho sin que el huésped lo marque.
export function registrationConfirmed() { return digitalKey().state !== 'none'; }

// Para la portada y la página de check-in.
export function registrationDone() { return registrationConfirmed() || readDone().includes('registration'); }
export function arrivalPrepComplete() {
  const done = readDone();
  return PREP_ORDER.every((id) => done.includes(id) || (id === 'app' && isStandalone()) || (id === 'registration' && registrationConfirmed()) || (id === 'arrival' && arrivalTimeOnFile()));
}

export interface ArrivalText {
  title: string;
  intro: string;
  progress: (done: number, total: number) => string;
  allDone: string;
  markDone: string;
  done: string;
  items: Record<PrepItemId, { title: string; text: string; cta?: string }>;
  visitAlcazar: string;
  visitCathedral: string;
  /** Recordatorio: hay que registrar a todos, sin edad mínima (RD 933/2021, art. 4: hasta los 14 años da los datos el adulto). */
  registrationReminder: string;
  registrationReminderText: string;
  registrationNeed: string;
  registrationList: string[];
  registrationLegal: string;
  registrationCta: string;
  /** Al volver del portal de Kross y en la página de check-in. */
  registrationAsk: string;
  registrationYes: string;
  registrationNo: string;
  /** Hecho automáticamente: Kross ya ha mandado la llave. */
  registrationAuto: string;
  registrationNoLink: string;
  installIos: string;
  installAndroid: string;
  checkinBannerCta: string;
}

export const ARRIVAL: Record<Language, ArrivalText> = {
  es: {
    title: 'Planifica tu llegada',
    intro: 'Unos minutos antes del viaje y llegarás sin esperas. Marca cada paso cuando lo tengas listo.',
    progress: (d, t) => `${d} de ${t} listos`,
    allDone: '¡Todo listo! Nos vemos en Sevilla.',
    markDone: 'Marcar como hecho',
    done: 'Hecho',
    items: {
      registration: { title: 'Check-in online', text: 'La ley española obliga a registrar a todas las personas que se alojan. Hazlo antes de llegar y no tendrás que hacer nada al entrar.' },
      arrival: { title: 'Tu hora de llegada', text: 'Dinos a qué hora aproximada llegaréis.' },
      visits: { title: 'Reserva con tiempo las visitas', text: 'El Real Alcázar y la Catedral son las visitas más solicitadas y sus entradas se pueden agotar. Cómpralas en la web oficial en cuanto sepas tus fechas.', cta: 'Ver todas las visitas' },
      itinerary: { title: 'Elige tu itinerario', text: 'Mira las rutas que te proponemos y decide qué ver cada día según el tiempo que tengas.', cta: 'Ver itinerarios' },
      route: { title: 'Cómo llegar', text: 'Desde el aeropuerto, la estación de tren o la de autobuses.', cta: 'Ver transporte' },
      entry: { title: 'Cómo entrar', text: 'Mira los pasos con fotos. El enlace de la puerta funciona desde las 15:00 del día de llegada.', cta: 'Ver pasos del check-in' },
      luggage: { title: 'Si llegas antes de las 15:00', text: 'Hay consignas de equipaje cerca para dejar las maletas y empezar a disfrutar.', cta: 'Ver consignas' },
      app: { title: 'Guarda esta app', text: 'Añádela a la pantalla de inicio: tendrás a mano los pasos, el Wi-Fi y las audioguías, también sin conexión.', cta: 'Ver audioguías' },
    },
    visitAlcazar: 'Real Alcázar: web oficial',
    visitCathedral: 'Catedral y Giralda: web oficial',
    registrationReminder: 'Recuerda: registra a todos los viajeros, también a niños y bebés.',
    registrationReminderText: 'Lo exige el Real Decreto 933/2021. Los menores de 14 años no firman: sus datos los da el adulto que los acompaña.',
    registrationNeed: 'Ten a mano, de cada persona:',
    registrationList: ['DNI o pasaporte (menores de 14 años, si lo tienen)', 'Fecha de nacimiento y nacionalidad', 'Dirección de residencia', 'Teléfono o correo electrónico', 'Menores: parentesco con el adulto'],
    registrationLegal: 'Los datos se comunican al Ministerio del Interior.',
    registrationCta: 'Hacer el check-in online',
    registrationAsk: '¿Has terminado el check-in online?',
    registrationYes: 'Sí, está hecho',
    registrationNo: 'Todavía no',
    registrationAuto: 'Tu check-in online está hecho: ya tienes la llave digital en esta app.',
    registrationNoLink: 'Tu enlace personal para el registro está en el correo de confirmación de la reserva (o en el chat de Booking/Airbnb). Ábrelo desde allí.',
    installIos: 'iPhone: botón Compartir → «Añadir a pantalla de inicio».',
    installAndroid: 'Android: menú ⋮ → «Añadir a pantalla de inicio».',
    checkinBannerCta: 'Planifica tu llegada',
  },
  en: {
    title: 'Plan your arrival',
    intro: 'A few minutes before your trip and you’ll arrive without any waiting. Tick each step once it’s ready.',
    progress: (d, t) => `${d} of ${t} ready`,
    allDone: 'All set! See you in Seville.',
    markDone: 'Mark as done',
    done: 'Done',
    items: {
      registration: { title: 'Online check-in', text: 'Spanish law requires every guest to be registered. Do it before you arrive and there’s nothing to do when you get in.' },
      arrival: { title: 'Your arrival time', text: 'Tell us roughly what time you’ll arrive.' },
      visits: { title: 'Book your visits ahead', text: 'The Real Alcázar and the Cathedral are the most popular sights and tickets can sell out. Buy them on the official website as soon as you know your dates.', cta: 'See all the sights' },
      itinerary: { title: 'Choose your itinerary', text: 'Have a look at our suggested routes and decide what to see each day with the time you have.', cta: 'See itineraries' },
      route: { title: 'Getting here', text: 'From the airport, the train station or the bus station.', cta: 'See transport' },
      entry: { title: 'Getting in', text: 'See the steps with photos. The door link works from 15:00 on your arrival day.', cta: 'See check-in steps' },
      luggage: { title: 'Arriving before 15:00?', text: 'There are luggage lockers nearby so you can drop your bags and start enjoying the city.', cta: 'See lockers' },
      app: { title: 'Save this app', text: 'Add it to your home screen: the steps, the Wi-Fi and the audio guides will be at hand, even offline.', cta: 'See audio guides' },
    },
    visitAlcazar: 'Real Alcázar: official site',
    visitCathedral: 'Cathedral and Giralda: official site',
    registrationReminder: 'Remember: register every guest, including children and babies.',
    registrationReminderText: 'Required by Spanish Royal Decree 933/2021. Children under 14 don’t sign: the adult travelling with them provides their details.',
    registrationNeed: 'Have ready, for each person:',
    registrationList: ['ID card or passport (children under 14: if they have one)', 'Date of birth and nationality', 'Home address', 'Phone or email', 'Children: relationship to the adult'],
    registrationLegal: 'The data is sent to the Spanish Ministry of the Interior.',
    registrationCta: 'Do the online check-in',
    registrationAsk: 'Have you finished the online check-in?',
    registrationYes: 'Yes, it’s done',
    registrationNo: 'Not yet',
    registrationAuto: 'Your online check-in is done: you already have the digital key in this app.',
    registrationNoLink: 'Your personal registration link is in your booking confirmation email (or in the Booking/Airbnb chat). Please open it from there.',
    installIos: 'iPhone: Share button → “Add to Home Screen”.',
    installAndroid: 'Android: menu ⋮ → “Add to Home screen”.',
    checkinBannerCta: 'Plan your arrival',
  },
  fr: {
    title: 'Planifiez votre arrivée',
    intro: 'Quelques minutes avant le voyage et vous arriverez sans attendre. Cochez chaque étape une fois prête.',
    progress: (d, t) => `${d} sur ${t} prêtes`,
    allDone: 'Tout est prêt ! À bientôt à Séville.',
    markDone: 'Marquer comme fait',
    done: 'Fait',
    items: {
      registration: { title: 'Check-in en ligne', text: 'La loi espagnole oblige à enregistrer toutes les personnes hébergées. Faites-le avant d’arriver et vous n’aurez rien à faire en entrant.' },
      arrival: { title: 'Votre heure d’arrivée', text: 'Dites-nous vers quelle heure vous arriverez.' },
      visits: { title: 'Réservez vos visites à l’avance', text: 'Le Real Alcázar et la cathédrale sont les visites les plus demandées et les billets peuvent être épuisés. Achetez-les sur le site officiel dès que vous connaissez vos dates.', cta: 'Voir toutes les visites' },
      itinerary: { title: 'Choisissez votre itinéraire', text: 'Regardez les parcours que nous vous proposons et décidez quoi voir chaque jour selon votre temps.', cta: 'Voir les itinéraires' },
      route: { title: 'Comment venir', text: 'Depuis l’aéroport, la gare ou la gare routière.', cta: 'Voir les transports' },
      entry: { title: 'Comment entrer', text: 'Voyez les étapes en photos. Le lien de la porte fonctionne dès 15 h le jour d’arrivée.', cta: 'Voir les étapes' },
      luggage: { title: 'Vous arrivez avant 15 h ?', text: 'Il y a des consignes à bagages tout près pour déposer vos valises et profiter de la ville.', cta: 'Voir les consignes' },
      app: { title: 'Gardez cette appli', text: 'Ajoutez-la à l’écran d’accueil : étapes, Wi-Fi et audioguides à portée de main, même hors connexion.', cta: 'Voir les audioguides' },
    },
    visitAlcazar: 'Real Alcázar : site officiel',
    visitCathedral: 'Cathédrale et Giralda : site officiel',
    registrationReminder: 'N’oubliez pas : enregistrez tous les voyageurs, y compris les enfants et les bébés.',
    registrationReminderText: 'C’est une obligation du décret royal espagnol 933/2021. Les moins de 14 ans ne signent pas : l’adulte qui les accompagne fournit leurs données.',
    registrationNeed: 'Préparez, pour chaque personne :',
    registrationList: ['Carte d’identité ou passeport (moins de 14 ans : s’ils en ont)', 'Date de naissance et nationalité', 'Adresse de résidence', 'Téléphone ou e-mail', 'Mineurs : lien de parenté avec l’adulte'],
    registrationLegal: 'Les données sont transmises au ministère espagnol de l’Intérieur.',
    registrationCta: 'Faire le check-in en ligne',
    registrationAsk: 'Avez-vous terminé le check-in en ligne ?',
    registrationYes: 'Oui, c’est fait',
    registrationNo: 'Pas encore',
    registrationAuto: 'Votre check-in en ligne est fait : vous avez déjà la clé numérique dans cette appli.',
    registrationNoLink: 'Votre lien personnel d’enregistrement se trouve dans l’e-mail de confirmation de la réservation (ou dans le chat Booking/Airbnb). Ouvrez-le depuis là.',
    installIos: 'iPhone : bouton Partager → « Sur l’écran d’accueil ».',
    installAndroid: 'Android : menu ⋮ → « Ajouter à l’écran d’accueil ».',
    checkinBannerCta: 'Planifiez votre arrivée',
  },
  de: {
    title: 'Anreise planen',
    intro: 'Ein paar Minuten vor der Reise – und Sie kommen ohne Wartezeit an. Haken Sie jeden Schritt ab, wenn er erledigt ist.',
    progress: (d, t) => `${d} von ${t} erledigt`,
    allDone: 'Alles bereit! Bis bald in Sevilla.',
    markDone: 'Als erledigt markieren',
    done: 'Erledigt',
    items: {
      registration: { title: 'Online-Check-in', text: 'Das spanische Gesetz verlangt, dass alle Gäste registriert werden. Erledigen Sie es vor der Anreise, dann müssen Sie beim Ankommen nichts mehr tun.' },
      arrival: { title: 'Ihre Ankunftszeit', text: 'Sagen Sie uns, wann Sie ungefähr ankommen.' },
      visits: { title: 'Besichtigungen früh buchen', text: 'Der Real Alcázar und die Kathedrale sind am gefragtesten, und die Tickets können ausverkauft sein. Kaufen Sie sie auf der offiziellen Website, sobald Ihre Daten feststehen.', cta: 'Alle Sehenswürdigkeiten ansehen' },
      itinerary: { title: 'Wählen Sie Ihre Route', text: 'Sehen Sie sich unsere Routenvorschläge an und entscheiden Sie, was Sie an welchem Tag besichtigen.', cta: 'Routen ansehen' },
      route: { title: 'Anreise', text: 'Vom Flughafen, vom Bahnhof oder vom Busbahnhof.', cta: 'Verkehrsmittel ansehen' },
      entry: { title: 'So kommen Sie hinein', text: 'Sehen Sie sich die Schritte mit Fotos an. Der Türlink funktioniert am Anreisetag ab 15:00 Uhr.', cta: 'Check-in-Schritte ansehen' },
      luggage: { title: 'Ankunft vor 15:00 Uhr?', text: 'In der Nähe gibt es Gepäckschließfächer – Koffer abgeben und die Stadt genießen.', cta: 'Schließfächer ansehen' },
      app: { title: 'Diese App speichern', text: 'Fügen Sie sie zum Startbildschirm hinzu: Schritte, WLAN und Audioguides immer griffbereit, auch offline.', cta: 'Audioguides ansehen' },
    },
    visitAlcazar: 'Real Alcázar: offizielle Website',
    visitCathedral: 'Kathedrale und Giralda: offizielle Website',
    registrationReminder: 'Bitte denken Sie daran: Alle Reisenden müssen registriert werden, auch Kinder und Babys.',
    registrationReminderText: 'Das verlangt das spanische Königliche Dekret 933/2021. Kinder unter 14 Jahren unterschreiben nicht: Deren Daten gibt die erwachsene Begleitperson an.',
    registrationNeed: 'Halten Sie für jede Person bereit:',
    registrationList: ['Personalausweis oder Reisepass (Kinder unter 14: falls vorhanden)', 'Geburtsdatum und Staatsangehörigkeit', 'Wohnadresse', 'Telefon oder E-Mail', 'Minderjährige: Verwandtschaft zum Erwachsenen'],
    registrationLegal: 'Die Daten werden an das spanische Innenministerium übermittelt.',
    registrationCta: 'Online-Check-in durchführen',
    registrationAsk: 'Haben Sie den Online-Check-in abgeschlossen?',
    registrationYes: 'Ja, erledigt',
    registrationNo: 'Noch nicht',
    registrationAuto: 'Ihr Online-Check-in ist erledigt: Der digitale Schlüssel ist bereits in dieser App.',
    registrationNoLink: 'Ihren persönlichen Registrierungslink finden Sie in der Buchungsbestätigung per E-Mail (oder im Booking/Airbnb-Chat). Bitte öffnen Sie ihn von dort.',
    installIos: 'iPhone: Teilen-Taste → „Zum Home-Bildschirm“.',
    installAndroid: 'Android: Menü ⋮ → „Zum Startbildschirm hinzufügen“.',
    checkinBannerCta: 'Anreise planen',
  },
  it: {
    title: 'Pianifica il tuo arrivo',
    intro: 'Pochi minuti prima del viaggio e arriverai senza attese. Spunta ogni passo quando è pronto.',
    progress: (d, t) => `${d} su ${t} pronti`,
    allDone: 'Tutto pronto! Ci vediamo a Siviglia.',
    markDone: 'Segna come fatto',
    done: 'Fatto',
    items: {
      registration: { title: 'Check-in online', text: 'La legge spagnola obbliga a registrare tutte le persone ospitate. Fallo prima di arrivare e all’ingresso non dovrai fare nulla.' },
      arrival: { title: 'Il tuo orario di arrivo', text: 'Dicci più o meno a che ora arriverete.' },
      visits: { title: 'Prenota le visite in anticipo', text: 'Il Real Alcázar e la Cattedrale sono le visite più richieste e i biglietti possono esaurirsi. Comprali sul sito ufficiale appena conosci le tue date.', cta: 'Vedi tutte le visite' },
      itinerary: { title: 'Scegli il tuo itinerario', text: 'Guarda i percorsi che ti proponiamo e decidi cosa vedere ogni giorno in base al tempo che hai.', cta: 'Vedi itinerari' },
      route: { title: 'Come arrivare', text: 'Dall’aeroporto, dalla stazione dei treni o da quella degli autobus.', cta: 'Vedi trasporti' },
      entry: { title: 'Come entrare', text: 'Guarda i passi con le foto. Il link della porta funziona dalle 15:00 del giorno di arrivo.', cta: 'Vedi i passi del check-in' },
      luggage: { title: 'Arrivi prima delle 15:00?', text: 'Ci sono depositi bagagli vicini per lasciare le valigie e iniziare a goderti la città.', cta: 'Vedi depositi' },
      app: { title: 'Salva questa app', text: 'Aggiungila alla schermata Home: passi, Wi-Fi e audioguide sempre a portata di mano, anche offline.', cta: 'Vedi audioguide' },
    },
    visitAlcazar: 'Real Alcázar: sito ufficiale',
    visitCathedral: 'Cattedrale e Giralda: sito ufficiale',
    registrationReminder: 'Ricorda: registra tutti i viaggiatori, compresi bambini e neonati.',
    registrationReminderText: 'Lo richiede il Regio Decreto spagnolo 933/2021. I minori di 14 anni non firmano: i loro dati li fornisce l’adulto che li accompagna.',
    registrationNeed: 'Tieni pronti, per ogni persona:',
    registrationList: ['Carta d’identità o passaporto (minori di 14 anni: se ce l’hanno)', 'Data di nascita e nazionalità', 'Indirizzo di residenza', 'Telefono o e-mail', 'Minori: parentela con l’adulto'],
    registrationLegal: 'I dati vengono comunicati al Ministero dell’Interno spagnolo.',
    registrationCta: 'Fai il check-in online',
    registrationAsk: 'Hai finito il check-in online?',
    registrationYes: 'Sì, fatto',
    registrationNo: 'Non ancora',
    registrationAuto: 'Il tuo check-in online è fatto: hai già la chiave digitale in questa app.',
    registrationNoLink: 'Il tuo link personale per la registrazione è nell’e-mail di conferma della prenotazione (o nella chat di Booking/Airbnb). Aprilo da lì.',
    installIos: 'iPhone: tasto Condividi → «Aggiungi alla schermata Home».',
    installAndroid: 'Android: menu ⋮ → «Aggiungi a schermata Home».',
    checkinBannerCta: 'Pianifica il tuo arrivo',
  },
  zh: {
    title: '规划您的抵达',
    intro: '出发前花几分钟准备，到达时无需等待。每完成一步就勾选一下。',
    progress: (d, t) => `已完成 ${d}/${t}`,
    allDone: '一切就绪！塞维利亚见。',
    markDone: '标记为已完成',
    done: '已完成',
    items: {
      registration: { title: '在线入住登记', text: '西班牙法律规定所有住客都必须登记。到达前完成，入住时就无需再办理任何手续。' },
      arrival: { title: '您的到达时间', text: '请告诉我们您大约几点到达。' },
      visits: { title: '提前预订景点门票', text: '塞维利亚王宫和主教座堂是最热门的景点，门票可能售罄。确定日期后，请尽早在官方网站购买。', cta: '查看所有景点' },
      itinerary: { title: '选择您的行程', text: '看看我们推荐的路线，根据您的时间决定每天的游览安排。', cta: '查看行程' },
      route: { title: '如何到达', text: '从机场、火车站或长途汽车站出发。', cta: '查看交通' },
      entry: { title: '如何进门', text: '查看带照片的步骤。门锁链接在到达当天 15:00 起可用。', cta: '查看入住步骤' },
      luggage: { title: '15:00 前到达？', text: '附近有行李寄存处，可以先放下行李，开始游览城市。', cta: '查看寄存处' },
      app: { title: '保存此应用', text: '将其添加到主屏幕：入住步骤、Wi-Fi 和语音导览随时可用，离线也能使用。', cta: '查看语音导览' },
    },
    visitAlcazar: '塞维利亚王宫：官方网站',
    visitCathedral: '主教座堂和吉拉尔达塔：官方网站',
    registrationReminder: '请注意：所有入住者都必须登记，包括儿童和婴儿。',
    registrationReminderText: '这是西班牙第 933/2021 号皇家法令的要求。未满 14 岁的儿童无需签名，由同行的成年人提供其信息。',
    registrationNeed: '请为每位住客准备：',
    registrationList: ['身份证或护照（未满 14 岁的儿童：如有）', '出生日期和国籍', '居住地址', '电话或电子邮箱', '未成年人：与成年人的关系'],
    registrationLegal: '数据将提交给西班牙内政部。',
    registrationCta: '办理在线入住登记',
    registrationAsk: '您已完成在线入住登记了吗？',
    registrationYes: '是的，已完成',
    registrationNo: '还没有',
    registrationAuto: '您的在线入住登记已完成：数字钥匙已在此应用中。',
    registrationNoLink: '您的个人登记链接在预订确认邮件中（或在 Booking/Airbnb 聊天中），请从那里打开。',
    installIos: 'iPhone：分享按钮 → “添加到主屏幕”。',
    installAndroid: 'Android：菜单 ⋮ → “添加到主屏幕”。',
    checkinBannerCta: '规划您的抵达',
  },
  pl: {
    title: 'Zaplanuj przyjazd',
    intro: 'Kilka minut przed podróżą i przyjedziesz bez czekania. Zaznacz każdy krok, gdy będzie gotowy.',
    progress: (d, t) => `Gotowe: ${d} z ${t}`,
    allDone: 'Wszystko gotowe! Do zobaczenia w Sewilli.',
    markDone: 'Oznacz jako zrobione',
    done: 'Zrobione',
    items: {
      registration: { title: 'Zameldowanie online', text: 'Hiszpańskie prawo wymaga rejestracji każdego gościa. Zrób to przed przyjazdem, a na miejscu nie będziesz mieć nic do załatwienia.' },
      arrival: { title: 'Godzina przyjazdu', text: 'Powiedz nam, mniej więcej o której przyjedziesz.' },
      visits: { title: 'Zarezerwuj zwiedzanie wcześniej', text: 'Real Alcázar i katedra to najpopularniejsze zabytki, a bilety mogą się wyprzedać. Kup je na oficjalnej stronie, gdy tylko znasz daty pobytu.', cta: 'Zobacz wszystkie atrakcje' },
      itinerary: { title: 'Wybierz trasę zwiedzania', text: 'Zobacz proponowane przez nas trasy i zdecyduj, co obejrzeć każdego dnia.', cta: 'Zobacz trasy' },
      route: { title: 'Jak dojechać', text: 'Z lotniska, dworca kolejowego lub autobusowego.', cta: 'Zobacz transport' },
      entry: { title: 'Wejście', text: 'Zobacz kroki ze zdjęciami. Link do drzwi działa od 15:00 w dniu przyjazdu.', cta: 'Zobacz kroki zameldowania' },
      luggage: { title: 'Przyjeżdżasz przed 15:00?', text: 'W pobliżu są skrytki na bagaż, więc możesz zostawić walizki i od razu cieszyć się miastem.', cta: 'Zobacz skrytki' },
      app: { title: 'Zapisz tę aplikację', text: 'Dodaj ją do ekranu początkowego: kroki, Wi-Fi i audioprzewodniki będą pod ręką, nawet offline.', cta: 'Zobacz audioprzewodniki' },
    },
    visitAlcazar: 'Real Alcázar: oficjalna strona',
    visitCathedral: 'Katedra i Giralda: oficjalna strona',
    registrationReminder: 'Pamiętaj: zarejestruj wszystkich podróżnych, także dzieci i niemowlęta.',
    registrationReminderText: 'Wymaga tego hiszpański Dekret Królewski 933/2021. Dzieci poniżej 14 lat nie składają podpisu: ich dane podaje towarzysząca im osoba dorosła.',
    registrationNeed: 'Przygotuj dla każdej osoby:',
    registrationList: ['Dowód osobisty lub paszport (dzieci poniżej 14 lat: jeśli mają)', 'Data urodzenia i obywatelstwo', 'Adres zamieszkania', 'Telefon lub e-mail', 'Dzieci: pokrewieństwo z dorosłym'],
    registrationLegal: 'Dane są przekazywane do hiszpańskiego Ministerstwa Spraw Wewnętrznych.',
    registrationCta: 'Zamelduj się online',
    registrationAsk: 'Czy zameldowanie online jest już gotowe?',
    registrationYes: 'Tak, gotowe',
    registrationNo: 'Jeszcze nie',
    registrationAuto: 'Zameldowanie online jest gotowe: masz już cyfrowy klucz w tej aplikacji.',
    registrationNoLink: 'Twój osobisty link do rejestracji jest w e-mailu z potwierdzeniem rezerwacji (lub w czacie Booking/Airbnb). Otwórz go stamtąd.',
    installIos: 'iPhone: przycisk Udostępnij → „Do ekranu początkowego”.',
    installAndroid: 'Android: menu ⋮ → „Dodaj do ekranu głównego”.',
    checkinBannerCta: 'Zaplanuj przyjazd',
  },
  pt: {
    title: 'Planeje a sua chegada',
    intro: 'Alguns minutos antes da viagem e chegará sem esperas. Marque cada passo quando estiver pronto.',
    progress: (d, t) => `${d} de ${t} prontos`,
    allDone: 'Tudo pronto! Até já em Sevilha.',
    markDone: 'Marcar como feito',
    done: 'Feito',
    items: {
      registration: { title: 'Check-in online', text: 'A lei espanhola exige o registro de todos os hóspedes. Faça-o antes de chegar e não terá nada a fazer quando entrar.' },
      arrival: { title: 'A sua hora de chegada', text: 'Diga-nos mais ou menos a que horas vai chegar.' },
      visits: { title: 'Reserve as visitas com antecedência', text: 'O Real Alcázar e a Catedral são as visitas mais procuradas e os ingressos podem esgotar. Compre-os no site oficial assim que souber as suas datas.', cta: 'Ver todas as visitas' },
      itinerary: { title: 'Escolha o seu itinerário', text: 'Veja os percursos que sugerimos e decida o que visitar em cada dia, conforme o tempo que tiver.', cta: 'Ver itinerários' },
      route: { title: 'Como chegar', text: 'Do aeroporto, da estação de trem ou da rodoviária.', cta: 'Ver transporte' },
      entry: { title: 'Como entrar', text: 'Veja os passos com fotos. O link da porta funciona a partir das 15:00 do dia da chegada.', cta: 'Ver passos do check-in' },
      luggage: { title: 'Chega antes das 15:00?', text: 'Há cacifos de bagagem por perto para deixar as malas e começar a aproveitar a cidade.', cta: 'Ver guarda-volumes' },
      app: { title: 'Guarde este app', text: 'Adicione-o à tela de início: os passos, o Wi-Fi e as audioguias ficam à mão, mesmo sem internet.', cta: 'Ver audioguias' },
    },
    visitAlcazar: 'Real Alcázar: site oficial',
    visitCathedral: 'Catedral e Giralda: site oficial',
    registrationReminder: 'Lembre-se: registe todos os viajantes, incluindo crianças e bebés.',
    registrationReminderText: 'É exigido pelo Real Decreto espanhol 933/2021. Os menores de 14 anos não assinam: os seus dados são fornecidos pelo adulto que os acompanha.',
    registrationNeed: 'Tenha à mão, para cada pessoa:',
    registrationList: ['Documento de identidade ou passaporte (menores de 14 anos: se tiverem)', 'Data de nascimento e nacionalidade', 'Endereço de residência', 'Telefone ou e-mail', 'Crianças: parentesco com o adulto'],
    registrationLegal: 'Os dados são enviados ao Ministério do Interior de Espanha.',
    registrationCta: 'Fazer o check-in online',
    registrationAsk: 'Já terminou o check-in online?',
    registrationYes: 'Sim, está feito',
    registrationNo: 'Ainda não',
    registrationAuto: 'O seu check-in online está feito: já tem a chave digital neste app.',
    registrationNoLink: 'O seu link pessoal de registro está no e-mail de confirmação da reserva (ou no chat do Booking/Airbnb). Abra-o a partir daí.',
    installIos: 'iPhone: botão Compartilhar → “Adicionar à Tela de Início”.',
    installAndroid: 'Android: menu ⋮ → “Adicionar à tela inicial”.',
    checkinBannerCta: 'Planeje a sua chegada',
  },
};
