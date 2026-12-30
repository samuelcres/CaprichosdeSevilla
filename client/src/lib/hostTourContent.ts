import type { Language } from '@/lib/i18n';

export type HostStep = 'welcome' | 'transport' | 'checkin' | 'wifi' | 'tourism' | 'events' | 'contact' | 'tools' | 'audioguides' | 'end';

export const HOST_STEPS: { id: HostStep; target: string | null }[] = [
  { id: 'welcome', target: null },
  { id: 'transport', target: '[data-testid="card-menu-transport"]' },
  { id: 'checkin', target: '[data-testid="card-menu-checkin"]' },
  { id: 'wifi', target: '[data-testid="card-menu-wifi"]' },
  { id: 'tourism', target: '[data-testid="card-menu-tourism"]' },
  { id: 'events', target: '[data-testid="card-menu-events"]' },
  { id: 'contact', target: '[data-testid="card-menu-contact"]' },
  { id: 'tools', target: '[data-tour="tools"]' },
  { id: 'audioguides', target: '[data-testid="card-menu-audioguias"]' },
  { id: 'end', target: '[data-testid="button-guide"]' },
];

interface HostText {
  name: string;
  steps: Record<HostStep, string>;
  wifiIbarra: string;
  next: string;
  back: string;
  skip: string;
  start: string;
  finish: string;
  replay: string;
  listen: string;
  mute: string;
}

