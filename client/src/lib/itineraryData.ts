// Itinerarios de 1 a 6 días, con salida y vuelta al apartamento.
// Cada plan reparte las visitas por zonas para caminar lo mínimo: un día = un área de la ciudad.
// Las horas son orientativas; los horarios de apertura se consultan en las fichas de «Visitas».
// Coordenadas comprobadas con OpenStreetMap (Nominatim), diciembre de 2026.
import type { Language } from '@/lib/i18n';

type L6 = Record<Language, string>;
const T = (es: string, en: string, fr: string, de: string, it: string, zh: string, pl: string, pt: string): L6 => ({ es, en, fr, de, it, zh, pl, pt });

export interface Poi {
  id: string;
  coords: [number, number];
  title: L6;
  text: L6;
  minutes: number;      // tiempo recomendado en el lugar
  guide?: string;       // audioguía de Rocío relacionada
  visitId?: string;     // ficha en «Visitas»
  tip?: L6;             // aviso práctico (entradas, cierres)
}

const RESERVE = T(
  'Compra la entrada online con hora para evitar colas.',
  'Buy a timed ticket online to skip the queues.',
  'Achetez un billet horodaté en ligne pour éviter la file.',
  'Kaufe online ein Ticket mit Zeitfenster, um Schlangen zu vermeiden.',
  'Compra online il biglietto con orario per evitare le code.',
  '建议在线购买分时段门票，避免排队。',
  'Kup online bilet na konkretną godzinę, by ominąć kolejki.',
  'Compre online um ingresso com hora marcada para evitar filas.',
);
const MONDAY = T(
  'Cerrado los lunes (salvo víspera de festivo).',
  'Closed on Mondays (except the day before a public holiday).',
  'Fermé le lundi (sauf veille de jour férié).',
  'Montags geschlossen (außer vor Feiertagen).',
  'Chiuso il lunedì (tranne la vigilia dei festivi).',
  '周一闭馆（节假日前一天除外）。',
  'Zamknięte w poniedziałki (z wyjątkiem dnia przed świętem).',
  'Fecha às segundas (exceto na véspera de feriado).',
);

