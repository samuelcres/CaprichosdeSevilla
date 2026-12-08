// Pestaña «Flamenco» de Comer y Visitar: dónde ver flamenco en Sevilla, con mapa de tablaos.
// Datos de los sitios comprobados en Google Maps (diciembre 2026). No se dan precios ni horarios
// exactos porque cambian: cada ficha lleva a su página de Google Maps (web, horarios y reservas).
import { Suspense, lazy, useState } from 'react';
import { MapPinned, Footprints, Navigation, ExternalLink, Loader2, Ticket, Lightbulb, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { Apartment, Language } from '@/lib/i18n';
import { walkMinutes, type Restaurant } from '@/lib/restaurantData';
import { APARTMENT_COORDS } from '@/lib/audioguiasContent';
import heroImg from '@assets/flamenco_tablao_1760287488007-opt.webp';
import museoImg from '@assets/museo_baile_flamenco_1760288572604-opt.webp';

const PlacesMap = lazy(() => import('./PlacesMap'));

type L = Record<Language, string>;
const T = (es: string, en: string, fr: string, de: string, it: string, zh: string, pl: string, pt: string): L => ({ es, en, fr, de, it, zh, pl, pt });

type Kind = 'tablao' | 'theatre' | 'dinner' | 'bar';
const KIND: Record<Kind, L> = {
  tablao: T('Tablao', 'Tablao', 'Tablao', 'Tablao', 'Tablao', '弗拉门戈小剧场', 'Tablao', 'Tablao'),
  theatre: T('Teatro flamenco', 'Flamenco theatre', 'Théâtre flamenco', 'Flamenco-Theater', 'Teatro flamenco', '弗拉门戈剧院', 'Teatr flamenco', 'Teatro de flamenco'),
  dinner: T('Espectáculo con cena', 'Show with dinner', 'Spectacle avec dîner', 'Show mit Abendessen', 'Spettacolo con cena', '晚餐+表演', 'Spektakl z kolacją', 'Espetáculo com jantar'),
  bar: T('Bar con flamenco (gratis)', 'Bar with free flamenco', 'Bar avec flamenco (gratuit)', 'Bar mit Flamenco (gratis)', 'Bar con flamenco (gratis)', '免费弗拉门戈酒吧', 'Bar z darmowym flamenco', 'Bar com flamenco grátis'),
};

interface Venue { id: string; name: string; lat: number; lng: number; placeId: string; kind: Kind; desc: L; photo?: string }

const VENUES: Venue[] = [
  { id: 'casamemoria', name: 'Casa de la Memoria', lat: 37.3923988, lng: -5.9936647, placeId: 'ChIJwSwktRtsEg0RntWJn8w9PM0', kind: 'tablao',
    desc: T('Espectáculo íntimo en el patio de una casa palacio, muy cerca de las Setas. De los más valorados de Sevilla.',
      'An intimate show in the courtyard of an old mansion near the Setas. One of the best rated in Seville.',
      'Spectacle intimiste dans le patio d’une demeure ancienne, près des Setas. L’un des mieux notés de Séville.',
      'Intime Show im Innenhof eines alten Stadtpalasts, nahe den Setas. Einer der bestbewerteten in Sevilla.',
      'Spettacolo intimo nel cortile di un antico palazzo, vicino alle Setas. Tra i più apprezzati di Siviglia.',
      '在都市阳伞附近一座老宅庭院里的小型演出，塞维利亚评价最高的之一。',
      'Kameralny spektakl na dziedzińcu dawnego pałacyku przy Setas. Jeden z najlepiej ocenianych w Sewilli.',
      'Um espetáculo intimista no pátio de um antigo palacete perto das Setas. Um dos mais bem avaliados de Sevilha.') },
  { id: 'museobaile', name: 'Museo del Baile Flamenco', lat: 37.3889396, lng: -5.9911628, placeId: 'ChIJN0x4AhtsEg0RLZKWuBJFEvg', kind: 'tablao', photo: museoImg,
    desc: T('Fundado por Cristina Hoyos. Visita el museo y quédate a su espectáculo para entender lo que ves. Varios pases al día.',
      'Founded by Cristina Hoyos. Visit the museum, then stay for the show so you understand what you see. Several shows a day.',
      'Fondé par Cristina Hoyos. Visitez le musée puis restez au spectacle pour mieux le comprendre. Plusieurs séances par jour.',
      'Gegründet von Cristina Hoyos. Erst das Museum, dann die Show – so versteht man mehr. Mehrere Vorstellungen am Tag.',
      'Fondato da Cristina Hoyos. Visita il museo e resta allo spettacolo per capire ciò che vedi. Diversi spettacoli al giorno.',
      '由 Cristina Hoyos 创办。先参观博物馆再看表演，更能看懂。每天多场。',
      'Założony przez Cristinę Hoyos. Zwiedź muzeum, a potem zostań na spektaklu, by zrozumieć, co oglądasz. Kilka pokazów dziennie.',
      'Fundado por Cristina Hoyos. Visite o museu e fique para o espetáculo, para entender o que está vendo. Várias sessões por dia.') },
  { id: 'casaflamenco', name: 'La Casa del Flamenco', lat: 37.3863001, lng: -5.9885869, placeId: 'ChIJtwrN_RtsEg0R0er6ftofp4M', kind: 'tablao',
    desc: T('En un patio del siglo XV en pleno barrio de Santa Cruz. Sala pequeña: reserva y llega con tiempo para sentarte delante.',
      'In a 15th-century courtyard in the heart of Santa Cruz. Small room: book and arrive early for a front seat.',
      'Dans un patio du XVᵉ siècle au cœur de Santa Cruz. Petite salle : réservez et arrivez tôt pour être devant.',
      'In einem Innenhof aus dem 15. Jh. mitten in Santa Cruz. Kleiner Saal: reservieren und früh kommen.',
      'In un cortile del XV secolo nel cuore di Santa Cruz. Sala piccola: prenota e arriva presto per i primi posti.',
      '位于圣十字区中心一座 15 世纪的庭院里。场地小，请预订并早到坐前排。',
      'Na XV-wiecznym dziedzińcu w sercu Santa Cruz. Mała sala: zarezerwuj i przyjdź wcześnie, by siedzieć z przodu.',
      'Num pátio do século XV no coração de Santa Cruz. Sala pequena: reserve e chegue cedo para ficar na frente.') },
  { id: 'losgallos', name: 'Tablao Los Gallos', lat: 37.3851997, lng: -5.9887625, placeId: 'ChIJEUuNTBlsEg0Rs6CXI_8Yp_g', kind: 'tablao',
    desc: T('Tablao clásico en la Plaza de Santa Cruz, con décadas de historia. La entrada incluye una bebida.',
      'A classic tablao on Plaza de Santa Cruz with decades of history. Ticket includes a drink.',
      'Tablao classique de la place de Santa Cruz, depuis des décennies. Boisson incluse.',
      'Klassischer Tablao an der Plaza de Santa Cruz mit jahrzehntelanger Geschichte. Ein Getränk inklusive.',
      'Tablao classico in Plaza de Santa Cruz, con decenni di storia. Consumazione inclusa.',
      '圣十字广场上的老牌小剧场，已有几十年历史，门票含一杯饮料。',
      'Klasyczny tablao na Plaza de Santa Cruz z wieloletnią historią. Bilet obejmuje napój.',
      'Um tablao clássico na Plaza de Santa Cruz, com décadas de história. O ingresso inclui uma bebida.') },
  { id: 'casaguitarra', name: 'Casa de la Guitarra', lat: 37.3860849, lng: -5.9896925, placeId: 'ChIJswnN4RtsEg0RLsli3Eb5dAM', kind: 'tablao',
    desc: T('Pequeño tablao en Santa Cruz con una colección de guitarras históricas. Mucho protagonismo del cante y la guitarra.',
      'A small tablao in Santa Cruz with a collection of historic guitars. Strong focus on singing and guitar.',
      'Petit tablao à Santa Cruz avec une collection de guitares anciennes. Chant et guitare à l’honneur.',
      'Kleiner Tablao in Santa Cruz mit historischen Gitarren. Gesang und Gitarre stehen im Mittelpunkt.',
      'Piccolo tablao a Santa Cruz con una collezione di chitarre storiche. Molto spazio al canto e alla chitarra.',
      '圣十字区的小剧场，收藏有历史吉他，以歌唱和吉他为主。',
      'Mały tablao w Santa Cruz z kolekcją zabytkowych gitar. Duży nacisk na śpiew i gitarę.',
      'Um pequeno tablao em Santa Cruz com uma coleção de guitarras históricas. Muito foco no canto e na guitarra.') },
  { id: 'alvarezquintero', name: 'Tablao Álvarez Quintero', lat: 37.3999286, lng: -5.9850309, placeId: 'ChIJ6ZIdbhpsEg0RNM8NCduEQoY', kind: 'tablao',
    desc: T('Sala muy pequeña (30–40 personas) cerca de San Julián: flamenco muy cercano y con mucha improvisación.',
      'A very small room (30–40 people) near San Julián: up-close flamenco with lots of improvisation.',
      'Toute petite salle (30–40 personnes) près de San Julián : flamenco tout proche, très improvisé.',
      'Sehr kleiner Saal (30–40 Personen) bei San Julián: Flamenco hautnah und viel improvisiert.',
      'Sala piccolissima (30–40 persone) vicino a San Julián: flamenco da vicino e molto improvvisato.',
      '圣胡利安附近的小场地（30–40 人），近距离欣赏、即兴成分多。',
      'Bardzo mała sala (30–40 osób) przy San Julián: flamenco z bliska z dużą dozą improwizacji.',
      'Uma sala muito pequena (30–40 pessoas) perto de San Julián: flamenco bem de perto, com muita improvisação.') },
  { id: 'arenal', name: 'Tablao El Arenal', lat: 37.3851261, lng: -5.9969637, placeId: 'ChIJcW9H0BZsEg0R5MzJAcP-AMs', kind: 'dinner',
    desc: T('Junto a la plaza de toros. Puedes ver solo el espectáculo con bebida o combinarlo con tapas o cena.',
      'Next to the bullring. Choose the show with a drink, or add tapas or dinner.',
      'À côté des arènes. Spectacle avec boisson, ou avec tapas ou dîner.',
      'Neben der Stierkampfarena. Show mit Getränk oder mit Tapas bzw. Abendessen.',
      'Accanto all’arena. Solo spettacolo con bevanda, oppure con tapas o cena.',
      '斗牛场旁。可选只看表演含饮料，或加 tapas、晚餐。',
      'Obok areny corridy. Wybierz spektakl z napojem albo dodaj tapas lub kolację.',
      'Junto à praça de touros. Escolha o espetáculo com bebida, ou acrescente tapas ou jantar.') },
  { id: 'palacioandaluz', name: 'El Palacio Andaluz', lat: 37.4053209, lng: -6.0000369, placeId: 'ChIJfYeY7aluEg0Rav2zFUMLrRs', kind: 'dinner',
    desc: T('Gran espectáculo con muchos artistas en un teatro de la Cartuja, con opción de cena. Más lejos: mejor en taxi.',
      'A big show with many performers in a theatre in La Cartuja, with optional dinner. Further away: best by taxi.',
      'Grand spectacle avec de nombreux artistes dans un théâtre de la Cartuja, dîner en option. Plus loin : en taxi.',
      'Große Show mit vielen Künstlern in einem Theater in der Cartuja, optional mit Abendessen. Weiter weg: Taxi.',
      'Grande spettacolo con molti artisti in un teatro della Cartuja, cena facoltativa. Più lontano: meglio in taxi.',
      '卡尔图哈岛剧院的大型演出，演员众多，可加晚餐。较远，建议打车。',
      'Duży spektakl z wieloma artystami w teatrze w La Cartuja, z opcjonalną kolacją. Dalej od centrum: najlepiej taksówką.',
      'Um grande espetáculo com muitos artistas num teatro em La Cartuja, com jantar opcional. Mais longe: melhor de táxi.') },
  { id: 'teatrotriana', name: 'Teatro Flamenco Triana', lat: 37.3833228, lng: -6.0006138, placeId: 'ChIJr6N8d3VtEg0RxJ4gNNu3CW8', kind: 'theatre',
    desc: T('Teatro pequeño en la calle Pureza, en Triana, cuna del flamenco. Programa con artistas reconocidos.',
      'A small theatre on Calle Pureza in Triana, the cradle of flamenco. Renowned artists on the bill.',
      'Petit théâtre rue Pureza, à Triana, berceau du flamenco. Artistes reconnus à l’affiche.',
      'Kleines Theater in der Calle Pureza in Triana, der Wiege des Flamenco. Bekannte Künstler im Programm.',
      'Piccolo teatro in calle Pureza, a Triana, culla del flamenco. In cartellone artisti di fama.',
      '位于弗拉门戈发源地 Triana 区 Pureza 街的小剧院，常有知名艺术家演出。',
      'Mały teatr przy ulicy Pureza w Trianie, kolebce flamenco. W programie uznani artyści.',
      'Um pequeno teatro na rua Pureza, em Triana, berço do flamenco. Artistas consagrados no cartaz.') },
  { id: 'carboneria', name: 'La Carbonería', lat: 37.3878731, lng: -5.9871131, placeId: 'ChIJBWiuZxxsEg0RfiYITcSxxew', kind: 'bar',
    desc: T('Antiguo almacén de carbón convertido en bar: flamenco cada noche, sin entrada (se deja la voluntad). Muy auténtico, se llena pronto y no tiene cartel en la puerta.',
      'A former coal warehouse turned bar: flamenco every night, no ticket (leave a tip). Very authentic; fills up early and has no sign outside.',
      'Ancien entrepôt de charbon devenu bar : flamenco chaque soir, sans billet (pourboire bienvenu). Très authentique, vite plein, sans enseigne.',
      'Ehemaliges Kohlelager, heute Bar: jeden Abend Flamenco, ohne Eintritt (Spende erwünscht). Sehr authentisch, schnell voll, kein Schild an der Tür.',
      'Ex deposito di carbone diventato bar: flamenco ogni sera, senza biglietto (offerta libera). Autenticissimo, si riempie presto e non ha insegna.',
      '由旧煤仓改建的酒吧：每晚都有弗拉门戈，免门票（随意打赏）。非常地道，很快满座，门口没有招牌。',
      'Dawny skład węgla zamieniony w bar: flamenco co wieczór, bez biletów (zostaw napiwek). Bardzo autentyczne; szybko się zapełnia i nie ma szyldu.',
      'Um antigo depósito de carvão transformado em bar: flamenco todas as noites, sem ingresso (deixe uma gorjeta). Muito autêntico; enche cedo e não tem placa na porta.') },
];

const UI: Record<Language, { title: string; intro: string; map: string; hideMap: string; go: string; more: string; walk: string; tipsTitle: string; tips: string[]; events: string }> = {
  es: { title: 'Flamenco en Sevilla', intro: 'Dónde ver un buen espectáculo de flamenco: tablaos, teatros y un bar con flamenco cada noche. Los números son los del mapa.', map: 'Ver mapa de tablaos', hideMap: 'Ocultar mapa', go: 'Cómo llegar', more: 'Horarios y reservas', walk: 'min a pie',
    tipsTitle: 'Consejos', tips: ['Reserva con unos días de antelación: las salas son pequeñas y se llenan.', 'Los espectáculos suelen durar alrededor de una hora; hay pases de tarde y de noche.', 'En casi todos no se permite grabar durante el espectáculo.', 'Para grandes figuras y festivales de flamenco, mira también la «Agenda de eventos».'], events: 'Ver la agenda de eventos' },
  en: { title: 'Flamenco in Seville', intro: 'Where to see a great flamenco show: tablaos, theatres and a bar with flamenco every night. Numbers match the map.', map: 'Show map of tablaos', hideMap: 'Hide map', go: 'Directions', more: 'Times & booking', walk: 'min walk',
    tipsTitle: 'Tips', tips: ['Book a few days ahead: venues are small and sell out.', 'Shows usually last about an hour, with afternoon and evening performances.', 'Filming during the show is usually not allowed.', 'For big names and flamenco festivals, also check “What’s on”.'], events: 'See what’s on' },
  fr: { title: 'Le flamenco à Séville', intro: 'Où voir un bon spectacle de flamenco : tablaos, théâtres et un bar avec flamenco chaque soir. Les numéros sont ceux de la carte.', map: 'Voir la carte des tablaos', hideMap: 'Masquer la carte', go: 'Itinéraire', more: 'Horaires et réservations', walk: 'min à pied',
    tipsTitle: 'Conseils', tips: ['Réservez quelques jours à l’avance : les salles sont petites et affichent complet.', 'Les spectacles durent environ une heure, en fin d’après-midi et le soir.', 'Filmer pendant le spectacle est en général interdit.', 'Pour les grandes figures et les festivals, regardez aussi l’« Agenda ».'], events: 'Voir l’agenda' },
  de: { title: 'Flamenco in Sevilla', intro: 'Wo man guten Flamenco sieht: Tablaos, Theater und eine Bar mit Flamenco jeden Abend. Die Nummern entsprechen der Karte.', map: 'Karte der Tablaos', hideMap: 'Karte ausblenden', go: 'Route', more: 'Zeiten & Reservierung', walk: 'Min. zu Fuß',
    tipsTitle: 'Tipps', tips: ['Ein paar Tage vorher reservieren: Die Säle sind klein und schnell ausverkauft.', 'Shows dauern meist etwa eine Stunde, nachmittags und abends.', 'Filmen ist während der Show meist nicht erlaubt.', 'Für große Namen und Festivals auch unter „Veranstaltungen“ schauen.'], events: 'Veranstaltungen ansehen' },
  it: { title: 'Flamenco a Siviglia', intro: 'Dove vedere un bello spettacolo di flamenco: tablaos, teatri e un bar con flamenco ogni sera. I numeri sono quelli della mappa.', map: 'Mappa dei tablaos', hideMap: 'Nascondi mappa', go: 'Indicazioni', more: 'Orari e prenotazioni', walk: 'min a piedi',
    tipsTitle: 'Consigli', tips: ['Prenota qualche giorno prima: le sale sono piccole e si riempiono.', 'Gli spettacoli durano circa un’ora, nel tardo pomeriggio e la sera.', 'Di solito non si può filmare durante lo spettacolo.', 'Per grandi artisti e festival, guarda anche l’«Agenda eventi».'], events: 'Vedi l’agenda eventi' },
  zh: { title: '塞维利亚弗拉门戈', intro: '哪里看精彩的弗拉门戈：小剧场、剧院，以及每晚都有表演的酒吧。编号与地图一致。', map: '查看弗拉门戈场馆地图', hideMap: '隐藏地图', go: '路线', more: '时间与预订', walk: '分钟步行',
    tipsTitle: '小贴士', tips: ['提前几天预订：场地小，常常满座。', '演出一般约一小时，有傍晚和晚上的场次。', '演出期间通常不允许录像。', '大牌艺术家和弗拉门戈节，请同时查看「活动日程」。'], events: '查看活动日程' },
  pl: { title: 'Flamenco w Sewilli', intro: 'Gdzie zobaczyć świetny spektakl flamenco: tablaos, teatry i bar z flamenco co wieczór. Numery odpowiadają mapie.', map: 'Pokaż mapę tablaos', hideMap: 'Ukryj mapę', go: 'Jak dojść', more: 'Godziny i rezerwacja', walk: 'min pieszo',
    tipsTitle: 'Wskazówki', tips: ['Zarezerwuj kilka dni wcześniej: sale są małe i bilety szybko się wyprzedają.', 'Spektakle trwają zwykle około godziny, są pokazy popołudniowe i wieczorne.', 'Filmowanie w trakcie spektaklu zwykle jest zabronione.', 'Wielkie nazwiska i festiwale flamenco znajdziesz też w „Co się dzieje”.'], events: 'Zobacz, co się dzieje' },
  pt: { title: 'Flamenco em Sevilha', intro: 'Onde ver um ótimo espetáculo de flamenco: tablaos, teatros e um bar com flamenco todas as noites. Os números correspondem ao mapa.', map: 'Ver mapa dos tablaos', hideMap: 'Ocultar mapa', go: 'Como chegar', more: 'Horários e reservas', walk: 'min a pé',
    tipsTitle: 'Dicas', tips: ['Reserve com alguns dias de antecedência: as salas são pequenas e esgotam.', 'Os espetáculos costumam durar cerca de uma hora, com sessões à tarde e à noite.', 'Normalmente não é permitido filmar durante o espetáculo.', 'Para grandes nomes e festivais de flamenco, veja também a “Agenda”.'], events: 'Ver a agenda' },
};

export default function Flamenco({ apartment, lang, onEvents }: { apartment: Apartment; lang: Language; onEvents?: () => void }) {
  const ui = UI[lang] ?? UI.en;
  const [showMap, setShowMap] = useState(true);
  const [alat, alng] = APARTMENT_COORDS[apartment];
  const places = VENUES
    .map((v) => ({ ...v, distance: walkMinutes(alat, alng, v.lat, v.lng) }))
    .sort((a, b) => a.distance - b.distance);
  const asRestaurants = places.map((v) => ({ id: v.id, name: v.name, lat: v.lat, lng: v.lng, placeId: v.placeId, distance: v.distance, photo: v.photo } as unknown as Restaurant));
  const mapsUrl = (v: Venue) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.name + ', Sevilla')}&query_place_id=${v.placeId}`;
  const walkUrl = (v: Venue) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.name + ', Sevilla')}&destination_place_id=${v.placeId}&travelmode=walking`;
  const goTo = (k: number) => document.getElementById(`flamenco-${k}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <div className="space-y-4" data-testid="flamenco-section">
      <Card className="overflow-hidden">
        <div className="relative h-40 sm:h-52">
          <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <h2 className="absolute bottom-3 left-4 right-4 text-2xl font-bold text-white flex items-center gap-2"><Music className="w-6 h-6" aria-hidden="true" />{ui.title}</h2>
        </div>
        <div className="p-4 space-y-3">
          <p className="text-sm text-muted-foreground">{ui.intro}</p>
          <Button type="button" variant={showMap ? 'secondary' : 'default'} className="w-full" onClick={() => setShowMap((v) => !v)} aria-expanded={showMap} data-testid="button-map-flamenco">
            <MapPinned className="w-4 h-4 mr-2" aria-hidden="true" />{showMap ? ui.hideMap : ui.map}
          </Button>
        </div>
      </Card>

      {showMap && (
        <Suspense fallback={<div className="h-[300px] rounded-2xl bg-muted flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" aria-hidden="true" /></div>}>
          <PlacesMap places={asRestaurants} apartment={apartment} lang={lang} onSelect={goTo} />
        </Suspense>
      )}

      {places.map((v, k) => (
        <Card key={v.id} id={`flamenco-${k}`} className="p-4 space-y-2 scroll-mt-24" data-testid={`flamenco-${v.id}`}>
          <div className="flex gap-3">
            {v.photo && <img src={v.photo} alt="" loading="lazy" className="w-20 h-20 rounded-lg object-cover shrink-0" />}
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-base leading-tight flex items-start gap-2">
                <span className="shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">{k + 1}</span>
                <span>{v.name}</span>
              </h3>
              <div className="mt-1 flex flex-wrap gap-1.5 text-xs">
                <span className={`rounded-full px-2 py-0.5 font-medium ${v.kind === 'bar' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'}`}>{KIND[v.kind][lang] ?? KIND[v.kind].en}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5"><Footprints className="w-3 h-3" aria-hidden="true" />{v.distance} {ui.walk}</span>
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-snug">{v.desc[lang] ?? v.desc.en}</p>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" size="sm" asChild><a href={walkUrl(v)} target="_blank" rel="noopener noreferrer"><Navigation className="w-4 h-4 mr-1.5" aria-hidden="true" />{ui.go}</a></Button>
            <Button size="sm" asChild><a href={mapsUrl(v)} target="_blank" rel="noopener noreferrer"><ExternalLink className="w-4 h-4 mr-1.5" aria-hidden="true" />{ui.more}</a></Button>
          </div>
        </Card>
      ))}

      <Card className="p-4 space-y-2 bg-amber-50/80 border-amber-200">
        <h3 className="font-semibold flex items-center gap-2"><Lightbulb className="w-5 h-5 text-amber-600" aria-hidden="true" />{ui.tipsTitle}</h3>
        <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
          {ui.tips.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
        {onEvents && (
          <Button variant="outline" className="w-full mt-2" onClick={onEvents}><Ticket className="w-4 h-4 mr-2" aria-hidden="true" />{ui.events}</Button>
        )}
      </Card>
    </div>
  );
}
