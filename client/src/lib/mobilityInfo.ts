import type { Apartment, Language } from '@/lib/i18n';

/**
 * Bicis y patinetes (Transporte › Moverse por Sevilla).
 * Precios y servicio revisados en diciembre de 2026. Fuentes:
 * - Sevici: visitarsevilla.com (nov. 2026), Ayuntamiento (fianza y edad) y el GBFS oficial
 *   api.cyclocity.fr/contracts/seville (estaciones). El contrato de JCDecaux vence en 2027.
 * - Lime y Bolt: adjudicatarias municipales desde dic. 2024; precios de visit-seville.com (2026).
 * - Patinetes: los de app se retiraron el 1 ago. 2025; tiendas scoonet.com y surfthecity.es;
 *   normas, ordenanza en vigor desde el 25 feb. 2026.
 */
type LatLng = [number, number];

const APARTMENT: Record<Apartment, LatLng> = { ibarra: [37.3889107, -5.98854], quevedo: [37.3954236, -5.9929671] };

export interface Place { name: string; pos: LatLng }

/** Estaciones de Sevici del centro cercanas a alguno de los dos apartamentos. */
const SEVICI_STATIONS: Place[] = [
  { name: 'Plaza de las Mercedarias', pos: [37.388371, -5.986945] },
  { name: 'Plaza de Pilatos', pos: [37.389756, -5.987023] },
  { name: 'Cuesta del Rosario', pos: [37.389856, -5.991125] },
  { name: 'Calle Alhóndiga', pos: [37.391299, -5.98814] },
  { name: 'Plaza Cristo de Burgos', pos: [37.392262, -5.989883] },
  { name: 'Plaza de la Encarnación (Las Setas)', pos: [37.392175, -5.991091] },
  { name: 'Plaza San Juan de la Palma', pos: [37.395199, -5.990869] },
  { name: 'Alameda de Hércules (C/ Amor de Dios)', pos: [37.396866, -5.993927] },
  { name: 'Calle Churruca', pos: [37.396657, -5.989879] },
  { name: 'Calle Hernán Cortés', pos: [37.397555, -5.996695] },
];

export interface Shop extends Place { address: string; url: string; phone?: string }

export const SHOPS: Record<'scoonet' | 'surf', Shop> = {
  scoonet: { name: 'Scoonet', address: 'C/ Almirantazgo, 8', pos: [37.3851, -5.9944], url: 'https://scoonet.com/en/', phone: '+34644879111' },
  surf: { name: 'Surf the City', address: 'C/ Almirante Lobo, 2 (Edificio Cristina, local 15)', pos: [37.3822, -5.9945], url: 'https://surfthecity.es/en/' },
};

/** Minutos a pie aproximados: línea recta con un 30 % más por las calles, a 75 m/min. */
export function walkMinutes(apartment: Apartment, [lat, lng]: LatLng): number {
  const [aLat, aLng] = APARTMENT[apartment];
  const metres = Math.hypot((lat - aLat) * 111_200, (lng - aLng) * 88_400);
  return Math.max(1, Math.round((metres * 1.3) / 75));
}

export const nearestStations = (apartment: Apartment, count = 3) =>
  SEVICI_STATIONS.map((s) => ({ ...s, minutes: walkMinutes(apartment, s.pos) }))
    .sort((a, b) => a.minutes - b.minutes)
    .slice(0, count);

/** Precio con el formato del idioma: 2,59 € en español, €2.59 en inglés. */
export const euros = (n: number, lang: Language) =>
  new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : lang === 'pt' ? 'pt-PT' : lang, {
    style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
  }).format(n);