export const POIS: Record<string, Poi> = {
  catedral: {
    id: 'catedral', coords: [37.38621, -5.99256], minutes: 90, guide: '01', visitId: 'catedral', tip: RESERVE,
    title: T('Catedral y Giralda', 'Cathedral and Giralda', 'Cathédrale et Giralda', 'Kathedrale und Giralda', 'Cattedrale e Giralda', '大教堂与 Giralda 塔', 'Katedra i Giralda', 'Catedral e Giralda'),
    text: T('La mayor catedral gótica del mundo; sube a la Giralda por sus rampas.', 'The largest Gothic cathedral in the world; climb the Giralda up its ramps.', 'La plus grande cathédrale gothique du monde ; montez à la Giralda par ses rampes.', 'Die größte gotische Kathedrale der Welt; steig über die Rampen auf die Giralda.', 'La più grande cattedrale gotica del mondo; sali sulla Giralda lungo le rampe.', '世界最大的哥特式大教堂；沿坡道登上 Giralda 塔。', 'Największa gotycka katedra na świecie; wejdź na Giraldę po rampach.', 'A maior catedral gótica do mundo; suba à Giralda pelas suas rampas.'),
  },
  alcazar: {
    id: 'alcazar', coords: [37.38321, -5.99018], minutes: 150, guide: '02', visitId: 'alcazar', tip: RESERVE,
    title: T('Real Alcázar', 'Real Alcázar', 'Real Alcázar', 'Real Alcázar', 'Real Alcázar', '塞维利亚王宫', 'Real Alcázar', 'Real Alcázar'),
    text: T('Palacios mudéjares, patios y jardines: déjale tiempo, es el gran imprescindible.', 'Mudéjar palaces, courtyards and gardens: give it time, it is the great must-see.', 'Palais mudéjars, patios et jardins : prenez votre temps, c’est l’incontournable.', 'Mudéjar-Paläste, Innenhöfe und Gärten: nimm dir Zeit, das ist das Highlight.', 'Palazzi mudéjar, patii e giardini: dedicagli tempo, è l’imperdibile.', '穆德哈尔风格的宫殿、庭院和花园：多留些时间，这是必看之处。', 'Pałace mudéjar, dziedzińce i ogrody: daj sobie czas, to absolutny must-see.', 'Palácios mudéjares, pátios e jardins: dedique-lhe tempo, é a grande visita imperdível.'),
  },
  archivo: {
    id: 'archivo', coords: [37.38471, -5.99304], minutes: 30, visitId: 'archivo_indias',
    title: T('Archivo de Indias', 'Archive of the Indies', 'Archives des Indes', 'Indienarchiv', 'Archivio delle Indie', '西印度群岛档案馆', 'Archiwum Indii', 'Arquivo das Índias'),
    text: T('La antigua lonja guarda los documentos de la América española. Entra a ver su escalera.', 'The old exchange holds the records of Spanish America. Step in to see its staircase.', 'L’ancienne bourse conserve les archives de l’Amérique espagnole. Entrez voir l’escalier.', 'Die alte Börse bewahrt die Akten Spanisch-Amerikas. Wirf einen Blick auf die Treppe.', 'L’antica borsa custodisce i documenti dell’America spagnola. Entra a vedere lo scalone.', '旧交易所里保存着西属美洲的档案，进去看看它的楼梯。', 'Dawna giełda kryje dokumenty hiszpańskiej Ameryki. Wejdź, by zobaczyć klatkę schodową.', 'A antiga bolsa de comércio guarda os documentos da América espanhola. Entre para ver a escadaria.'),
  },
  santacruz: {
    id: 'santacruz', coords: [37.38484, -5.99059], minutes: 60, guide: '08', visitId: 'santa_cruz',
    title: T('Barrio de Santa Cruz', 'Santa Cruz quarter', 'Quartier de Santa Cruz', 'Viertel Santa Cruz', 'Quartiere di Santa Cruz', '圣十字街区', 'Dzielnica Santa Cruz', 'Bairro de Santa Cruz'),
    text: T('Callejones, plazas con naranjos y la plaza de Doña Elvira: piérdete sin prisa.', 'Lanes, squares with orange trees and Plaza de Doña Elvira: get lost slowly.', 'Ruelles, places plantées d’orangers et la place Doña Elvira : perdez-vous sans hâte.', 'Gassen, Plätze mit Orangenbäumen und die Plaza de Doña Elvira: lass dich treiben.', 'Vicoli, piazzette con aranci e la plaza de Doña Elvira: perditi con calma.', '小巷、种着橙树的广场和 Doña Elvira 广场：慢慢迷路吧。', 'Uliczki, place z drzewami pomarańczowymi i Plaza de Doña Elvira: zgub się powoli.', 'Vielas, praças com laranjeiras e a Plaza de Doña Elvira: perca-se devagar.'),
  },
  venerables: {
    id: 'venerables', coords: [37.38524, -5.99033], minutes: 45,
    title: T('Hospital de los Venerables', 'Hospital de los Venerables', 'Hospital de los Venerables', 'Hospital de los Venerables', 'Hospital de los Venerables', '可敬司铎医院', 'Hospital de los Venerables', 'Hospital de los Venerables'),
    text: T('Joya barroca en pleno Santa Cruz, con pintura de Velázquez y Murillo.', 'A Baroque gem in the heart of Santa Cruz, with paintings by Velázquez and Murillo.', 'Joyau baroque au cœur de Santa Cruz, avec des toiles de Velázquez et Murillo.', 'Barockjuwel mitten in Santa Cruz, mit Gemälden von Velázquez und Murillo.', 'Gioiello barocco nel cuore di Santa Cruz, con dipinti di Velázquez e Murillo.', '圣十字街区中心的巴洛克瑰宝，藏有委拉斯开兹和穆里罗的画作。', 'Barokowa perła w sercu Santa Cruz, z obrazami Velázqueza i Murilla.', 'Uma joia barroca no coração de Santa Cruz, com pinturas de Velázquez e Murillo.'),
  },
  murillo: {
    id: 'murillo', coords: [37.38368, -5.98783], minutes: 30,
    title: T('Jardines de Murillo', 'Murillo Gardens', 'Jardins de Murillo', 'Murillo-Gärten', 'Giardini di Murillo', '穆里罗花园', 'Ogrody Murillo', 'Jardins de Murillo'),
    text: T('Paseo a la sombra junto a la muralla del Alcázar, con el monumento a Colón.', 'A shady stroll beside the Alcázar wall, with the Columbus monument.', 'Promenade à l’ombre le long du mur de l’Alcázar, avec le monument à Colomb.', 'Schattiger Spaziergang an der Alcázar-Mauer, mit dem Kolumbus-Denkmal.', 'Passeggiata all’ombra lungo le mura dell’Alcázar, con il monumento a Colombo.', '沿着王宫城墙在树荫下散步，还能看到哥伦布纪念碑。', 'Zacieniony spacer wzdłuż muru Alcázaru, z pomnikiem Kolumba.', 'Um passeio à sombra junto à muralha do Alcázar, com o monumento a Colombo.'),
  },
  plazaespana: {
    id: 'plazaespana', coords: [37.37690, -5.98565], minutes: 120, guide: '03', visitId: 'maria_luisa',
    title: T('Plaza de España y Parque de María Luisa', 'Plaza de España and María Luisa Park', 'Plaza de España et parc de María Luisa', 'Plaza de España und Parque de María Luisa', 'Plaza de España e Parco di María Luisa', '西班牙广场与 María Luisa 公园', 'Plaza de España i Park Marii Luizy', 'Plaza de España e Parque de María Luisa'),
    text: T('Busca la provincia de tu interés en los bancos de cerámica y pasea por el parque.', 'Find your favourite province on the ceramic benches and stroll through the park.', 'Cherchez votre province préférée sur les bancs de céramique et flânez dans le parc.', 'Such deine Lieblingsprovinz auf den Keramikbänken und bummle durch den Park.', 'Cerca la tua provincia preferita sulle panchine di ceramica e passeggia nel parco.', '在瓷砖长椅上找找你感兴趣的省份，再去公园里散散步。', 'Znajdź swoją ulubioną prowincję na ceramicznych ławkach i przespaceruj się po parku.', 'Encontre a sua província favorita nos bancos de cerâmica e passeie pelo parque.'),
  },
  torreoro: {
    id: 'torreoro', coords: [37.38240, -5.99632], minutes: 45, guide: '10', visitId: 'torre_oro',
    title: T('Torre del Oro y el río', 'Torre del Oro and the river', 'Torre del Oro et le fleuve', 'Torre del Oro und der Fluss', 'Torre del Oro e il fiume', '黄金塔与河畔', 'Torre del Oro i rzeka', 'Torre del Oro e o rio'),
    text: T('La torre almohade que vigilaba el puerto; paseo por la orilla del Guadalquivir.', 'The Almohad tower that guarded the port; a walk along the Guadalquivir.', 'La tour almohade qui surveillait le port ; balade au bord du Guadalquivir.', 'Der almohadische Turm, der den Hafen bewachte; Spaziergang am Guadalquivir.', 'La torre almohade che sorvegliava il porto; passeggiata lungo il Guadalquivir.', '守卫港口的阿尔摩哈德塔楼；沿瓜达尔基维尔河散步。', 'Almohadzka wieża, która strzegła portu; spacer wzdłuż Gwadalkiwiru.', 'A torre almóada que guardava o porto; um passeio junto ao Guadalquivir.'),
  },
  caridad: {
    id: 'caridad', coords: [37.38408, -5.99523], minutes: 45,
    title: T('Hospital de la Caridad', 'Hospital de la Caridad', 'Hospital de la Caridad', 'Hospital de la Caridad', 'Hospital de la Caridad', '慈善医院', 'Hospital de la Caridad', 'Hospital de la Caridad'),
    text: T('Su iglesia reúne grandes obras de Murillo y Valdés Leal.', 'Its church holds major works by Murillo and Valdés Leal.', 'Son église réunit de grandes œuvres de Murillo et Valdés Leal.', 'Ihre Kirche birgt bedeutende Werke von Murillo und Valdés Leal.', 'La sua chiesa custodisce grandi opere di Murillo e Valdés Leal.', '其教堂内收藏有穆里罗和巴尔德斯·莱亚尔的重要作品。', 'Jego kościół kryje ważne dzieła Murilla i Valdésa Leala.', 'A sua igreja guarda obras importantes de Murillo e Valdés Leal.'),
  },
  maestranza: {
    id: 'maestranza', coords: [37.38596, -5.99842], minutes: 45,
    title: T('Plaza de toros de la Maestranza', 'Maestranza bullring', 'Arènes de la Maestranza', 'Stierkampfarena Maestranza', 'Arena della Maestranza', '皇家骑士团斗牛场', 'Arena corridy Maestranza', 'Praça de touros da Maestranza'),
    text: T('Visita guiada a una de las plazas más antiguas y su museo.', 'Guided visit to one of the oldest bullrings and its museum.', 'Visite guidée de l’une des plus anciennes arènes et de son musée.', 'Führung durch eine der ältesten Arenen und ihr Museum.', 'Visita guidata a una delle arene più antiche e al suo museo.', '参观最古老的斗牛场之一及其博物馆（导览）。', 'Zwiedzanie z przewodnikiem jednej z najstarszych aren i jej muzeum.', 'Visita guiada a uma das praças de touros mais antigas e ao seu museu.'),
  },
  triana: {
    id: 'triana', coords: [37.38540, -6.00307], minutes: 45, guide: '09', visitId: 'triana',
    title: T('Puente de Triana y el Altozano', 'Triana Bridge and the Altozano', 'Pont de Triana et l’Altozano', 'Triana-Brücke und Altozano', 'Ponte di Triana e l’Altozano', 'Triana 桥与 Altozano 广场', 'Most Triana i Altozano', 'Ponte de Triana e o Altozano'),
    text: T('Cruza el puente de hierro y entra en Triana por su plaza más popular.', 'Cross the iron bridge and enter Triana through its liveliest square.', 'Traversez le pont de fer et entrez dans Triana par sa place la plus animée.', 'Überquere die Eisenbrücke und betritt Triana über seinen lebhaftesten Platz.', 'Attraversa il ponte di ferro ed entra a Triana dalla sua piazza più vivace.', '走过铁桥，从最热闹的广场进入 Triana。', 'Przejdź żelaznym mostem i wejdź do Triany przez jej najbardziej gwarny plac.', 'Atravesse a ponte de ferro e entre em Triana pela sua praça mais animada.'),
  },
  betis: {
    id: 'betis', coords: [37.38330, -5.99969], minutes: 45,
    title: T('Calle Betis al atardecer', 'Calle Betis at sunset', 'Calle Betis au coucher du soleil', 'Calle Betis bei Sonnenuntergang', 'Calle Betis al tramonto', '日落时的 Betis 街', 'Ulica Betis o zachodzie słońca', 'Rua Betis ao pôr do sol'),
    text: T('La mejor vista de la Torre del Oro y la Giralda con el sol cayendo.', 'The best view of the Torre del Oro and the Giralda as the sun goes down.', 'La plus belle vue sur la Torre del Oro et la Giralda au soleil couchant.', 'Der schönste Blick auf Torre del Oro und Giralda im Abendlicht.', 'La vista più bella sulla Torre del Oro e la Giralda al calar del sole.', '夕阳下欣赏黄金塔和 Giralda 塔的最佳位置。', 'Najlepszy widok na Torre del Oro i Giraldę, gdy zachodzi słońce.', 'A melhor vista da Torre del Oro e da Giralda quando o sol se põe.'),
  },
  mercadotriana: {
    id: 'mercadotriana', coords: [37.38575, -6.00355], minutes: 45,
    title: T('Mercado de Triana', 'Triana Market', 'Marché de Triana', 'Markt von Triana', 'Mercato di Triana', 'Triana 市场', 'Targ Triana', 'Mercado de Triana'),
    text: T('Puestos de barrio y barras para picar algo, sobre las ruinas del castillo.', 'Local stalls and counters for a bite, built over the castle ruins.', 'Étals de quartier et comptoirs pour grignoter, sur les ruines du château.', 'Marktstände und Theken für einen Happen, über den Ruinen der Burg.', 'Banchi di quartiere e banconi per uno spuntino, sulle rovine del castello.', '建在城堡遗址上的街坊市场，可以在吧台吃点东西。', 'Lokalne stoiska i lady na przekąskę, zbudowane na ruinach zamku.', 'Bancas locais e balcões para petiscar, construídos sobre as ruínas do castelo.'),
  },
  sanjorge: {
    id: 'sanjorge', coords: [37.38572, -6.00317], minutes: 45,
    title: T('Castillo de San Jorge', 'San Jorge Castle', 'Château de San Jorge', 'Burg San Jorge', 'Castello di San Jorge', '圣乔治城堡', 'Zamek San Jorge', 'Castelo de San Jorge'),
    text: T('Centro de interpretación sobre la Inquisición, bajo el mercado.', 'Interpretation centre on the Inquisition, beneath the market.', 'Centre d’interprétation sur l’Inquisition, sous le marché.', 'Ausstellung zur Inquisition, unter dem Markt.', 'Centro di interpretazione sull’Inquisizione, sotto il mercato.', '位于市场下方的宗教裁判所历史展示中心。', 'Centrum interpretacji o inkwizycji, pod halą targową.', 'Centro de interpretação sobre a Inquisição, debaixo do mercado.'),
  },
  ceramica: {
    id: 'ceramica', coords: [37.38555, -6.00465], minutes: 60,
    title: T('Centro Cerámica Triana', 'Triana Ceramics Centre', 'Centre de la céramique de Triana', 'Keramikzentrum Triana', 'Centro della Ceramica di Triana', 'Triana 陶瓷中心', 'Centrum Ceramiki Triana', 'Centro de Cerâmica de Triana'),
    text: T('Antigua fábrica con hornos: la historia del barro trianero y sus azulejos.', 'A former factory with kilns: the story of Triana clay and tiles.', 'Ancienne fabrique avec fours : l’histoire de l’argile et des azulejos de Triana.', 'Ehemalige Fabrik mit Brennöfen: die Geschichte des Tons und der Fliesen von Triana.', 'Antica fabbrica con forni: la storia dell’argilla e degli azulejos di Triana.', '保留窑炉的老工厂：讲述 Triana 黏土和瓷砖的故事。', 'Dawna fabryka z piecami: historia gliny i kafli z Triany.', 'Uma antiga fábrica com fornos: a história do barro e dos azulejos de Triana.'),
  },
  santaana: {
    id: 'santaana', coords: [37.38345, -6.00010], minutes: 30,
    title: T('Iglesia de Santa Ana', 'Church of Santa Ana', 'Église Santa Ana', 'Kirche Santa Ana', 'Chiesa di Santa Ana', '圣安娜教堂', 'Kościół Santa Ana', 'Igreja de Santa Ana'),
    text: T('La «catedral de Triana», el templo más antiguo de la ciudad tras la conquista.', 'The “cathedral of Triana”, the city’s oldest church after the conquest.', 'La « cathédrale de Triana », la plus ancienne église de la ville après la conquête.', 'Die „Kathedrale von Triana“, die älteste Kirche der Stadt nach der Rückeroberung.', 'La «cattedrale di Triana», la chiesa più antica della città dopo la conquista.', '被称为“Triana 大教堂”，是收复后城中最古老的教堂。', '„Katedra Triany”, najstarszy kościół miasta po rekonkwiście.', 'A “catedral de Triana”, a igreja mais antiga da cidade depois da conquista.'),
  },
  barco: {
    id: 'barco', coords: [37.38260, -5.99680], minutes: 60,
    title: T('Paseo en barco por el Guadalquivir', 'Boat trip on the Guadalquivir', 'Promenade en bateau sur le Guadalquivir', 'Bootsfahrt auf dem Guadalquivir', 'Giro in barca sul Guadalquivir', '瓜达尔基维尔河游船', 'Rejs po Gwadalkiwirze', 'Passeio de barco pelo Guadalquivir'),
    text: T('Salen junto a la Torre del Oro: Sevilla vista desde el río.', 'Boats leave beside the Torre del Oro: Seville seen from the river.', 'Départ près de la Torre del Oro : Séville vue du fleuve.', 'Abfahrt an der Torre del Oro: Sevilla vom Fluss aus.', 'Partenza accanto alla Torre del Oro: Siviglia vista dal fiume.', '在黄金塔旁登船，从河上欣赏塞维利亚。', 'Statki odpływają obok Torre del Oro: Sewilla widziana z rzeki.', 'Os barcos saem junto à Torre del Oro: Sevilha vista do rio.'),
  },
  flamenco: {
    id: 'flamenco', coords: [37.38895, -5.99113], minutes: 90, visitId: 'baile_flamenco',
    title: T('Museo del Baile Flamenco y espectáculo', 'Flamenco Dance Museum and show', 'Musée de la danse flamenca et spectacle', 'Flamenco-Museum und Show', 'Museo del Ballo Flamenco e spettacolo', '弗拉门戈舞蹈博物馆与演出', 'Muzeum Tańca Flamenco i spektakl', 'Museu do Baile Flamenco e espetáculo'),
    text: T('Entiende el flamenco y quédate a uno de sus espectáculos de tarde.', 'Understand flamenco and stay for one of its evening shows.', 'Comprenez le flamenco et restez pour un spectacle en soirée.', 'Lerne den Flamenco kennen und bleib für eine Abendshow.', 'Scopri il flamenco e resta per uno spettacolo serale.', '了解弗拉门戈，再留下来看一场傍晚演出。', 'Zrozum flamenco i zostań na jednym z wieczornych spektakli.', 'Entenda o flamenco e fique para um dos seus espetáculos à noite.'),
  },
  salvador: {
    id: 'salvador', coords: [37.39007, -5.99269], minutes: 45, guide: '06',
    title: T('Iglesia del Salvador', 'Church of El Salvador', 'Église du Salvador', 'Kirche El Salvador', 'Chiesa del Salvador', '萨尔瓦多教堂', 'Kościół El Salvador', 'Igreja do Salvador'),
    text: T('Retablos dorados espectaculares en la segunda iglesia de la ciudad.', 'Spectacular golden altarpieces in the city’s second church.', 'Retables dorés spectaculaires dans la deuxième église de la ville.', 'Spektakuläre vergoldete Altäre in der zweitwichtigsten Kirche der Stadt.', 'Retabli dorati spettacolari nella seconda chiesa della città.', '城中第二大教堂，镀金祭坛画令人惊叹。', 'Spektakularne złocone ołtarze w drugim co do wielkości kościele miasta.', 'Retábulos dourados espetaculares na segunda igreja da cidade.'),
  },
  pilatos: {
    id: 'pilatos', coords: [37.39024, -5.98725], minutes: 75, guide: '04',
    title: T('Casa de Pilatos', 'Casa de Pilatos', 'Casa de Pilatos', 'Casa de Pilatos', 'Casa de Pilatos', '彼拉多宫', 'Casa de Pilatos', 'Casa de Pilatos'),
    text: T('Palacio de patios mudéjares, azulejos y esculturas clásicas.', 'A palace of Mudéjar courtyards, tiles and classical sculpture.', 'Palais aux patios mudéjars, azulejos et sculptures antiques.', 'Palast mit Mudéjar-Höfen, Azulejos und antiken Skulpturen.', 'Palazzo di patii mudéjar, azulejos e sculture classiche.', '拥有穆德哈尔庭院、瓷砖和古典雕塑的宫殿。', 'Pałac z dziedzińcami w stylu mudéjar, kaflami i rzeźbą klasyczną.', 'Um palácio de pátios mudéjares, azulejos e escultura clássica.'),
  },
  sanbartolome: {
    id: 'sanbartolome', coords: [37.38758, -5.98654], minutes: 45, guide: '14',
    title: T('San Bartolomé y la antigua Judería', 'San Bartolomé and the old Jewish quarter', 'San Bartolomé et l’ancienne Judería', 'San Bartolomé und das alte jüdische Viertel', 'San Bartolomé e l’antica Judería', 'San Bartolomé 与旧犹太街区', 'San Bartolomé i dawna dzielnica żydowska', 'San Bartolomé e a antiga judiaria'),
    text: T('Calles tranquilas, la iglesia de San Bartolomé y la memoria de la judería.', 'Quiet streets, the church of San Bartolomé and the memory of the Jewish quarter.', 'Rues calmes, l’église San Bartolomé et la mémoire de la juiverie.', 'Ruhige Straßen, die Kirche San Bartolomé und die Erinnerung an die Judería.', 'Strade tranquille, la chiesa di San Bartolomé e la memoria della judería.', '安静的街道、圣巴托洛梅教堂和犹太区的记忆。', 'Spokojne uliczki, kościół San Bartolomé i pamięć o dzielnicy żydowskiej.', 'Ruas tranquilas, a igreja de San Bartolomé e a memória da judiaria.'),
  },
  duenas: {
    id: 'duenas', coords: [37.39538, -5.98941], minutes: 60, guide: '05',
    title: T('Palacio de las Dueñas', 'Palacio de las Dueñas', 'Palais de las Dueñas', 'Palacio de las Dueñas', 'Palazzo di Las Dueñas', '杜埃尼亚斯宫', 'Pałac Dueñas', 'Palacio de las Dueñas'),
    text: T('El palacio de la Casa de Alba, con su patio, su jardín y el recuerdo de Machado.', 'The House of Alba’s palace, with its courtyard, garden and memories of Machado.', 'Le palais de la maison d’Albe, avec son patio, son jardin et le souvenir de Machado.', 'Der Palast des Hauses Alba mit Patio, Garten und der Erinnerung an Machado.', 'Il palazzo della Casa d’Alba, con patio, giardino e il ricordo di Machado.', '阿尔巴家族的宫殿，有庭院、花园和诗人马查多的记忆。', 'Pałac rodu Alba, z dziedzińcem, ogrodem i wspomnieniami o Machado.', 'O palácio da Casa de Alba, com o seu pátio, jardim e memórias de Machado.'),
  },
  setas: {
    id: 'setas', coords: [37.39312, -5.99185], minutes: 75, guide: '13', visitId: 'setas',
    title: T('Las Setas al atardecer', 'Las Setas at sunset', 'Las Setas au coucher du soleil', 'Las Setas bei Sonnenuntergang', 'Las Setas al tramonto', '日落时的 Las Setas', 'Las Setas o zachodzie słońca', 'As Setas ao pôr do sol'),
    text: T('Pasarela en lo alto con vistas de toda la ciudad; abajo, el Antiquarium romano.', 'A rooftop walkway with views over the whole city; below, the Roman Antiquarium.', 'Passerelle en hauteur avec vue sur toute la ville ; dessous, l’Antiquarium romain.', 'Ein Höhenweg mit Blick über die ganze Stadt; darunter das römische Antiquarium.', 'Passerella in quota con vista su tutta la città; sotto, l’Antiquarium romano.', '顶部步道可俯瞰全城；下方是罗马遗址博物馆。', 'Kładka na dachu z widokiem na całe miasto; poniżej rzymskie Antiquarium.', 'Uma passarela no topo com vista sobre toda a cidade; em baixo, o Antiquarium romano.'),
  },
  bellasartes: {
    id: 'bellasartes', coords: [37.39242, -6.00001], minutes: 120, guide: '07', visitId: 'bellas_artes', tip: MONDAY,
    title: T('Museo de Bellas Artes', 'Museum of Fine Arts', 'Musée des Beaux-Arts', 'Museum der Schönen Künste', 'Museo di Belle Arti', '美术博物馆', 'Muzeum Sztuk Pięknych', 'Museu de Belas Artes'),
    text: T('Murillo, Zurbarán y Valdés Leal en un antiguo convento con patios.', 'Murillo, Zurbarán and Valdés Leal in a former convent with courtyards.', 'Murillo, Zurbarán et Valdés Leal dans un ancien couvent à patios.', 'Murillo, Zurbarán und Valdés Leal in einem ehemaligen Kloster mit Innenhöfen.', 'Murillo, Zurbarán e Valdés Leal in un antico convento con patii.', '在带庭院的旧修道院里欣赏穆里罗、苏巴朗和巴尔德斯·莱亚尔。', 'Murillo, Zurbarán i Valdés Leal w dawnym klasztorze z dziedzińcami.', 'Murillo, Zurbarán e Valdés Leal num antigo convento com pátios.'),
  },
  sanlorenzo: {
    id: 'sanlorenzo', coords: [37.39718, -5.99615], minutes: 45, guide: '12',
    title: T('San Lorenzo y el Gran Poder', 'San Lorenzo and the Gran Poder', 'San Lorenzo et le Gran Poder', 'San Lorenzo und der Gran Poder', 'San Lorenzo e il Gran Poder', '圣洛伦索与 Gran Poder', 'San Lorenzo i Gran Poder', 'San Lorenzo e o Gran Poder'),
    text: T('Una plaza de barrio con dos templos muy queridos por los sevillanos.', 'A neighbourhood square with two churches dear to the people of Seville.', 'Une place de quartier avec deux églises chères aux Sévillans.', 'Ein Viertelplatz mit zwei Kirchen, die den Sevillanern sehr am Herzen liegen.', 'Una piazza di quartiere con due chiese molto amate dai sivigliani.', '街区广场上有两座深受塞维利亚人喜爱的教堂。', 'Osiedlowy plac z dwoma kościołami bliskimi sercom sewilczyków.', 'Uma praça de bairro com duas igrejas muito queridas dos sevilhanos.'),
  },
  macarena: {
    id: 'macarena', coords: [37.40235, -5.98945], minutes: 75, guide: '11', visitId: 'macarena',
    title: T('Murallas y Basílica de la Macarena', 'Macarena walls and Basilica', 'Remparts et basilique de la Macarena', 'Stadtmauer und Basilika der Macarena', 'Mura e Basilica della Macarena', 'Macarena 城墙与圣殿', 'Mury Macareny i bazylika', 'Muralhas e Basílica da Macarena'),
    text: T('El tramo de muralla mejor conservado y la Esperanza Macarena.', 'The best-preserved stretch of city wall and the Esperanza Macarena.', 'Le tronçon de rempart le mieux conservé et l’Esperanza Macarena.', 'Der am besten erhaltene Mauerabschnitt und die Esperanza Macarena.', 'Il tratto di mura meglio conservato e l’Esperanza Macarena.', '保存最完好的一段城墙，以及 Esperanza Macarena 圣像。', 'Najlepiej zachowany odcinek murów miejskich i Esperanza Macarena.', 'O troço de muralha mais bem conservado e a Esperanza Macarena.'),
  },
  alameda: {
    id: 'alameda', coords: [37.39888, -5.99374], minutes: 60,
    title: T('Alameda de Hércules', 'Alameda de Hércules', 'Alameda de Hércules', 'Alameda de Hércules', 'Alameda de Hércules', '赫拉克勒斯林荫广场', 'Alameda de Hércules', 'Alameda de Hércules'),
    text: T('El paseo más animado al caer la tarde: terrazas y columnas romanas.', 'The liveliest promenade in the evening: terraces and Roman columns.', 'La promenade la plus animée en soirée : terrasses et colonnes romaines.', 'Die lebhafteste Promenade am Abend: Terrassen und römische Säulen.', 'La passeggiata più vivace la sera: terrazze e colonne romane.', '傍晚最热闹的林荫道：露天座位和罗马石柱。', 'Najbardziej gwarny deptak wieczorem: ogródki i rzymskie kolumny.', 'O passeio mais animado à noite: esplanadas e colunas romanas.'),
  },
  plazaarmas: {
    id: 'plazaarmas', coords: [37.39185, -6.00392], minutes: 15,
    title: T('Estación de autobuses Plaza de Armas', 'Plaza de Armas bus station', 'Gare routière Plaza de Armas', 'Busbahnhof Plaza de Armas', 'Stazione degli autobus Plaza de Armas', 'Plaza de Armas 巴士站', 'Dworzec autobusowy Plaza de Armas', 'Rodoviária da Plaza de Armas'),
    text: T('Autobuses M-170A y M-170B hacia Santiponce (Itálica).', 'Buses M-170A and M-170B to Santiponce (Itálica).', 'Bus M-170A et M-170B vers Santiponce (Itálica).', 'Busse M-170A und M-170B nach Santiponce (Itálica).', 'Autobus M-170A e M-170B per Santiponce (Itálica).', '乘 M-170A 或 M-170B 路公交前往 Santiponce（Itálica）。', 'Autobusy M-170A i M-170B do Santiponce (Italica).', 'Ônibus M-170A e M-170B para Santiponce (Itálica).'),
  },
  italica: {
    id: 'italica', coords: [37.44190, -6.04532], minutes: 150, tip: MONDAY,
    title: T('Itálica, la ciudad romana', 'Itálica, the Roman city', 'Itálica, la cité romaine', 'Itálica, die Römerstadt', 'Itálica, la città romana', 'Itálica 罗马古城', 'Italica, rzymskie miasto', 'Itálica, a cidade romana'),
    text: T('Cuna de Trajano y Adriano: su gran anfiteatro y los mosaicos de sus casas.', 'Birthplace of Trajan and Hadrian: its great amphitheatre and house mosaics.', 'Berceau de Trajan et Hadrien : son grand amphithéâtre et ses mosaïques.', 'Geburtsort von Trajan und Hadrian: das große Amphitheater und die Mosaiken.', 'Patria di Traiano e Adriano: il grande anfiteatro e i mosaici delle case.', '图拉真和哈德良的故乡：宏伟的圆形剧场和住宅马赛克。', 'Miejsce urodzenia Trajana i Hadriana: wielki amfiteatr i mozaiki w domach.', 'Terra natal de Trajano e Adriano: o seu grande anfiteatro e os mosaicos das casas.'),
  },
  sierpes: {
    id: 'sierpes', coords: [37.39109, -5.99457], minutes: 90,
    title: T('Compras por Sierpes y Tetuán', 'Shopping on Sierpes and Tetuán', 'Shopping rue Sierpes et Tetuán', 'Einkaufen in Sierpes und Tetuán', 'Shopping in Sierpes e Tetuán', '在 Sierpes 街和 Tetuán 街购物', 'Zakupy na Sierpes i Tetuán', 'Compras na Sierpes e na Tetuán'),
    text: T('Las calles comerciales de siempre: abanicos, cerámica, moda y confiterías.', 'The classic shopping streets: fans, ceramics, fashion and pastry shops.', 'Les rues commerçantes de toujours : éventails, céramique, mode et pâtisseries.', 'Die klassischen Einkaufsstraßen: Fächer, Keramik, Mode und Konditoreien.', 'Le classiche vie dello shopping: ventagli, ceramica, moda e pasticcerie.', '传统商业街：扇子、陶瓷、时装和甜品店。', 'Klasyczne ulice handlowe: wachlarze, ceramika, moda i cukiernie.', 'As ruas comerciais clássicas: leques, cerâmica, moda e confeitarias.'),
  },
  alfalfa: {
    id: 'alfalfa', coords: [37.39037, -5.99076], minutes: 60,
    title: T('Tapeo por la Alfalfa', 'Tapas around the Alfalfa', 'Tapas autour de l’Alfalfa', 'Tapas rund um die Alfalfa', 'Tapas intorno all’Alfalfa', '在 Alfalfa 一带吃 tapas', 'Tapas w okolicy Alfalfy', 'Tapas pela Alfalfa'),
    text: T('Plazuelas y bares de toda la vida para despedir Sevilla.', 'Little squares and old-school bars to say goodbye to Seville.', 'Petites places et bars de toujours pour dire au revoir à Séville.', 'Kleine Plätze und traditionelle Bars zum Abschied von Sevilla.', 'Piazzette e bar di una volta per salutare Siviglia.', '在小广场和老酒吧里与塞维利亚告别。', 'Placyki i bary w starym stylu na pożegnanie z Sewillą.', 'Pracinhas e bares de sempre para se despedir de Sevilha.'),
  },
};

