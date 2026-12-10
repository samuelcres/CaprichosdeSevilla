// Vuelo del huésped (llegada o salida por el Aeropuerto de Sevilla, SVQ).
//
// Aena no tiene API pública abierta y los proveedores de datos de vuelo son de pago,
// así que la app no consulta el estado ella misma: con el número de vuelo monta
// enlaces a Aena Infovuelos (oficial), Flightradar24 y Google, y calcula a qué hora
// salir del apartamento con la antelación que recomienda Aena:
// 2 h en vuelos nacionales y Schengen, 3 h fuera de Schengen
// (aena.es › Sevilla › Zona de salidas).
import type { Apartment, Language } from '@/lib/i18n';

export type FlightDir = 'arrival' | 'departure';
export type Zone = 'schengen' | 'nonSchengen';

export interface SavedFlight { code: string; date: string; time: string; zone?: Zone }

const FLIGHTS_KEY = 'cs_flights';
const STAY_KEY = 'cs_stay';

// Antelación recomendada por Aena (minutos antes de la salida del vuelo)
export const AIRPORT_MARGIN: Record<Zone, number> = { schengen: 120, nonSchengen: 180 };

// Puerta a puerta, con margen para esperar el taxi o el autobús.
// Taxi: unos 20–25 min de trayecto + 10 min para conseguirlo.
// Bus EA: 15 min a pie a la parada + espera + trayecto (Prado ≈ 35 min, Plaza de Armas ≈ 50 min).
export const TRAVEL: Record<Apartment, { taxi: number; taxiRide: number; bus: number; busRide: number }> = {
  ibarra: { taxi: 30, taxiRide: 20, bus: 65, busRide: 35 },
  quevedo: { taxi: 35, taxiRide: 25, bus: 80, busRide: 50 },
};
export const WALK_TO_STOP = 15;
// Tiempo desde que aterriza el avión hasta salir de la terminal con el equipaje
export const LANDING_TO_EXIT = 30;
// Servicio de la línea EA hacia el aeropuerto: de 5:22 a 1:00 (Aena)
const EA_FIRST = 5 * 60 + 20;
const EA_LAST = 60; // 1:00 del día siguiente

export const CHECKOUT_TIME = '11:00';

// Número de vuelo: código de la aerolínea (2 caracteres IATA o 3 letras OACI) + 1–4 cifras
export function parseFlight(raw: string): { airline: string; number: string; code: string } | null {
  const s = raw.toUpperCase().replace(/[\s-]+/g, '');
  const m = s.match(/^([A-Z]{3}|[A-Z][A-Z0-9]|[0-9][A-Z])(\d{1,4}[A-Z]?)$/);
  if (!m) return null;
  const number = m[2].replace(/^0+(?=\d)/, '');
  return { airline: m[1], number, code: `${m[1]}${number}` };
}

// Aerolíneas habituales en Sevilla (código IATA y OACI)
const AIRLINES: Record<string, string> = {
  FR: 'Ryanair', RYR: 'Ryanair', VY: 'Vueling', VLG: 'Vueling', IB: 'Iberia', IBE: 'Iberia', I2: 'Iberia Express', IBS: 'Iberia Express',
  YW: 'Air Nostrum (Iberia Regional)', ANE: 'Air Nostrum (Iberia Regional)', U2: 'easyJet', EZY: 'easyJet', EC: 'easyJet', EJU: 'easyJet', DS: 'easyJet', EZS: 'easyJet',
  V7: 'Volotea', VOE: 'Volotea', UX: 'Air Europa', AEA: 'Air Europa', NT: 'Binter', IBB: 'Binter', HV: 'Transavia', TRA: 'Transavia', TO: 'Transavia France', TVF: 'Transavia France',
  AF: 'Air France', AFR: 'Air France', KL: 'KLM', KLM: 'KLM', LH: 'Lufthansa', DLH: 'Lufthansa', EW: 'Eurowings', EWG: 'Eurowings', BA: 'British Airways', BAW: 'British Airways',
  LS: 'Jet2', EXS: 'Jet2', W6: 'Wizz Air', WZZ: 'Wizz Air', W4: 'Wizz Air', WMT: 'Wizz Air', AZ: 'ITA Airways', ITY: 'ITA Airways', TP: 'TAP Air Portugal', TAP: 'TAP Air Portugal',
  LX: 'Swiss', SWR: 'Swiss', WK: 'Edelweiss', EDW: 'Edelweiss', SN: 'Brussels Airlines', BEL: 'Brussels Airlines', EI: 'Aer Lingus', EIN: 'Aer Lingus', DY: 'Norwegian', NOZ: 'Norwegian', D8: 'Norwegian',
  DE: 'Condor', CFG: 'Condor', LO: 'LOT Polish Airlines', LOT: 'LOT Polish Airlines', AT: 'Royal Air Maroc', RAM: 'Royal Air Maroc', TK: 'Turkish Airlines', THY: 'Turkish Airlines',
  SK: 'SAS', SAS: 'SAS', AY: 'Finnair', FIN: 'Finnair', OS: 'Austrian', AUA: 'Austrian', '4U': 'Eurowings', GWI: 'Eurowings', BT: 'airBaltic', BTI: 'airBaltic',
};
export const airlineName = (code: string) => AIRLINES[code] || null;