export const HOST: Record<Language, HostText> = {
  es: {
    name: 'Rocío',
    steps: {
      welcome: '¡Hola! Soy Rocío y te doy la bienvenida al {apt}. En un minuto te enseño todo lo que puedes hacer con esta web.',
      transport: 'Aquí ves cómo llegar y salir por aeropuerto, estación o coche, con tiempos y precios. Y para pasear, rutas desde el apartamento, algunas pensadas para familias con niños.',
      checkin: 'Las instrucciones de llegada, paso a paso y con fotos, para que entres al apartamento sin complicaciones.',
      wifi: 'La clave del Wi-Fi a un toque y cómo funciona todo en el apartamento.',
      tourism: 'Dónde comer cerca y qué pedir en cada sitio, las visitas imprescindibles con entradas oficiales, rutas a pie y los servicios del barrio: farmacias, supermercados, cajeros…',
      events: 'Conciertos, espectáculos y planes en Sevilla para los días que estés aquí.',
      contact: 'Cómo hablar con nosotros y, si lo necesitas, el hospital y la farmacia de guardia más cercanos.',
      tools: 'Aquí arriba puedes buscar cualquier cosa, ver el tiempo de tus días y abrir el mapa. Y con el icono verde nos escribes por WhatsApp. ¡Todo en tu idioma!',
      audioguides: '¿Ves este botón con los auriculares? Ahí tienes audioguías de muchos lugares y monumentos de Sevilla: la Catedral, el Alcázar, la Plaza de España, Triana… y una especial de tu barrio. Te las cuento yo, en tu idioma.',
      end: '¿Quieres volver a verme? Pulsa este botón cuando quieras. ¡Que disfrutes de Sevilla!',
    },
    wifiIbarra: 'La clave del Wi-Fi a un toque y guías sencillas del aire acondicionado, la lavadora, la cocina y la tele.',
    next: 'Siguiente', back: 'Atrás', skip: 'Saltar', start: '¡Vamos!', finish: '¡A disfrutar!',
    replay: 'Ver la presentación de Rocío',
    listen: 'Escuchar', mute: 'Silenciar',
  },
  en: {
    name: 'Rocío',
    steps: {
      welcome: 'Hi! I’m Rocío and welcome to {apt}. In one minute I’ll show you everything you can do with this website.',
      transport: 'Here’s how to arrive and leave by airport, train station or car, with times and prices. And for exploring, walks from the apartment, some designed for families with children.',
      checkin: 'Arrival instructions, step by step and with photos, so you can get into the apartment hassle-free.',
      wifi: 'The Wi-Fi password in one tap and how everything works in the apartment.',
      tourism: 'Where to eat nearby and what to order at each place, the must-see sights with official tickets, walking routes and local services: pharmacies, supermarkets, ATMs…',
      events: 'Concerts, shows and things to do in Seville during your stay.',
      contact: 'How to reach us and, if you need it, the nearest hospital and on-duty pharmacy.',
      tools: 'Up here you can search for anything, check the weather for your dates and open the map. And the green icon lets you message us on WhatsApp. All in your language!',
      audioguides: 'See this button with the headphones? It has audio guides to many places and monuments in Seville: the Cathedral, the Alcázar, Plaza de España, Triana… and a special one about your neighbourhood. I narrate them myself, in your language.',
      end: 'Want to see me again? Tap this button any time. Enjoy Seville!',
    },
    wifiIbarra: 'The Wi-Fi password in one tap and simple guides for the air conditioning, washing machine, kitchen and TV.',
    next: 'Next', back: 'Back', skip: 'Skip', start: 'Let’s go!', finish: 'Enjoy!',
    replay: 'Watch Rocío’s introduction',
    listen: 'Listen', mute: 'Mute',
  },
  fr: {
    name: 'Rocío',
    steps: {
      welcome: 'Bonjour ! Je suis Rocío et je vous souhaite la bienvenue au {apt}. En une minute, je vous montre tout ce que vous pouvez faire avec ce site.',
      transport: 'Ici, comment arriver et repartir par l’aéroport, la gare ou en voiture, avec durées et prix. Et des balades depuis l’appartement, dont certaines pensées pour les familles avec enfants.',
      checkin: 'Les instructions d’arrivée, étape par étape et en photos, pour entrer dans l’appartement sans difficulté.',
      wifi: 'Le code Wi-Fi en un geste et le fonctionnement de tout l’appartement.',
      tourism: 'Où manger près d’ici et quoi commander dans chaque adresse, les visites incontournables avec billets officiels, des balades à pied et les services du quartier : pharmacies, supermarchés, distributeurs…',
      events: 'Concerts, spectacles et sorties à Séville pendant votre séjour.',
      contact: 'Comment nous joindre et, si besoin, l’hôpital et la pharmacie de garde les plus proches.',
      tools: 'Ici en haut, vous pouvez tout rechercher, voir la météo de vos dates et ouvrir la carte. L’icône verte vous permet de nous écrire sur WhatsApp. Le tout dans votre langue !',
      audioguides: 'Vous voyez ce bouton avec les écouteurs ? Vous y trouverez des audioguides de nombreux lieux et monuments de Séville : la Cathédrale, l’Alcázar, la Plaza de España, Triana… et un spécial sur votre quartier. C’est moi qui vous les raconte, dans votre langue.',
      end: 'Envie de me revoir ? Appuyez sur ce bouton quand vous voulez. Profitez bien de Séville !',
    },
    wifiIbarra: 'Le code Wi-Fi en un geste et des guides simples pour la climatisation, le lave-linge, la cuisine et la télé.',
    next: 'Suivant', back: 'Retour', skip: 'Passer', start: 'C’est parti !', finish: 'Bon séjour !',
    replay: 'Revoir la présentation de Rocío',
    listen: 'Écouter', mute: 'Couper le son',
  },
  de: {
    name: 'Rocío',
    steps: {
      welcome: 'Hallo! Ich bin Rocío und heiße Sie im {apt} willkommen. In einer Minute zeige ich Ihnen alles, was diese Website kann.',
      transport: 'Hier sehen Sie An- und Abreise über Flughafen, Bahnhof oder mit dem Auto, mit Zeiten und Preisen. Dazu Spaziergänge ab der Wohnung, einige speziell für Familien mit Kindern.',
      checkin: 'Die Anreise-Anleitung Schritt für Schritt mit Fotos, damit Sie problemlos in die Wohnung kommen.',
      wifi: 'Das WLAN-Passwort mit einem Tipp und wie alles in der Wohnung funktioniert.',
      tourism: 'Wo man in der Nähe isst und was man dort bestellt, die wichtigsten Sehenswürdigkeiten mit offiziellen Tickets, Spaziergänge und Services im Viertel: Apotheken, Supermärkte, Geldautomaten…',
      events: 'Konzerte, Shows und Unternehmungen in Sevilla während Ihres Aufenthalts.',
      contact: 'So erreichen Sie uns und, falls nötig, das nächste Krankenhaus und die Notdienst-Apotheke.',
      tools: 'Hier oben können Sie alles suchen, das Wetter für Ihre Tage sehen und die Karte öffnen. Über das grüne Symbol schreiben Sie uns per WhatsApp. Alles in Ihrer Sprache!',
      audioguides: 'Sehen Sie diesen Knopf mit den Kopfhörern? Dort gibt es Audioguides zu vielen Orten und Monumenten Sevillas: die Kathedrale, den Alcázar, die Plaza de España, Triana … und einen besonderen über Ihr Viertel. Ich erzähle sie Ihnen selbst, in Ihrer Sprache.',
      end: 'Möchten Sie mich wiedersehen? Tippen Sie jederzeit auf diese Taste. Viel Freude in Sevilla!',
    },
    wifiIbarra: 'Das WLAN-Passwort mit einem Tipp und einfache Anleitungen für Klimaanlage, Waschmaschine, Küche und Fernseher.',
    next: 'Weiter', back: 'Zurück', skip: 'Überspringen', start: 'Los geht’s!', finish: 'Viel Spaß!',
    replay: 'Rocíos Vorstellung ansehen',
    listen: 'Anhören', mute: 'Stumm',
  },
  it: {
    name: 'Rocío',
    steps: {
      welcome: 'Ciao! Sono Rocío e ti do il benvenuto al {apt}. In un minuto ti mostro tutto quello che puoi fare con questo sito.',
      transport: 'Qui vedi come arrivare e ripartire da aeroporto, stazione o in auto, con tempi e prezzi. E passeggiate dall’appartamento, alcune pensate per famiglie con bambini.',
      checkin: 'Le istruzioni di arrivo, passo dopo passo e con foto, per entrare nell’appartamento senza complicazioni.',
      wifi: 'La password del Wi-Fi con un tocco e come funziona tutto nell’appartamento.',
      tourism: 'Dove mangiare vicino e cosa ordinare in ogni locale, le visite imperdibili con biglietti ufficiali, percorsi a piedi e i servizi del quartiere: farmacie, supermercati, bancomat…',
      events: 'Concerti, spettacoli e cose da fare a Siviglia durante il tuo soggiorno.',
      contact: 'Come contattarci e, se serve, l’ospedale e la farmacia di turno più vicini.',
      tools: 'Qui in alto puoi cercare qualsiasi cosa, vedere il meteo dei tuoi giorni e aprire la mappa. Con l’icona verde ci scrivi su WhatsApp. Tutto nella tua lingua!',
      audioguides: 'Vedi questo pulsante con le cuffie? Lì trovi audioguide di tanti luoghi e monumenti di Siviglia: la Cattedrale, l’Alcázar, Plaza de España, Triana… e una speciale sul tuo quartiere. Te le racconto io, nella tua lingua.',
      end: 'Vuoi rivedermi? Tocca questo pulsante quando vuoi. Goditi Siviglia!',
    },
    wifiIbarra: 'La password del Wi-Fi con un tocco e guide semplici per aria condizionata, lavatrice, cucina e TV.',
    next: 'Avanti', back: 'Indietro', skip: 'Salta', start: 'Andiamo!', finish: 'Buon soggiorno!',
    replay: 'Rivedi la presentazione di Rocío',
    listen: 'Ascolta', mute: 'Silenzia',
  },
  zh: {
    name: 'Rocío',
    steps: {
      welcome: '你好！我是 Rocío，欢迎来到 {apt}。花一分钟，我带你看看这个网站能做的一切。',
      transport: '这里告诉你如何经机场、火车站或自驾抵离，附有时间和价格。还有从公寓出发的步行路线，其中一些专为带孩子的家庭设计。',
      checkin: '图文并茂的入住步骤，让你轻松进入公寓。',
      wifi: '一键查看 Wi-Fi 密码，以及公寓里各种设备的使用方法。',
      tourism: '附近哪里吃、每家点什么，必去景点和官方门票，步行路线，以及周边服务：药店、超市、取款机……',
      events: '你在塞维利亚期间的音乐会、演出和活动。',
      contact: '如何联系我们；如有需要，还有最近的医院和值班药店。',
      tools: '在上方可以搜索任何内容、查看你入住期间的天气并打开地图。点绿色图标即可通过 WhatsApp 联系我们。全部支持你的语言！',
      audioguides: '看到这个带耳机的按钮了吗？这里有塞维利亚许多地方和古迹的语音导览：大教堂、王宫、西班牙广场、Triana……还有一段专门介绍你所在街区的导览。由我用你的语言为你讲述。',
      end: '想再看一遍？随时点这个按钮。祝你在塞维利亚玩得开心！',
    },
    wifiIbarra: '一键查看 Wi-Fi 密码，还有空调、洗衣机、厨房和电视的简明指南。',
    next: '下一步', back: '上一步', skip: '跳过', start: '开始吧！', finish: '玩得开心！',
    replay: '再看一遍 Rocío 的介绍',
    listen: '收听', mute: '静音',
  },
  pl: {
    name: 'Rocío',
    steps: {
      welcome: 'Cześć! Jestem Rocío, witaj w {apt}. W minutę pokażę ci wszystko, co możesz zrobić na tej stronie.',
      transport: 'Tutaj dowiesz się, jak przyjechać i wyjechać przez lotnisko, dworzec lub samochodem, z czasem i cenami. Są też spacery od apartamentu, niektóre z myślą o rodzinach z dziećmi.',
      checkin: 'Instrukcja przyjazdu krok po kroku, ze zdjęciami, żebyś bez kłopotu wszedł do apartamentu.',
      wifi: 'Hasło do Wi-Fi jednym stuknięciem i jak działa wszystko w apartamencie.',
      tourism: 'Gdzie zjeść w pobliżu i co zamówić w każdym miejscu, zabytki, których nie można przegapić, z oficjalnymi biletami, trasy piesze i usługi w okolicy: apteki, supermarkety, bankomaty…',
      events: 'Koncerty, spektakle i atrakcje w Sewilli podczas twojego pobytu.',
      contact: 'Jak się z nami skontaktować i, jeśli będzie trzeba, najbliższy szpital i apteka dyżurna.',
      tools: 'Tu u góry możesz wyszukać cokolwiek, sprawdzić pogodę na swoje daty i otworzyć mapę. A zielona ikona pozwala napisać do nas na WhatsAppie. Wszystko w twoim języku!',
      audioguides: 'Widzisz ten przycisk ze słuchawkami? Są tam audioprzewodniki po wielu miejscach i zabytkach Sewilli: katedrze, Alcázarze, Plaza de España, Trianie… i specjalny o twojej okolicy. Sama je opowiadam, w twoim języku.',
      end: 'Chcesz mnie znów zobaczyć? Stuknij ten przycisk w każdej chwili. Ciesz się Sewillą!',
    },
    wifiIbarra: 'Hasło do Wi-Fi jednym stuknięciem i proste instrukcje klimatyzacji, pralki, kuchni i telewizora.',
    next: 'Dalej', back: 'Wstecz', skip: 'Pomiń', start: 'Zaczynamy!', finish: 'Miłego pobytu!',
    replay: 'Obejrzyj powitanie Rocío',
    listen: 'Słuchaj', mute: 'Wycisz',
  },
  pt: {
    name: 'Rocío',
    steps: {
      welcome: 'Olá! Sou a Rocío e dou-lhe as boas-vindas ao {apt}. Num minuto mostro-lhe tudo o que pode fazer com esta web.',
      transport: 'Aqui está como chegar e partir pelo aeroporto, pela estação de trem ou de carro, com tempos e preços. E passeios a pé a partir do apartamento, alguns pensados para famílias com crianças.',
      checkin: 'Instruções de chegada, passo a passo e com fotos, para entrar no apartamento sem complicações.',
      wifi: 'A senha do Wi-Fi com um toque e como funciona tudo no apartamento.',
      tourism: 'Onde comer por perto e o que pedir em cada lugar, as visitas imperdíveis com ingressos oficiais, rotas a pé e serviços do bairro: farmácias, supermercados, caixas eletrônicos…',
      events: 'Concertos, espetáculos e coisas para fazer em Sevilha durante a sua estadia.',
      contact: 'Como falar conosco e, se precisar, o hospital mais próximo e a farmácia de plantão.',
      tools: 'Aqui em cima pode pesquisar qualquer coisa, ver o tempo para as suas datas e abrir o mapa. E o ícone verde permite escrever-nos pelo WhatsApp. Tudo no seu idioma!',
      audioguides: 'Está vendo este botão com os fones de ouvido? Tem audioguias de muitos lugares e monumentos de Sevilha: a Catedral, o Alcázar, a Plaza de España, Triana… e uma especial sobre o seu bairro. Sou eu mesma que as narro, no seu idioma.',
      end: 'Quer me ver de novo? Toque neste botão quando quiser. Aproveite Sevilha!',
    },
    wifiIbarra: 'A senha do Wi-Fi com um toque e guias simples do ar-condicionado, da máquina de lavar, da cozinha e da TV.',
    next: 'Seguinte', back: 'Voltar', skip: 'Pular', start: 'Vamos lá!', finish: 'Aproveite!',
    replay: 'Ver a apresentação da Rocío',
    listen: 'Ouvir', mute: 'Silenciar',
  },
};