export type MealKind = 'breakfast' | 'lunch' | 'coffee' | 'dinner';

export type DayItem =
  | { time: string; kind: 'stop'; poi: string; transit?: 'bus' }
  | { time: string; kind: 'meal'; meal: MealKind; near: string | 'apt' };

export interface DayPlan { id: string; title: L6; intro: L6; items: DayItem[] }

const s = (time: string, poi: string, transit?: 'bus'): DayItem => ({ time, kind: 'stop', poi, transit });
const m = (time: string, meal: MealKind, near: string | 'apt'): DayItem => ({ time, kind: 'meal', meal, near });

export const DAYS: Record<string, DayPlan> = {
  essential: {
    id: 'essential',
    title: T('Lo imprescindible en un día', 'The essentials in one day', 'L’essentiel en une journée', 'Das Wichtigste an einem Tag', 'L’essenziale in un giorno', '一日精华游', 'Najważniejsze w jeden dzień', 'O essencial num dia'),
    intro: T('Catedral, Alcázar, Santa Cruz, Plaza de España y atardecer en el río.', 'Cathedral, Alcázar, Santa Cruz, Plaza de España and sunset by the river.', 'Cathédrale, Alcázar, Santa Cruz, Plaza de España et coucher de soleil sur le fleuve.', 'Kathedrale, Alcázar, Santa Cruz, Plaza de España und Sonnenuntergang am Fluss.', 'Cattedrale, Alcázar, Santa Cruz, Plaza de España e tramonto sul fiume.', '大教堂、王宫、圣十字街区、西班牙广场，以及河畔日落。', 'Katedra, Alcázar, Santa Cruz, Plaza de España i zachód słońca nad rzeką.', 'Catedral, Alcázar, Santa Cruz, Plaza de España e pôr do sol junto ao rio.'),
    items: [m('09:00', 'breakfast', 'apt'), s('09:30', 'alcazar'), s('12:15', 'catedral'), m('14:00', 'lunch', 'santacruz'), s('15:30', 'santacruz'), m('16:30', 'coffee', 'murillo'), s('17:15', 'plazaespana'), s('19:00', 'torreoro'), s('19:45', 'triana'), m('21:00', 'dinner', 'triana')],
  },
  monumental: {
    id: 'monumental',
    title: T('El corazón monumental', 'The monumental heart', 'Le cœur monumental', 'Das monumentale Herz', 'Il cuore monumentale', '古迹核心区', 'Zabytkowe serce', 'O coração monumental'),
    intro: T('El Alcázar a primera hora, la Catedral y el barrio de Santa Cruz a tu ritmo.', 'The Alcázar first thing, then the Cathedral and Santa Cruz at your own pace.', 'L’Alcázar à l’ouverture, puis la Cathédrale et Santa Cruz à votre rythme.', 'Früh in den Alcázar, dann Kathedrale und Santa Cruz in deinem Tempo.', 'L’Alcázar di prima mattina, poi la Cattedrale e Santa Cruz con calma.', '一早参观王宫，再按自己的节奏游览大教堂和圣十字街区。', 'Z samego rana Alcázar, potem katedra i Santa Cruz we własnym tempie.', 'O Alcázar logo de manhã, depois a Catedral e Santa Cruz com calma.'),
    items: [m('09:00', 'breakfast', 'apt'), s('09:30', 'alcazar'), s('12:15', 'archivo'), s('13:00', 'catedral'), m('14:45', 'lunch', 'catedral'), s('16:45', 'santacruz'), m('17:45', 'coffee', 'santacruz'), s('18:30', 'murillo'), m('21:00', 'dinner', 'apt')],
  },
  river: {
    id: 'river',
    title: T('Plaza de España y el río', 'Plaza de España and the river', 'Plaza de España et le fleuve', 'Plaza de España und der Fluss', 'Plaza de España e il fiume', '西班牙广场与河畔', 'Plaza de España i rzeka', 'Plaza de España e o rio'),
    intro: T('Parque, Torre del Oro, el Arenal y el atardecer desde Triana.', 'The park, Torre del Oro, El Arenal and sunset from Triana.', 'Le parc, la Torre del Oro, l’Arenal et le coucher de soleil depuis Triana.', 'Park, Torre del Oro, El Arenal und Sonnenuntergang von Triana aus.', 'Il parco, la Torre del Oro, l’Arenal e il tramonto da Triana.', '公园、黄金塔、El Arenal，以及在 Triana 看日落。', 'Park, Torre del Oro, El Arenal i zachód słońca z Triany.', 'O parque, a Torre del Oro, o Arenal e o pôr do sol em Triana.'),
    items: [m('09:30', 'breakfast', 'apt'), s('10:15', 'plazaespana'), s('12:30', 'torreoro'), s('13:15', 'caridad'), m('14:15', 'lunch', 'caridad'), s('16:30', 'maestranza'), m('17:30', 'coffee', 'maestranza'), s('18:30', 'triana'), s('19:30', 'betis'), m('21:00', 'dinner', 'betis')],
  },
  palaces: {
    id: 'palaces',
    title: T('Palacios, Judería y Las Setas', 'Palaces, Jewish quarter and Las Setas', 'Palais, Judería et Las Setas', 'Paläste, Judería und Las Setas', 'Palazzi, Judería e Las Setas', '宫殿、犹太街区与 Las Setas', 'Pałace, dzielnica żydowska i Las Setas', 'Palácios, judiaria e as Setas'),
    intro: T('Casas-palacio, el barrio de San Bartolomé y las vistas de Las Setas.', 'Palace-houses, the San Bartolomé quarter and the views from Las Setas.', 'Maisons-palais, le quartier de San Bartolomé et la vue depuis Las Setas.', 'Palasthäuser, das Viertel San Bartolomé und der Blick von Las Setas.', 'Case-palazzo, il quartiere di San Bartolomé e la vista da Las Setas.', '宅邸宫殿、San Bartolomé 街区，以及 Las Setas 的景色。', 'Pałace-domy, dzielnica San Bartolomé i widoki z Las Setas.', 'Casas-palácio, o bairro de San Bartolomé e as vistas das Setas.'),
    items: [m('09:00', 'breakfast', 'apt'), s('10:15', 'salvador'), s('11:00', 'pilatos'), s('12:30', 'sanbartolome'), m('14:00', 'lunch', 'alfalfa'), s('16:30', 'duenas'), m('17:45', 'coffee', 'duenas'), s('18:45', 'setas'), m('21:00', 'dinner', 'setas')],
  },
  north: {
    id: 'north',
    title: T('Arte, San Lorenzo y la Macarena', 'Art, San Lorenzo and La Macarena', 'Art, San Lorenzo et la Macarena', 'Kunst, San Lorenzo und La Macarena', 'Arte, San Lorenzo e la Macarena', '艺术、圣洛伦索与 Macarena', 'Sztuka, San Lorenzo i La Macarena', 'Arte, San Lorenzo e a Macarena'),
    intro: T('El museo de pintura, los barrios del norte y la Alameda de noche.', 'The painting museum, the northern neighbourhoods and the Alameda at night.', 'Le musée de peinture, les quartiers du nord et l’Alameda le soir.', 'Das Gemäldemuseum, die nördlichen Viertel und die Alameda am Abend.', 'Il museo di pittura, i quartieri del nord e l’Alameda di sera.', '绘画博物馆、北部街区和夜晚的林荫广场。', 'Muzeum malarstwa, północne dzielnice i Alameda nocą.', 'O museu de pintura, os bairros do norte e a Alameda à noite.'),
    items: [m('09:30', 'breakfast', 'apt'), s('10:15', 'bellasartes'), s('12:30', 'sanlorenzo'), m('13:45', 'lunch', 'alameda'), s('17:00', 'macarena'), m('18:15', 'coffee', 'macarena'), s('19:00', 'alameda'), m('21:00', 'dinner', 'alameda')],
  },
  triana: {
    id: 'triana',
    title: T('Triana a fondo y el río', 'Triana in depth and the river', 'Triana en profondeur et le fleuve', 'Triana ausführlich und der Fluss', 'Triana a fondo e il fiume', '深度游 Triana 与河上风光', 'Triana dogłębnie i rzeka', 'Triana a fundo e o rio'),
    intro: T('Mercado, cerámica y Santa Ana; por la tarde, barco y flamenco.', 'Market, ceramics and Santa Ana; in the afternoon, a boat trip and flamenco.', 'Marché, céramique et Santa Ana ; l’après-midi, bateau et flamenco.', 'Markt, Keramik und Santa Ana; nachmittags Bootsfahrt und Flamenco.', 'Mercato, ceramica e Santa Ana; il pomeriggio, barca e flamenco.', '市场、陶瓷和圣安娜教堂；下午乘船游河，再看弗拉门戈。', 'Targ, ceramika i Santa Ana; po południu rejs statkiem i flamenco.', 'Mercado, cerâmica e Santa Ana; à tarde, passeio de barco e flamenco.'),
    items: [m('09:30', 'breakfast', 'apt'), s('10:30', 'mercadotriana'), s('11:30', 'ceramica'), s('12:45', 'santaana'), m('14:00', 'lunch', 'santaana'), s('16:30', 'barco'), m('18:00', 'coffee', 'barco'), s('19:00', 'flamenco'), m('21:30', 'dinner', 'flamenco')],
  },
  italica: {
    id: 'italica',
    title: T('Itálica romana y la Sevilla de compras', 'Roman Itálica and shopping Seville', 'Itálica romaine et la Séville du shopping', 'Römisches Itálica und Einkaufsbummel', 'Itálica romana e la Siviglia dello shopping', '罗马古城 Itálica 与购物之城', 'Rzymska Italica i Sewilla na zakupy', 'Itálica romana e a Sevilha das compras'),
    intro: T('Media mañana en la ciudad romana (autobús) y tarde de compras y tapas.', 'A morning at the Roman city (by bus), then shopping and tapas.', 'Une matinée dans la cité romaine (en bus), puis shopping et tapas.', 'Vormittags in die Römerstadt (mit dem Bus), danach Einkaufen und Tapas.', 'Mattinata nella città romana (in autobus), poi shopping e tapas.', '上午乘巴士去罗马古城，下午购物、吃 tapas。', 'Poranek w rzymskim mieście (autobusem), potem zakupy i tapas.', 'Uma manhã na cidade romana (de ônibus), depois compras e tapas.'),
    items: [m('08:30', 'breakfast', 'apt'), s('09:15', 'plazaarmas'), s('10:00', 'italica', 'bus'), s('13:15', 'plazaarmas', 'bus'), m('14:15', 'lunch', 'sierpes'), s('16:45', 'sierpes'), m('18:30', 'coffee', 'sierpes'), s('19:30', 'alfalfa'), m('21:00', 'dinner', 'alfalfa')],
  },
};