// ---- Fechas y horas ----
const toMin = (hhmm: string) => {
  const m = hhmm.match(/^(\d{1,2}):(\d{2})$/);
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};
const fromMin = (min: number) => {
  const v = ((min % 1440) + 1440) % 1440;
  return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
};
const floor5 = (min: number) => Math.floor(min / 5) * 5;
const ceil5 = (min: number) => Math.ceil(min / 5) * 5;

export interface DeparturePlan {
  taxi: string; bus: string; busRuns: boolean; afterCheckout: boolean; previousDay: boolean;
  margin: number; taxiRide: number; busRide: number;
}

export function departurePlan(apartment: Apartment, flightTime: string, zone: Zone): DeparturePlan | null {
  const t = toMin(flightTime);
  if (t === null) return null;
  const tr = TRAVEL[apartment];
  const margin = AIRPORT_MARGIN[zone];
  const taxi = floor5(t - margin - tr.taxi);
  const bus = floor5(t - margin - tr.bus);
  const busBoard = ((bus + WALK_TO_STOP) % 1440 + 1440) % 1440;
  const busRuns = busBoard >= EA_FIRST || busBoard <= EA_LAST - 30;
  return {
    taxi: fromMin(taxi), bus: fromMin(bus), busRuns,
    afterCheckout: taxi > (toMin(CHECKOUT_TIME) as number),
    previousDay: taxi < 0,
    margin, taxiRide: tr.taxiRide, busRide: tr.busRide,
  };
}

export function arrivalPlan(apartment: Apartment, landingTime: string): { taxi: string; bus: string } | null {
  const t = toMin(landingTime);
  if (t === null) return null;
  const tr = TRAVEL[apartment];
  return {
    taxi: fromMin(ceil5(t + LANDING_TO_EXIT + tr.taxiRide + 5)),
    bus: fromMin(ceil5(t + LANDING_TO_EXIT + 10 + tr.busRide + WALK_TO_STOP)),
  };
}

// ---- Guardado en el móvil ----
export function loadFlight(dir: FlightDir): SavedFlight | null {
  try {
    const all = JSON.parse(localStorage.getItem(FLIGHTS_KEY) || '{}');
    const f = all?.[dir];
    return f && typeof f.code === 'string' ? f : null;
  } catch { return null; }
}
export function saveFlight(dir: FlightDir, f: SavedFlight | null) {
  try {
    const all = JSON.parse(localStorage.getItem(FLIGHTS_KEY) || '{}') || {};
    if (f) all[dir] = f; else delete all[dir];
    localStorage.setItem(FLIGHTS_KEY, JSON.stringify(all));
  } catch { /* */ }
}
// Fecha de entrada o salida del enlace de Kross (AAAA-MM-DD), si la hay
export function stayDate(dir: FlightDir): string {
  try {
    const s = JSON.parse(localStorage.getItem(STAY_KEY) || 'null');
    const d = dir === 'arrival' ? s?.from : s?.to;
    return typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : '';
  } catch { return ''; }
}