export interface MobilityTexts {
  seviciTitle: string; seviciIntro: string;
  ebikeTitle: string; ebikeIntro: string;
  scooterTitle: string; scooterNotice: string; scooterIntro: string;
  passes: string; how: string; nearest: string; shops: string; rules: string;
  day: string; week: string; year: string;
  /** Precio tras los 30 minutos incluidos; {a} primera hora, {b} siguientes. */
  extra: string;
  perMinute: string; noStations: string;
  /** Minutos incluidos en un bono y días de validez. */
  bundle: (min: number, days: number) => string;
  hours: (h: number) => string; allDay: string; h24: string; from: string; perHour: string;
  walk: (min: number) => string;
  seviciSteps: string[]; appSteps: string[]; shopSteps: string[]; scooterRules: string[];
  deposit: string; shopEbike: string; web: string; call: string; checked: string;
}

export const MOBILITY_I18N: Record<Language, MobilityTexts> = {
  es: {
    seviciTitle: 'Bici pública: Sevici', seviciIntro: 'Bicis normales con estaciones por toda la ciudad. Los primeros 30 minutos de cada trayecto están incluidos.',
    ebikeTitle: 'Bici eléctrica: Lime y Bolt', ebikeIntro: 'Se alquilan por minutos con la app, sin estaciones.',
    scooterTitle: 'Patinete eléctrico', scooterNotice: 'En Sevilla ya no hay patinetes de app por la calle: el Ayuntamiento los retiró en agosto de 2025.', scooterIntro: 'Puede alquilar uno por horas o por días en una tienda del centro.',
    passes: 'Bonos y precios', how: 'Cómo se saca', nearest: 'Estaciones más cercanas al apartamento', shops: 'Tiendas más cercanas', rules: 'Normas que conviene saber',
    day: '1 día', week: '7 días', year: '1 año', extra: 'Pasados 30 min: {a} la primera hora y {b} cada hora más (con el bono anual, menos).',
    perMinute: 'por minuto', noStations: 'Abra la app para ver la bici libre más cercana al apartamento.',
    bundle: (m, d) => `${m} min · ${d === 1 ? '1 día' : `${d} días`}`, hours: (h) => `${h} h`, allDay: 'Todo el día', h24: '24 horas', from: 'desde', perHour: 'por hora',
    walk: (m) => `${m} min a pie`,
    seviciSteps: ['Regístrese en la app o la web de Sevici y elija el bono.', 'Pague con tarjeta y desbloquee la bici desde la app o en la estación.', 'Devuélvala en cualquier estación, encajada hasta que quede bloqueada.'],
    appSteps: ['Descargue la app de Lime o Bolt y añada su tarjeta.', 'Busque una bici en el mapa y desbloquéela. Los bonos se compran en la app.', 'Aparque en una zona de bicis marcada con una «P» y termine el viaje.'],
    shopSteps: ['Reserve en la web de la tienda o vaya directamente.', 'Pregunte si el casco y el seguro están incluidos: son obligatorios.'],
    scooterRules: ['Casco obligatorio, edad mínima 15 años y una sola persona.', 'Por el carril bici, a 15 km/h como máximo. Nunca por aceras ni zonas peatonales.', 'Sin auriculares ni móvil. Las multas llegan a 500 €.'],
    deposit: 'Con los bonos cortos pueden retenerle 150 € en la tarjeta como fianza; se devuelven si la bici vuelve bien. De 14 a 17 años hace falta autorización de un adulto.',
    shopEbike: '¿La prefiere por horas? Surf the City alquila bicis eléctricas en tienda:', web: 'Web', call: 'Llamar', checked: 'Precios orientativos, revisados en diciembre de 2026. Confírmelos antes de pagar.',
  },
  en: {
    seviciTitle: 'Public bikes: Sevici', seviciIntro: 'Regular bikes with docking stations all over the city. The first 30 minutes of every ride are included.',
    ebikeTitle: 'Electric bikes: Lime and Bolt', ebikeIntro: 'Rented by the minute with the app, no docking stations.',
    scooterTitle: 'Electric scooter', scooterNotice: 'Seville no longer has app scooters on the street: the city removed them in August 2025.', scooterIntro: 'You can rent one by the hour or by the day from a shop in the centre.',
    passes: 'Passes and prices', how: 'How to get one', nearest: 'Stations closest to the apartment', shops: 'Closest shops', rules: 'Rules worth knowing',
    day: '1 day', week: '7 days', year: '1 year', extra: 'After 30 min: {a} for the first hour and {b} for each further hour (less with the annual pass).',
    perMinute: 'per minute', noStations: 'Open the app to see the free bike closest to the apartment.',
    bundle: (m, d) => `${m} min · ${d === 1 ? '1 day' : `${d} days`}`, hours: (h) => `${h} h`, allDay: 'All day', h24: '24 hours', from: 'from', perHour: 'per hour',
    walk: (m) => `${m} min walk`,
    seviciSteps: ['Sign up in the Sevici app or website and choose a pass.', 'Pay by card and unlock the bike from the app or at the station.', 'Return it to any station, pushed in until it locks.'],
    appSteps: ['Download the Lime or Bolt app and add your card.', 'Find a bike on the map and unlock it. Passes are bought in the app.', 'Park in a bike area marked with a “P” and end the ride.'],
    shopSteps: ['Book on the shop’s website or just walk in.', 'Ask whether helmet and insurance are included: both are compulsory.'],
    scooterRules: ['Helmet compulsory, minimum age 15, one person only.', 'Use the bike lane, 15 km/h at most. Never on pavements or in pedestrian areas.', 'No headphones or phone. Fines go up to €500.'],
    deposit: 'With short passes, €150 may be held on your card as a deposit; it is released if the bike comes back in good condition. Ages 14 to 17 need an adult’s authorisation.',
    shopEbike: 'Prefer to rent by the hour? Surf the City has electric bikes in its shop:', web: 'Website', call: 'Call', checked: 'Approximate prices, checked in December 2026. Please confirm before paying.',
  },
  fr: {
    seviciTitle: 'Vélos publics : Sevici', seviciIntro: 'Vélos classiques avec des stations dans toute la ville. Les 30 premières minutes de chaque trajet sont incluses.',
    ebikeTitle: 'Vélos électriques : Lime et Bolt', ebikeIntro: 'Location à la minute avec l’appli, sans station.',
    scooterTitle: 'Trottinette électrique', scooterNotice: 'Il n’y a plus de trottinettes en libre-service à Séville : la mairie les a retirées en août 2025.', scooterIntro: 'Vous pouvez en louer une à l’heure ou à la journée dans une boutique du centre.',
    passes: 'Formules et prix', how: 'Comment faire', nearest: 'Stations les plus proches de l’appartement', shops: 'Boutiques les plus proches', rules: 'Règles à connaître',
    day: '1 jour', week: '7 jours', year: '1 an', extra: 'Après 30 min : {a} la première heure, puis {b} par heure (moins avec la formule annuelle).',
    perMinute: 'par minute', noStations: 'Ouvrez l’appli pour voir le vélo libre le plus proche de l’appartement.',
    bundle: (m, d) => `${m} min · ${d === 1 ? '1 jour' : `${d} jours`}`, hours: (h) => `${h} h`, allDay: 'Toute la journée', h24: '24 heures', from: 'dès', perHour: 'par heure',
    walk: (m) => `${m} min à pied`,
    seviciSteps: ['Inscrivez-vous sur l’appli ou le site de Sevici et choisissez la formule.', 'Payez par carte et déverrouillez le vélo depuis l’appli ou à la station.', 'Rendez-le dans n’importe quelle station, enfoncé jusqu’au verrouillage.'],
    appSteps: ['Téléchargez l’appli Lime ou Bolt et ajoutez votre carte.', 'Trouvez un vélo sur la carte et déverrouillez-le. Les forfaits s’achètent dans l’appli.', 'Garez-le dans une zone vélo marquée d’un « P » et terminez le trajet.'],
    shopSteps: ['Réservez sur le site de la boutique ou passez directement.', 'Demandez si le casque et l’assurance sont inclus : ils sont obligatoires.'],
    scooterRules: ['Casque obligatoire, 15 ans minimum, une seule personne.', 'Sur la piste cyclable, 15 km/h maximum. Jamais sur les trottoirs ni en zone piétonne.', 'Ni écouteurs ni téléphone. Les amendes vont jusqu’à 500 €.'],
    deposit: 'Avec les formules courtes, 150 € peuvent être bloqués sur votre carte comme caution ; ils sont libérés si le vélo est rendu en bon état. De 14 à 17 ans, l’autorisation d’un adulte est nécessaire.',
    shopEbike: 'Vous préférez louer à l’heure ? Surf the City propose des vélos électriques en boutique :', web: 'Site web', call: 'Appeler', checked: 'Prix indicatifs, vérifiés en décembre 2026. Confirmez-les avant de payer.',
  },
  de: {
    seviciTitle: 'Stadträder: Sevici', seviciIntro: 'Normale Fahrräder mit Stationen in der ganzen Stadt. Die ersten 30 Minuten jeder Fahrt sind inklusive.',
    ebikeTitle: 'E-Bikes: Lime und Bolt', ebikeIntro: 'Miete pro Minute über die App, ohne feste Stationen.',
    scooterTitle: 'E-Scooter', scooterNotice: 'In Sevilla gibt es keine App-Scooter mehr auf der Straße: Die Stadt hat sie im August 2025 abgeschafft.', scooterIntro: 'Sie können einen stunden- oder tageweise in einem Geschäft im Zentrum mieten.',
    passes: 'Tarife und Preise', how: 'So geht’s', nearest: 'Nächste Stationen zur Wohnung', shops: 'Nächste Geschäfte', rules: 'Wichtige Regeln',
    day: '1 Tag', week: '7 Tage', year: '1 Jahr', extra: 'Nach 30 Min.: {a} für die erste Stunde, {b} für jede weitere (mit Jahrestarif weniger).',
    perMinute: 'pro Minute', noStations: 'In der App sehen Sie das nächste freie Rad bei der Wohnung.',
    bundle: (m, d) => `${m} Min. · ${d === 1 ? '1 Tag' : `${d} Tage`}`, hours: (h) => `${h} Std.`, allDay: 'Ganzer Tag', h24: '24 Stunden', from: 'ab', perHour: 'pro Stunde',
    walk: (m) => `${m} Min. zu Fuß`,
    seviciSteps: ['In der Sevici-App oder auf der Website registrieren und Tarif wählen.', 'Mit Karte zahlen und das Rad per App oder an der Station entsperren.', 'An einer beliebigen Station zurückgeben und fest einschieben, bis es einrastet.'],
    appSteps: ['Lime- oder Bolt-App herunterladen und Karte hinterlegen.', 'Rad auf der Karte suchen und entsperren. Pakete kaufen Sie in der App.', 'In einer mit „P“ markierten Fahrradzone abstellen und die Fahrt beenden.'],
    shopSteps: ['Auf der Website des Geschäfts reservieren oder direkt vorbeigehen.', 'Fragen Sie, ob Helm und Versicherung enthalten sind: Beides ist Pflicht.'],
    scooterRules: ['Helmpflicht, Mindestalter 15 Jahre, nur eine Person.', 'Auf dem Radweg höchstens 15 km/h. Nie auf Gehwegen oder in Fußgängerzonen.', 'Keine Kopfhörer, kein Handy. Bußgelder bis 500 €.'],
    deposit: 'Bei kurzen Tarifen können 150 € als Kaution auf der Karte geblockt werden; sie werden freigegeben, wenn das Rad unbeschädigt zurückkommt. Von 14 bis 17 Jahren ist die Zustimmung eines Erwachsenen nötig.',
    shopEbike: 'Lieber stundenweise? Surf the City vermietet E-Bikes im Geschäft:', web: 'Website', call: 'Anrufen', checked: 'Richtpreise, Stand Dezember 2026. Bitte vor dem Bezahlen prüfen.',
  },
  it: {
    seviciTitle: 'Bici pubbliche: Sevici', seviciIntro: 'Bici normali con stazioni in tutta la città. I primi 30 minuti di ogni tragitto sono inclusi.',
    ebikeTitle: 'Bici elettriche: Lime e Bolt', ebikeIntro: 'Si noleggiano al minuto con l’app, senza stazioni.',
    scooterTitle: 'Monopattino elettrico', scooterNotice: 'A Siviglia non ci sono più monopattini da app per strada: il Comune li ha ritirati ad agosto 2025.', scooterIntro: 'Può noleggiarne uno a ore o a giornata in un negozio del centro.',
    passes: 'Abbonamenti e prezzi', how: 'Come si fa', nearest: 'Stazioni più vicine all’appartamento', shops: 'Negozi più vicini', rules: 'Regole da conoscere',
    day: '1 giorno', week: '7 giorni', year: '1 anno', extra: 'Dopo 30 min: {a} la prima ora e {b} ogni ora in più (meno con l’abbonamento annuale).',
    perMinute: 'al minuto', noStations: 'Apra l’app per vedere la bici libera più vicina all’appartamento.',
    bundle: (m, d) => `${m} min · ${d === 1 ? '1 giorno' : `${d} giorni`}`, hours: (h) => `${h} h`, allDay: 'Tutto il giorno', h24: '24 ore', from: 'da', perHour: 'all’ora',
    walk: (m) => `${m} min a piedi`,
    seviciSteps: ['Si registri nell’app o sul sito di Sevici e scelga l’abbonamento.', 'Paghi con carta e sblocchi la bici dall’app o alla stazione.', 'La riconsegni in qualsiasi stazione, spingendola finché si blocca.'],
    appSteps: ['Scarichi l’app di Lime o Bolt e aggiunga la carta.', 'Trovi una bici sulla mappa e la sblocchi. I pacchetti si comprano nell’app.', 'Parcheggi in una zona bici segnata con una «P» e termini la corsa.'],
    shopSteps: ['Prenoti sul sito del negozio o vada direttamente.', 'Chieda se casco e assicurazione sono inclusi: sono obbligatori.'],
    scooterRules: ['Casco obbligatorio, età minima 15 anni, una sola persona.', 'Sulla pista ciclabile, massimo 15 km/h. Mai su marciapiedi o zone pedonali.', 'Niente cuffie né telefono. Le multe arrivano a 500 €.'],
    deposit: 'Con gli abbonamenti brevi possono bloccare 150 € sulla carta come cauzione; vengono sbloccati se la bici torna in buono stato. Dai 14 ai 17 anni serve l’autorizzazione di un adulto.',
    shopEbike: 'Preferisce a ore? Surf the City noleggia bici elettriche in negozio:', web: 'Sito web', call: 'Chiama', checked: 'Prezzi indicativi, verificati a dicembre 2026. Li confermi prima di pagare.',
  },
  zh: {
    seviciTitle: '公共自行车：Sevici', seviciIntro: '普通自行车，站点遍布全城。每次骑行的前30分钟已包含在内。',
    ebikeTitle: '电动自行车：Lime 和 Bolt', ebikeIntro: '通过应用按分钟租用，没有固定站点。',
    scooterTitle: '电动滑板车', scooterNotice: '塞维利亚街头已没有应用租赁的滑板车：市政府已于2025年8月将其撤除。', scooterIntro: '您可以在市中心的店铺按小时或按天租用。',
    passes: '套餐与价格', how: '如何办理', nearest: '离公寓最近的站点', shops: '最近的店铺', rules: '须知规定',
    day: '1天', week: '7天', year: '1年', extra: '超过30分钟后：第一小时 {a}，之后每小时 {b}（年票更便宜）。',
    perMinute: '每分钟', noStations: '打开应用即可查看离公寓最近的可用车辆。',
    bundle: (m, d) => `${m}分钟 · ${d}天`, hours: (h) => `${h}小时`, allDay: '全天', h24: '24小时', from: '起价', perHour: '每小时',
    walk: (m) => `步行${m}分钟`,
    seviciSteps: ['在 Sevici 应用或网站注册并选择套餐。', '用银行卡付款，通过应用或在站点解锁车辆。', '可在任意站点还车，推入车桩直至锁定。'],
    appSteps: ['下载 Lime 或 Bolt 应用并添加银行卡。', '在地图上找到车辆并解锁。套餐在应用内购买。', '停放在标有“P”的自行车停车区并结束行程。'],
    shopSteps: ['在店铺网站预订，或直接到店。', '请询问是否包含头盔和保险：两者均为强制要求。'],
    scooterRules: ['必须佩戴头盔，最低年龄15岁，仅限一人乘坐。', '在自行车道行驶，最高15公里/小时。禁止驶入人行道和步行区。', '骑行时禁止使用耳机和手机。罚款最高500欧元。'],
    deposit: '短期套餐可能会在银行卡上冻结150欧元押金，车辆完好归还后解冻。14至17岁需成年人授权。',
    shopEbike: '想按小时租？Surf the City 店内出租电动自行车：', web: '网站', call: '致电', checked: '价格仅供参考，核对于2026年12月。付款前请再次确认。',
  },
  pl: {
    seviciTitle: 'Rowery miejskie: Sevici', seviciIntro: 'Zwykłe rowery ze stacjami w całym mieście. Pierwsze 30 minut każdego przejazdu jest w cenie.',
    ebikeTitle: 'Rowery elektryczne: Lime i Bolt', ebikeIntro: 'Wynajem na minuty przez aplikację, bez stacji.',
    scooterTitle: 'Hulajnoga elektryczna', scooterNotice: 'W Sewilli nie ma już hulajnóg na aplikację: miasto wycofało je w sierpniu 2025 r.', scooterIntro: 'Hulajnogę można wypożyczyć na godziny lub dni w sklepie w centrum.',
    passes: 'Karnety i ceny', how: 'Jak to zrobić', nearest: 'Stacje najbliżej apartamentu', shops: 'Najbliższe wypożyczalnie', rules: 'Warto znać zasady',
    day: '1 dzień', week: '7 dni', year: '1 rok', extra: 'Po 30 min: {a} za pierwszą godzinę i {b} za każdą kolejną (z karnetem rocznym taniej).',
    perMinute: 'za minutę', noStations: 'W aplikacji zobaczysz wolny rower najbliżej apartamentu.',
    bundle: (m, d) => `${m} min · ${d === 1 ? '1 dzień' : `${d} dni`}`, hours: (h) => `${h} godz.`, allDay: 'Cały dzień', h24: '24 godziny', from: 'od', perHour: 'za godzinę',
    walk: (m) => `${m} min pieszo`,
    seviciSteps: ['Zarejestruj się w aplikacji lub na stronie Sevici i wybierz karnet.', 'Zapłać kartą i odblokuj rower w aplikacji lub na stacji.', 'Oddaj go na dowolnej stacji, wsuwając aż do zablokowania.'],
    appSteps: ['Pobierz aplikację Lime lub Bolt i dodaj kartę.', 'Znajdź rower na mapie i odblokuj go. Pakiety kupisz w aplikacji.', 'Zaparkuj w strefie rowerowej oznaczonej „P” i zakończ przejazd.'],
    shopSteps: ['Zarezerwuj na stronie wypożyczalni lub przyjdź na miejsce.', 'Zapytaj, czy kask i ubezpieczenie są w cenie: oba są obowiązkowe.'],
    scooterRules: ['Kask obowiązkowy, wiek minimum 15 lat, tylko jedna osoba.', 'Po ścieżce rowerowej, maksymalnie 15 km/h. Nigdy po chodnikach ani strefach pieszych.', 'Bez słuchawek i telefonu. Mandaty sięgają 500 €.'],
    deposit: 'Przy krótkich karnetach na karcie może zostać zablokowane 150 € kaucji; blokada znika po zwrocie roweru w dobrym stanie. W wieku 14–17 lat potrzebna jest zgoda osoby dorosłej.',
    shopEbike: 'Wolisz na godziny? Surf the City wypożycza rowery elektryczne na miejscu:', web: 'Strona', call: 'Zadzwoń', checked: 'Ceny orientacyjne, sprawdzone w grudniu 2026 r. Potwierdź je przed zapłatą.',
  },
  pt: {
    seviciTitle: 'Bicicleta pública: Sevici', seviciIntro: 'Bicicletas comuns com estações por toda a cidade. Os primeiros 30 minutos de cada trajeto estão incluídos.',
    ebikeTitle: 'Bicicleta elétrica: Lime e Bolt', ebikeIntro: 'Alugam-se por minuto com o aplicativo, sem estações.',
    scooterTitle: 'Patinete elétrico', scooterNotice: 'Em Sevilha já não há patinetes de aplicativo nas ruas: a prefeitura os retirou em agosto de 2025.', scooterIntro: 'Você pode alugar um por hora ou por dia em uma loja do centro.',
    passes: 'Passes e preços', how: 'Como fazer', nearest: 'Estações mais próximas do apartamento', shops: 'Lojas mais próximas', rules: 'Regras importantes',
    day: '1 dia', week: '7 dias', year: '1 ano', extra: 'Depois de 30 min: {a} na primeira hora e {b} por hora adicional (menos com o passe anual).',
    perMinute: 'por minuto', noStations: 'Abra o aplicativo para ver a bicicleta livre mais próxima do apartamento.',
    bundle: (m, d) => `${m} min · ${d === 1 ? '1 dia' : `${d} dias`}`, hours: (h) => `${h} h`, allDay: 'Dia inteiro', h24: '24 horas', from: 'a partir de', perHour: 'por hora',
    walk: (m) => `${m} min a pé`,
    seviciSteps: ['Cadastre-se no aplicativo ou no site da Sevici e escolha o passe.', 'Pague com cartão e desbloqueie a bicicleta pelo aplicativo ou na estação.', 'Devolva em qualquer estação, encaixando até travar.'],
    appSteps: ['Baixe o aplicativo da Lime ou da Bolt e adicione seu cartão.', 'Encontre uma bicicleta no mapa e desbloqueie. Os passes são comprados no aplicativo.', 'Estacione em uma zona de bicicletas marcada com “P” e encerre a viagem.'],
    shopSteps: ['Reserve no site da loja ou vá diretamente.', 'Pergunte se o capacete e o seguro estão incluídos: ambos são obrigatórios.'],
    scooterRules: ['Capacete obrigatório, idade mínima de 15 anos e só uma pessoa.', 'Pela ciclovia, no máximo a 15 km/h. Nunca em calçadas nem zonas de pedestres.', 'Sem fones nem celular. As multas chegam a 500 €.'],
    deposit: 'Nos passes curtos podem bloquear 150 € no cartão como caução; o valor é liberado se a bicicleta voltar em bom estado. Dos 14 aos 17 anos é necessária a autorização de um adulto.',
    shopEbike: 'Prefere por hora? A Surf the City aluga bicicletas elétricas na loja:', web: 'Site', call: 'Ligar', checked: 'Preços aproximados, verificados em dezembro de 2026. Confirme antes de pagar.',
  },
};