/** Los domingos la Catedral abre a las 14:30: esos días va por la tarde. */
export const SUNDAY_ITEMS: Record<string, DayItem[]> = {
  essential: [m('09:00', 'breakfast', 'apt'), s('09:30', 'alcazar'), s('12:15', 'santacruz'), m('13:30', 'lunch', 'santacruz'), s('14:45', 'catedral'), m('16:30', 'coffee', 'murillo'), s('17:15', 'plazaespana'), s('19:00', 'torreoro'), s('19:45', 'triana'), m('21:00', 'dinner', 'triana')],
  monumental: [m('09:00', 'breakfast', 'apt'), s('09:30', 'alcazar'), s('12:15', 'archivo'), m('13:30', 'lunch', 'catedral'), s('15:00', 'catedral'), s('16:45', 'santacruz'), m('17:45', 'coffee', 'santacruz'), s('18:30', 'murillo'), m('21:00', 'dinner', 'apt')],
};

// Plan por número de días: cada día ocupa una zona distinta para no repetir caminatas.
export const PLANS: Record<number, string[]> = {
  1: ['essential'],
  2: ['monumental', 'river'],
  3: ['monumental', 'river', 'palaces'],
  4: ['monumental', 'river', 'palaces', 'north'],
  5: ['monumental', 'river', 'palaces', 'north', 'triana'],
  6: ['monumental', 'river', 'palaces', 'north', 'triana', 'italica'],
};