// ---- Enlaces ----
const AENA_INFOVUELOS: Partial<Record<Language, string>> = {
  es: 'https://www.aena.es/es/infovuelos.html',
  en: 'https://www.aena.es/en/flight-info.html',
  fr: 'https://www.aena.es/fr/infovols.html',
  de: 'https://www.aena.es/de/fluginformation.html',
};
export const aenaFlightsUrl = (lang: Language, dir: FlightDir) =>
  `${AENA_INFOVUELOS[lang] || AENA_INFOVUELOS.en}?mov=${dir === 'arrival' ? 'L' : 'S'}&origin_ac=SVQ`;
export const flightradarUrl = (code: string) => `https://www.flightradar24.com/data/flights/${code.toLowerCase()}`;
export const googleFlightUrl = (code: string, lang: Language) =>
  `https://www.google.com/search?q=${encodeURIComponent(code)}&hl=${lang === 'zh' ? 'zh-CN' : lang}`;

const AENA_ES = 'https://www.aena.es/es/sevilla';
const AENA_EN = 'https://www.aena.es/en/sevilla';
export const aenaLinks = (lang: Language) => {
  const es = lang === 'es';
  return {
    departures: es ? `${AENA_ES}/servicios-del-aeropuerto/categorias/zona-de-salidas.html` : `${AENA_EN}/airport-services/categories/departures-area.html`,
    arrivals: es ? `${AENA_ES}/servicios-del-aeropuerto/categorias/zona-de-llegadas.html` : `${AENA_EN}/airport-services/categories/arrivals-area.html`,
    bus: es ? `${AENA_ES}/como-llegar/autobus.html` : `${AENA_EN}/getting-there/bus.html`,
    taxi: es ? `${AENA_ES}/como-llegar/taxi.html` : `${AENA_EN}/getting-there/taxi.html`,
    phone: '+34913211000',
    phoneLabel: '+34 913 211 000',
  };
};

// ---- Textos ----
export interface FlightTexts {
  title: string; introArrival: string; introDeparture: string;
  number: string; placeholder: string; date: string; timeArrival: string; timeDeparture: string;
  invalid: string; save: string; edit: string; clear: string; savedHint: string;
  aena: string; aenaHint: string; live: string; google: string;
  zoneQ: string; schengen: string; nonSchengen: string;
  leaveTitle: string; byTaxi: string; byBus: string; ride: (min: number) => string;
  rule: (h: number) => string; busOff: string; checkout: string; previousDay: string;
  arriveTitle: string; arriveHint: string; needTime: string;
  official: string; departuresArea: string; arrivalsArea: string; busInfo: string; taxiInfo: string; phone: string;
  airlineCheck: string;
}

export const FLIGHT_I18N: Record<Language, FlightTexts> = {
  es: {
    title: 'Tu vuelo', introArrival: 'Escribe tu número de vuelo para ver su estado y a qué hora llegarás al apartamento.', introDeparture: 'Escribe tu vuelo de vuelta y te decimos a qué hora salir del apartamento.',
    number: 'Número de vuelo', placeholder: 'p. ej. VY2215', date: 'Fecha', timeArrival: 'Hora de aterrizaje', timeDeparture: 'Hora de salida del vuelo',
    invalid: 'Revisa el número: código de la aerolínea y cifras (p. ej. FR1234).', save: 'Ver mi vuelo', edit: 'Cambiar', clear: 'Borrar', savedHint: 'Se guarda solo en este móvil.',
    aena: 'Estado oficial (Aena)', aenaHint: 'En Aena Infovuelos busca tu número de vuelo en Sevilla.', live: 'En directo (Flightradar24)', google: 'Buscar en Google',
    zoneQ: '¿A dónde vuelas?', schengen: 'España, UE o Schengen', nonSchengen: 'Fuera de Schengen (Reino Unido, EE. UU., Marruecos…)',
    leaveTitle: 'Sal del apartamento a las', byTaxi: 'En taxi', byBus: 'En bus EA', ride: (m) => `≈ ${m} min de trayecto`,
    rule: (h) => `Aena recomienda estar en el aeropuerto ${h} h antes del vuelo. Ya contamos el trayecto y la espera.`,
    busOff: 'A esa hora no circula el bus EA (de 5:20 a 1:00): mejor en taxi.', checkout: `Recuerda: la salida del apartamento es a las ${CHECKOUT_TIME}.`, previousDay: 'Tu vuelo sale muy temprano: tendrás que salir la noche anterior.',
    arriveTitle: 'Llegarás al apartamento hacia las', arriveHint: 'Contando unos 30 min para salir del avión y recoger el equipaje.', needTime: 'Añade la hora del vuelo para calcularlo.',
    official: 'Información oficial del aeropuerto', departuresArea: 'Zona de salidas', arrivalsArea: 'Zona de llegadas', busInfo: 'Bus EA: horario y precio', taxiInfo: 'Taxi: tarifas oficiales', phone: 'Teléfono de Aena',
    airlineCheck: 'La hora puede cambiar: confírmala siempre con tu aerolínea.',
  },
  en: {
    title: 'Your flight', introArrival: 'Enter your flight number to see its status and when you will reach the apartment.', introDeparture: 'Enter your return flight and we will tell you when to leave the apartment.',
    number: 'Flight number', placeholder: 'e.g. VY2215', date: 'Date', timeArrival: 'Landing time', timeDeparture: 'Flight departure time',
    invalid: 'Check the number: airline code and digits (e.g. FR1234).', save: 'Show my flight', edit: 'Change', clear: 'Delete', savedHint: 'Saved only on this phone.',
    aena: 'Official status (Aena)', aenaHint: 'In Aena Flight Info, search for your flight number at Seville.', live: 'Live (Flightradar24)', google: 'Search on Google',
    zoneQ: 'Where are you flying to?', schengen: 'Spain, EU or Schengen', nonSchengen: 'Outside Schengen (UK, USA, Morocco…)',
    leaveTitle: 'Leave the apartment at', byTaxi: 'By taxi', byBus: 'By EA bus', ride: (m) => `≈ ${m} min ride`,
    rule: (h) => `Aena recommends being at the airport ${h} h before your flight. Travel and waiting time are already included.`,
    busOff: 'The EA bus does not run at that time (5:20 am to 1:00 am): take a taxi.', checkout: `Remember: check-out is at ${CHECKOUT_TIME}.`, previousDay: 'Your flight leaves very early: you will need to set off the night before.',
    arriveTitle: 'You will reach the apartment at about', arriveHint: 'Allowing about 30 min to leave the plane and collect your luggage.', needTime: 'Add the flight time to work it out.',
    official: 'Official airport information', departuresArea: 'Departures area', arrivalsArea: 'Arrivals area', busInfo: 'EA bus: timetable and fare', taxiInfo: 'Taxi: official fares', phone: 'Aena phone',
    airlineCheck: 'Times can change: always confirm with your airline.',
  },
  fr: {
    title: 'Votre vol', introArrival: 'Saisissez votre numéro de vol pour voir son statut et l’heure d’arrivée à l’appartement.', introDeparture: 'Saisissez votre vol retour : nous vous disons à quelle heure quitter l’appartement.',
    number: 'Numéro de vol', placeholder: 'ex. VY2215', date: 'Date', timeArrival: 'Heure d’atterrissage', timeDeparture: 'Heure de départ du vol',
    invalid: 'Vérifiez le numéro : code de la compagnie et chiffres (ex. FR1234).', save: 'Voir mon vol', edit: 'Modifier', clear: 'Effacer', savedHint: 'Enregistré uniquement sur ce téléphone.',
    aena: 'Statut officiel (Aena)', aenaHint: 'Dans Aena Infovols, cherchez votre numéro de vol à Séville.', live: 'En direct (Flightradar24)', google: 'Rechercher sur Google',
    zoneQ: 'Où allez-vous ?', schengen: 'Espagne, UE ou Schengen', nonSchengen: 'Hors Schengen (Royaume-Uni, États-Unis, Maroc…)',
    leaveTitle: 'Quittez l’appartement à', byTaxi: 'En taxi', byBus: 'En bus EA', ride: (m) => `≈ ${m} min de trajet`,
    rule: (h) => `Aena recommande d’être à l’aéroport ${h} h avant le vol. Le trajet et l’attente sont déjà comptés.`,
    busOff: 'Le bus EA ne circule pas à cette heure (de 5h20 à 1h00) : prenez un taxi.', checkout: `Rappel : le départ de l’appartement est à ${CHECKOUT_TIME}.`, previousDay: 'Votre vol part très tôt : il faudra partir la veille au soir.',
    arriveTitle: 'Vous arriverez à l’appartement vers', arriveHint: 'En comptant environ 30 min pour sortir de l’avion et récupérer les bagages.', needTime: 'Ajoutez l’heure du vol pour le calculer.',
    official: 'Informations officielles de l’aéroport', departuresArea: 'Zone des départs', arrivalsArea: 'Zone des arrivées', busInfo: 'Bus EA : horaires et tarif', taxiInfo: 'Taxi : tarifs officiels', phone: 'Téléphone Aena',
    airlineCheck: 'Les horaires peuvent changer : vérifiez toujours auprès de votre compagnie.',
  },
  de: {
    title: 'Ihr Flug', introArrival: 'Geben Sie Ihre Flugnummer ein, um den Status zu sehen und wann Sie in der Wohnung ankommen.', introDeparture: 'Geben Sie Ihren Rückflug ein – wir sagen Ihnen, wann Sie losgehen sollten.',
    number: 'Flugnummer', placeholder: 'z. B. VY2215', date: 'Datum', timeArrival: 'Landezeit', timeDeparture: 'Abflugzeit',
    invalid: 'Bitte Nummer prüfen: Airline-Code und Ziffern (z. B. FR1234).', save: 'Meinen Flug anzeigen', edit: 'Ändern', clear: 'Löschen', savedHint: 'Nur auf diesem Handy gespeichert.',
    aena: 'Offizieller Status (Aena)', aenaHint: 'In der Aena-Fluginformation Ihre Flugnummer in Sevilla suchen.', live: 'Live (Flightradar24)', google: 'Bei Google suchen',
    zoneQ: 'Wohin fliegen Sie?', schengen: 'Spanien, EU oder Schengen', nonSchengen: 'Außerhalb Schengen (UK, USA, Marokko…)',
    leaveTitle: 'Verlassen Sie die Wohnung um', byTaxi: 'Mit dem Taxi', byBus: 'Mit dem Bus EA', ride: (m) => `≈ ${m} Min. Fahrt`,
    rule: (h) => `Aena empfiehlt, ${h} Std. vor dem Flug am Flughafen zu sein. Fahrt und Wartezeit sind schon eingerechnet.`,
    busOff: 'Der Bus EA fährt zu dieser Zeit nicht (5:20 bis 1:00 Uhr): besser Taxi.', checkout: `Denken Sie daran: Check-out ist um ${CHECKOUT_TIME} Uhr.`, previousDay: 'Ihr Flug ist sehr früh: Sie müssen am Vorabend aufbrechen.',
    arriveTitle: 'Sie sind etwa um diese Zeit in der Wohnung:', arriveHint: 'Mit rund 30 Min. zum Aussteigen und für das Gepäck.', needTime: 'Flugzeit eingeben, um es zu berechnen.',
    official: 'Offizielle Flughafen-Informationen', departuresArea: 'Abflugbereich', arrivalsArea: 'Ankunftsbereich', busInfo: 'Bus EA: Fahrplan und Preis', taxiInfo: 'Taxi: offizielle Tarife', phone: 'Aena-Telefon',
    airlineCheck: 'Zeiten können sich ändern: immer bei der Airline bestätigen.',
  },
  it: {
    title: 'Il tuo volo', introArrival: 'Inserisci il numero di volo per vederne lo stato e a che ora arriverai all’appartamento.', introDeparture: 'Inserisci il volo di ritorno e ti diciamo a che ora uscire dall’appartamento.',
    number: 'Numero di volo', placeholder: 'es. VY2215', date: 'Data', timeArrival: 'Ora di atterraggio', timeDeparture: 'Ora di partenza del volo',
    invalid: 'Controlla il numero: codice della compagnia e cifre (es. FR1234).', save: 'Vedi il mio volo', edit: 'Modifica', clear: 'Cancella', savedHint: 'Salvato solo su questo telefono.',
    aena: 'Stato ufficiale (Aena)', aenaHint: 'Su Aena Infovoli cerca il tuo numero di volo a Siviglia.', live: 'In diretta (Flightradar24)', google: 'Cerca su Google',
    zoneQ: 'Dove vai?', schengen: 'Spagna, UE o Schengen', nonSchengen: 'Fuori Schengen (Regno Unito, USA, Marocco…)',
    leaveTitle: 'Esci dall’appartamento alle', byTaxi: 'In taxi', byBus: 'Con il bus EA', ride: (m) => `≈ ${m} min di tragitto`,
    rule: (h) => `Aena consiglia di essere in aeroporto ${h} h prima del volo. Tragitto e attesa sono già calcolati.`,
    busOff: 'A quell’ora il bus EA non passa (dalle 5:20 all’1:00): meglio il taxi.', checkout: `Ricorda: il check-out è alle ${CHECKOUT_TIME}.`, previousDay: 'Il tuo volo parte molto presto: dovrai partire la sera prima.',
    arriveTitle: 'Arriverai all’appartamento verso le', arriveHint: 'Contando circa 30 min per scendere dall’aereo e ritirare i bagagli.', needTime: 'Aggiungi l’ora del volo per calcolarlo.',
    official: 'Informazioni ufficiali dell’aeroporto', departuresArea: 'Zona partenze', arrivalsArea: 'Zona arrivi', busInfo: 'Bus EA: orari e prezzo', taxiInfo: 'Taxi: tariffe ufficiali', phone: 'Telefono Aena',
    airlineCheck: 'Gli orari possono cambiare: confermali sempre con la compagnia aerea.',
  },
  zh: {
    title: '您的航班', introArrival: '输入航班号，查看航班状态及到达公寓的大致时间。', introDeparture: '输入回程航班，我们告诉您几点离开公寓。',
    number: '航班号', placeholder: '例如 VY2215', date: '日期', timeArrival: '降落时间', timeDeparture: '航班起飞时间',
    invalid: '请检查航班号：航空公司代码加数字（例如 FR1234）。', save: '查看我的航班', edit: '修改', clear: '删除', savedHint: '仅保存在本手机上。',
    aena: '官方状态（Aena）', aenaHint: '在 Aena 航班信息中搜索您在塞维利亚的航班号。', live: '实时（Flightradar24）', google: '在 Google 搜索',
    zoneQ: '您飞往哪里？', schengen: '西班牙、欧盟或申根区', nonSchengen: '申根区以外（英国、美国、摩洛哥…）',
    leaveTitle: '离开公寓的时间', byTaxi: '出租车', byBus: 'EA 机场巴士', ride: (m) => `车程约 ${m} 分钟`,
    rule: (h) => `Aena 建议在航班起飞前 ${h} 小时到达机场。已计入路程和等候时间。`,
    busOff: '该时段 EA 巴士不运营（5:20 至 1:00）：请乘出租车。', checkout: `提醒：退房时间为 ${CHECKOUT_TIME}。`, previousDay: '您的航班很早：需要前一天晚上出发。',
    arriveTitle: '您大约到达公寓的时间', arriveHint: '已计入约 30 分钟下飞机和取行李的时间。', needTime: '请填写航班时间以便计算。',
    official: '机场官方信息', departuresArea: '出发区', arrivalsArea: '到达区', busInfo: 'EA 巴士：时刻和票价', taxiInfo: '出租车：官方价格', phone: 'Aena 电话',
    airlineCheck: '时间可能变动：请务必与航空公司确认。',
  },
  pl: {
    title: 'Twój lot', introArrival: 'Wpisz numer lotu, aby zobaczyć jego status i o której dotrzesz do apartamentu.', introDeparture: 'Wpisz lot powrotny, a podpowiemy, o której wyjść z apartamentu.',
    number: 'Numer lotu', placeholder: 'np. VY2215', date: 'Data', timeArrival: 'Godzina lądowania', timeDeparture: 'Godzina odlotu',
    invalid: 'Sprawdź numer: kod linii lotniczej i cyfry (np. FR1234).', save: 'Pokaż mój lot', edit: 'Zmień', clear: 'Usuń', savedHint: 'Zapisane tylko na tym telefonie.',
    aena: 'Oficjalny status (Aena)', aenaHint: 'W Aena Flight Info wyszukaj swój numer lotu w Sewilli.', live: 'Na żywo (Flightradar24)', google: 'Szukaj w Google',
    zoneQ: 'Dokąd lecisz?', schengen: 'Hiszpania, UE lub Schengen', nonSchengen: 'Poza Schengen (Wielka Brytania, USA, Maroko…)',
    leaveTitle: 'Wyjdź z apartamentu o', byTaxi: 'Taksówką', byBus: 'Autobusem EA', ride: (m) => `≈ ${m} min jazdy`,
    rule: (h) => `Aena zaleca być na lotnisku ${h} godz. przed lotem. Dojazd i czekanie są już wliczone.`,
    busOff: 'O tej porze autobus EA nie kursuje (od 5:20 do 1:00): lepiej taksówką.', checkout: `Pamiętaj: wymeldowanie jest o ${CHECKOUT_TIME}.`, previousDay: 'Twój lot jest bardzo wcześnie: trzeba wyjechać poprzedniego wieczoru.',
    arriveTitle: 'Dotrzesz do apartamentu około', arriveHint: 'Licząc ok. 30 min na wyjście z samolotu i odbiór bagażu.', needTime: 'Dodaj godzinę lotu, aby to obliczyć.',
    official: 'Oficjalne informacje lotniska', departuresArea: 'Strefa odlotów', arrivalsArea: 'Strefa przylotów', busInfo: 'Autobus EA: rozkład i cena', taxiInfo: 'Taksówka: oficjalne taryfy', phone: 'Telefon Aena',
    airlineCheck: 'Godziny mogą się zmienić: zawsze potwierdź je u przewoźnika.',
  },
  pt: {
    title: 'Seu voo', introArrival: 'Digite o número do voo para ver o status e a que horas você chegará ao apartamento.', introDeparture: 'Digite o voo de volta e dizemos a que horas sair do apartamento.',
    number: 'Número do voo', placeholder: 'ex. VY2215', date: 'Data', timeArrival: 'Hora de aterrissagem', timeDeparture: 'Hora de partida do voo',
    invalid: 'Confira o número: código da companhia e algarismos (ex. FR1234).', save: 'Ver meu voo', edit: 'Alterar', clear: 'Apagar', savedHint: 'Guardado só neste celular.',
    aena: 'Status oficial (Aena)', aenaHint: 'No Aena Flight Info, procure o número do seu voo em Sevilha.', live: 'Ao vivo (Flightradar24)', google: 'Pesquisar no Google',
    zoneQ: 'Para onde você voa?', schengen: 'Espanha, UE ou Schengen', nonSchengen: 'Fora de Schengen (Reino Unido, EUA, Brasil, Marrocos…)',
    leaveTitle: 'Saia do apartamento às', byTaxi: 'De táxi', byBus: 'De ônibus EA', ride: (m) => `≈ ${m} min de trajeto`,
    rule: (h) => `A Aena recomenda estar no aeroporto ${h} h antes do voo. O trajeto e a espera já estão incluídos.`,
    busOff: 'Nesse horário o ônibus EA não circula (das 5:20 à 1:00): melhor de táxi.', checkout: `Lembre-se: o check-out é às ${CHECKOUT_TIME}.`, previousDay: 'Seu voo sai muito cedo: será preciso sair na noite anterior.',
    arriveTitle: 'Você chegará ao apartamento por volta das', arriveHint: 'Contando uns 30 min para sair do avião e pegar a bagagem.', needTime: 'Adicione a hora do voo para calcular.',
    official: 'Informação oficial do aeroporto', departuresArea: 'Área de embarque', arrivalsArea: 'Área de desembarque', busInfo: 'Ônibus EA: horário e preço', taxiInfo: 'Táxi: tarifas oficiais', phone: 'Telefone da Aena',
    airlineCheck: 'Os horários podem mudar: confirme sempre com a companhia aérea.',
  },
};