export interface ItineraryUI {
  tab: string; title: string; intro: string; howMany: string; days: (n: number) => string; day: (n: number) => string;
  start: string; back: string; walk: string; total: string; bus: string; atPlace: string;
  meals: Record<MealKind, string>; alternatives: string; openRoute: string; listen: string; seeVisit: string;
  orientative: string; mapRoute: string; hideMap: string; now: string; nowIntro: string; nearMe: string; nearApt: string;
  nothingNow: string; confirmHours: string; minWalk: (n: number) => string; directions: string;
}

export const ITINERARY_UI: Record<Language, ItineraryUI> = {
  es: {
    tab: 'Itinerarios', title: 'Itinerarios por Sevilla', intro: 'Rutas a pie pensadas para salir y volver a tu apartamento, con sitios para comer en cada momento del día.',
    howMany: '¿Cuántos días tienes para visitar Sevilla?', days: (n) => (n === 1 ? '1 día' : `${n} días`), day: (n) => `Día ${n}`,
    start: 'Salida del apartamento', back: 'Vuelta al apartamento', walk: 'a pie', total: 'Caminarás unos', bus: 'en autobús', atPlace: 'Tiempo recomendado',
    meals: { breakfast: 'Desayuno', lunch: 'Almuerzo', coffee: 'Café y merienda', dinner: 'Cena' },
    alternatives: 'Otras opciones cerca', openRoute: 'Abrir el recorrido en Google Maps', listen: 'Escuchar audioguía', seeVisit: 'Ver ficha',
    orientative: 'Las horas son orientativas. Consulta horarios y precios en las fichas de «Visitas» antes de ir.',
    mapRoute: 'Ver mapa del recorrido', hideMap: 'Ocultar mapa', now: '¿Dónde comer ahora?', nowIntro: 'Sitios recomendados para esta hora, ordenados por cercanía.',
    nearMe: 'Cerca de mí', nearApt: 'Cerca del apartamento', nothingNow: 'A estas horas casi todo está cerrado. Mañana desde las 8:00, desayunos.', confirmHours: 'Confirma el horario en Google Maps antes de ir.',
    minWalk: (n) => `${n} min a pie`, directions: 'Cómo llegar',
  },
  en: {
    tab: 'Itineraries', title: 'Seville itineraries', intro: 'Walking routes that start and end at your apartment, with places to eat at every time of day.',
    howMany: 'How many days do you have in Seville?', days: (n) => (n === 1 ? '1 day' : `${n} days`), day: (n) => `Day ${n}`,
    start: 'Leave the apartment', back: 'Back to the apartment', walk: 'walk', total: 'You will walk about', bus: 'by bus', atPlace: 'Suggested time',
    meals: { breakfast: 'Breakfast', lunch: 'Lunch', coffee: 'Coffee break', dinner: 'Dinner' },
    alternatives: 'Other options nearby', openRoute: 'Open the route in Google Maps', listen: 'Listen to the audio guide', seeVisit: 'View card',
    orientative: 'Times are approximate. Check opening hours and prices on the “Visits” cards before you go.',
    mapRoute: 'Show route map', hideMap: 'Hide map', now: 'Where to eat now?', nowIntro: 'Places recommended for this time of day, closest first.',
    nearMe: 'Near me', nearApt: 'Near the apartment', nothingNow: 'Almost everything is closed at this hour. Breakfast from 8:00 tomorrow.', confirmHours: 'Check opening hours on Google Maps before you go.',
    minWalk: (n) => `${n} min walk`, directions: 'Directions',
  },
  fr: {
    tab: 'Itinéraires', title: 'Itinéraires à Séville', intro: 'Des parcours à pied qui partent et reviennent à votre appartement, avec où manger à chaque moment de la journée.',
    howMany: 'Combien de jours avez-vous à Séville ?', days: (n) => (n === 1 ? '1 jour' : `${n} jours`), day: (n) => `Jour ${n}`,
    start: 'Départ de l’appartement', back: 'Retour à l’appartement', walk: 'à pied', total: 'Vous marcherez environ', bus: 'en bus', atPlace: 'Temps conseillé',
    meals: { breakfast: 'Petit-déjeuner', lunch: 'Déjeuner', coffee: 'Pause café', dinner: 'Dîner' },
    alternatives: 'Autres adresses proches', openRoute: 'Ouvrir le parcours dans Google Maps', listen: 'Écouter l’audioguide', seeVisit: 'Voir la fiche',
    orientative: 'Les horaires sont indicatifs. Vérifiez horaires et prix dans les fiches « Visites » avant d’y aller.',
    mapRoute: 'Voir la carte du parcours', hideMap: 'Masquer la carte', now: 'Où manger maintenant ?', nowIntro: 'Adresses conseillées pour cette heure, les plus proches d’abord.',
    nearMe: 'Près de moi', nearApt: 'Près de l’appartement', nothingNow: 'À cette heure presque tout est fermé. Petit-déjeuner dès 8h demain.', confirmHours: 'Vérifiez les horaires sur Google Maps avant d’y aller.',
    minWalk: (n) => `${n} min à pied`, directions: 'Itinéraire',
  },
  de: {
    tab: 'Routen', title: 'Routen durch Sevilla', intro: 'Spaziergänge ab und bis zu deinem Apartment, mit Lokalen für jede Tageszeit.',
    howMany: 'Wie viele Tage hast du in Sevilla?', days: (n) => (n === 1 ? '1 Tag' : `${n} Tage`), day: (n) => `Tag ${n}`,
    start: 'Start am Apartment', back: 'Zurück zum Apartment', walk: 'zu Fuß', total: 'Du läufst etwa', bus: 'mit dem Bus', atPlace: 'Empfohlene Zeit',
    meals: { breakfast: 'Frühstück', lunch: 'Mittagessen', coffee: 'Kaffeepause', dinner: 'Abendessen' },
    alternatives: 'Weitere Lokale in der Nähe', openRoute: 'Route in Google Maps öffnen', listen: 'Audioguide anhören', seeVisit: 'Details ansehen',
    orientative: 'Die Uhrzeiten sind Richtwerte. Prüfe Öffnungszeiten und Preise in den „Besuchen“-Karten.',
    mapRoute: 'Routenkarte anzeigen', hideMap: 'Karte ausblenden', now: 'Wo jetzt essen?', nowIntro: 'Empfehlungen für diese Uhrzeit, die nächsten zuerst.',
    nearMe: 'In meiner Nähe', nearApt: 'Nahe dem Apartment', nothingNow: 'Um diese Zeit hat fast alles geschlossen. Frühstück morgen ab 8 Uhr.', confirmHours: 'Prüfe die Öffnungszeiten in Google Maps.',
    minWalk: (n) => `${n} Min. zu Fuß`, directions: 'Route',
  },
  it: {
    tab: 'Itinerari', title: 'Itinerari per Siviglia', intro: 'Percorsi a piedi con partenza e ritorno al tuo appartamento, con dove mangiare in ogni momento della giornata.',
    howMany: 'Quanti giorni hai per visitare Siviglia?', days: (n) => (n === 1 ? '1 giorno' : `${n} giorni`), day: (n) => `Giorno ${n}`,
    start: 'Partenza dall’appartamento', back: 'Ritorno all’appartamento', walk: 'a piedi', total: 'Camminerai circa', bus: 'in autobus', atPlace: 'Tempo consigliato',
    meals: { breakfast: 'Colazione', lunch: 'Pranzo', coffee: 'Pausa caffè', dinner: 'Cena' },
    alternatives: 'Altre opzioni vicine', openRoute: 'Apri il percorso in Google Maps', listen: 'Ascolta l’audioguida', seeVisit: 'Vedi la scheda',
    orientative: 'Gli orari sono indicativi. Controlla orari e prezzi nelle schede «Visite» prima di andare.',
    mapRoute: 'Mostra la mappa del percorso', hideMap: 'Nascondi mappa', now: 'Dove mangiare adesso?', nowIntro: 'Locali consigliati per quest’ora, dal più vicino.',
    nearMe: 'Vicino a me', nearApt: 'Vicino all’appartamento', nothingNow: 'A quest’ora è quasi tutto chiuso. Colazioni da domani alle 8:00.', confirmHours: 'Controlla l’orario su Google Maps prima di andare.',
    minWalk: (n) => `${n} min a piedi`, directions: 'Indicazioni',
  },
  zh: {
    tab: '行程', title: '塞维利亚行程', intro: '从公寓出发、回到公寓的步行路线，每个时段都推荐了就餐地点。',
    howMany: '你在塞维利亚有几天？', days: (n) => `${n} 天`, day: (n) => `第 ${n} 天`,
    start: '从公寓出发', back: '返回公寓', walk: '步行', total: '全天步行约', bus: '乘公交', atPlace: '建议停留',
    meals: { breakfast: '早餐', lunch: '午餐', coffee: '咖啡与点心', dinner: '晚餐' },
    alternatives: '附近其他选择', openRoute: '在 Google 地图中打开路线', listen: '收听语音导览', seeVisit: '查看详情',
    orientative: '时间仅供参考。出发前请在“景点”卡片中查看开放时间和票价。',
    mapRoute: '查看路线地图', hideMap: '隐藏地图', now: '现在去哪儿吃？', nowIntro: '适合当前时段的推荐，按距离排序。',
    nearMe: '我附近', nearApt: '公寓附近', nothingNow: '这个时间几乎都关门了。明天 8:00 起有早餐。', confirmHours: '出发前请在 Google 地图上确认营业时间。',
    minWalk: (n) => `步行 ${n} 分钟`, directions: '路线',
  },
  pl: {
    tab: 'Plany zwiedzania', title: 'Plany zwiedzania Sewilli', intro: 'Trasy piesze, które zaczynają się i kończą w twoim apartamencie, z miejscami do jedzenia o każdej porze dnia.',
    howMany: 'Ile masz dni w Sewilli?', days: (n) => (n === 1 ? '1 dzień' : `${n} dni`), day: (n) => `Dzień ${n}`,
    start: 'Wyjście z apartamentu', back: 'Powrót do apartamentu', walk: 'pieszo', total: 'Przejdziesz około', bus: 'autobusem', atPlace: 'Sugerowana godzina',
    meals: { breakfast: 'Śniadanie', lunch: 'Obiad', coffee: 'Przerwa na kawę', dinner: 'Kolacja' },
    alternatives: 'Inne opcje w pobliżu', openRoute: 'Otwórz trasę w Google Maps', listen: 'Posłuchaj audioprzewodnika', seeVisit: 'Zobacz kartę',
    orientative: 'Godziny są orientacyjne. Przed wyjściem sprawdź godziny otwarcia i ceny na kartach „Zwiedzanie”.',
    mapRoute: 'Pokaż mapę trasy', hideMap: 'Ukryj mapę', now: 'Gdzie teraz zjeść?', nowIntro: 'Miejsca polecane na tę porę dnia, od najbliższych.',
    nearMe: 'Blisko mnie', nearApt: 'Blisko apartamentu', nothingNow: 'O tej godzinie prawie wszystko jest zamknięte. Śniadania od 8:00 jutro.', confirmHours: 'Przed wyjściem sprawdź godziny otwarcia w Google Maps.',
    minWalk: (n) => `${n} min pieszo`, directions: 'Jak dojść',
  },
  pt: {
    tab: 'Roteiros', title: 'Roteiros por Sevilha', intro: 'Rotas a pé que começam e terminam no seu apartamento, com lugares para comer a qualquer hora do dia.',
    howMany: 'Quantos dias tem em Sevilha?', days: (n) => (n === 1 ? '1 dia' : `${n} dias`), day: (n) => `Dia ${n}`,
    start: 'Saída do apartamento', back: 'Regresso ao apartamento', walk: 'a pé', total: 'Vai caminhar cerca de', bus: 'de ônibus', atPlace: 'Hora sugerida',
    meals: { breakfast: 'Café da manhã', lunch: 'Almoço', coffee: 'Pausa para café', dinner: 'Jantar' },
    alternatives: 'Outras opções por perto', openRoute: 'Abrir a rota no Google Maps', listen: 'Ouvir a audioguia', seeVisit: 'Ver ficha',
    orientative: 'Os horários são aproximados. Confira horários e preços nas fichas de “Visitas” antes de ir.',
    mapRoute: 'Ver mapa da rota', hideMap: 'Ocultar mapa', now: 'Onde comer agora?', nowIntro: 'Lugares recomendados para esta hora do dia, os mais próximos primeiro.',
    nearMe: 'Perto de mim', nearApt: 'Perto do apartamento', nothingNow: 'A esta hora quase tudo está fechado. Café da manhã amanhã a partir das 8:00.', confirmHours: 'Confira os horários no Google Maps antes de ir.',
    minWalk: (n) => `${n} min a pé`, directions: 'Como chegar',
  },
};

// Comida según la hora: desayuno 7:30–11:30, almuerzo 13:00–16:30, café 16:30–20:00, cena 20:00–23:30.
export function mealForTime(date: Date): MealKind | null {
  const h = date.getHours() + date.getMinutes() / 60;
  if (h >= 7.5 && h < 11.5) return 'breakfast';
  if (h >= 11.5 && h < 13) return 'coffee';
  if (h >= 13 && h < 16.5) return 'lunch';
  if (h >= 16.5 && h < 20) return 'coffee';
  if (h >= 20 && h < 23.5) return 'dinner';
  return null;
}
