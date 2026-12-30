// «Rutas a pie desde el apartamento» (Transporte › Moverse por Sevilla).
// Paradas y orden: walkRoutes.json. Metros y trazado por calles reales:
// walkRoutes.generated.json, que escribe scripts/rutas/build.py.
import type { Apartment, Language } from '@/lib/i18n';
import type { LatLng } from '@/lib/itineraryPlanner';
import source from '@/lib/walkRoutes.json';
import measured from '@/lib/walkRoutes.generated.json';

type L8 = Record<Language, string>;
const T = (es: string, en: string, fr: string, de: string, it: string, zh: string, pl: string, pt: string): L8 => ({ es, en, fr, de, it, zh, pl, pt });
const same = (s: string) => T(s, s, s, s, s, s, s, s);

export type Audience = 'parejas' | 'familias';
export type WalkId = 'primero' | 'besos' | 'tesoro' | 'atardecer' | 'imprescindibles' | 'macarena' | 'triana' | 'parque';

interface WalkText { title: L8; why: L8; tip?: L8; notes?: Record<string, L8> }

export const WALK_TEXT: Record<WalkId, WalkText> = {
  primero: {
    title: T('Primer paseo', 'First stroll', 'Première balade', 'Erster Spaziergang', 'Prima passeggiata', '初次漫步', 'Pierwszy spacer', 'Primeiro passeio'),
    why: T('Para estirar las piernas al llegar: plazas con vida, bares y las Setas.', 'To stretch your legs on arrival: lively squares, bars and Las Setas.', 'Pour se dégourdir les jambes à l’arrivée : places animées, bars et Las Setas.', 'Zum Beinevertreten nach der Ankunft: lebhafte Plätze, Bars und Las Setas.', 'Per sgranchirsi le gambe all’arrivo: piazze vivaci, bar e Las Setas.', '抵达后活动一下：热闹的广场、酒吧和“都市阳伞”。', 'Na rozprostowanie nóg po przyjeździe: gwarne place, bary i Las Setas.', 'Para esticar as pernas ao chegar: praças animadas, bares e as Setas.'),
    notes: {
      alfalfa: T('Bares de tapas y una pequeña zona de columpios.', 'Tapas bars and a small playground.', 'Bars à tapas et petite aire de jeux.', 'Tapasbars und ein kleiner Spielplatz.', 'Bar di tapas e una piccola area giochi.', 'tapas 酒吧，还有一个小型儿童游乐区。', 'Bary z tapas i mały plac zabaw.', 'Bares de tapas e um pequeno parquinho.'),
      salvador: T('La plaza donde los sevillanos toman el aperitivo de pie.', 'The square where locals have a drink standing up before lunch.', 'La place où les Sévillans prennent l’apéritif debout.', 'Der Platz, auf dem die Sevillaner ihren Aperitif im Stehen trinken.', 'La piazza dove i sivigliani prendono l’aperitivo in piedi.', '塞维利亚人喜欢站在这个广场上喝餐前酒。', 'Plac, na którym sewilczycy piją aperitif na stojąco.', 'A praça onde os sevilhanos tomam o aperitivo em pé.'),
      setas: T('Se puede pasear por debajo gratis; subir al mirador es de pago.', 'Walking underneath is free; the viewpoint on top has a fee.', 'On se promène dessous gratuitement ; le belvédère est payant.', 'Unten ist der Zugang frei, der Aussichtsweg oben kostet Eintritt.', 'Sotto si passeggia gratis; il belvedere in cima è a pagamento.', '下方可免费漫步，登上观景步道需购票。', 'Spacer pod spodem jest bezpłatny, wejście na taras widokowy płatne.', 'Passear por baixo é grátis; subir ao mirante é pago.'),
    },
  },
  besos: {
    title: T('Leyendas y la calle de los besos', 'Legends and the street of kisses', 'Légendes et rue des baisers', 'Legenden und die Gasse der Küsse', 'Leggende e la via dei baci', '传说与“亲吻街”', 'Legendy i ulica pocałunków', 'Lendas e a rua dos beijos'),
    why: T('Callejones de la antigua judería con historias de amor, traición y crimen.', 'Lanes of the old Jewish quarter with tales of love, betrayal and crime.', 'Ruelles de l’ancienne juiverie, entre amour, trahison et crime.', 'Gassen des alten jüdischen Viertels mit Geschichten von Liebe, Verrat und Verbrechen.', 'Vicoli dell’antica judería con storie d’amore, tradimento e delitti.', '旧犹太区的小巷，流传着爱情、背叛与罪案的故事。', 'Uliczki dawnej dzielnicy żydowskiej z opowieściami o miłości, zdradzie i zbrodni.', 'Vielas da antiga judiaria com histórias de amor, traição e crime.'),
    tip: T('Mejor al anochecer, cuando el barrio se vacía y se encienden los faroles.', 'Best at nightfall, when the quarter empties and the lamps come on.', 'À faire à la tombée de la nuit, quand le quartier se vide et que les lanternes s’allument.', 'Am schönsten bei Einbruch der Dunkelheit, wenn es leer wird und die Laternen angehen.', 'Meglio all’imbrunire, quando il quartiere si svuota e si accendono i lampioni.', '最好在天黑时前往，那时游人散去，街灯亮起。', 'Najlepiej o zmierzchu, gdy dzielnica pustoszeje i zapalają się latarnie.', 'Melhor ao anoitecer, quando o bairro se esvazia e as luzes se acendem.'),
    notes: {
      cabezarey: T('Un busto del rey Pedro I en una hornacina. Dicen que mató a un hombre de noche y que una anciana con un candil lo vio todo.', 'A bust of King Pedro I in a wall niche. He is said to have killed a man at night while an old woman with a lamp saw it all.', 'Un buste du roi Pierre Ier dans une niche. On raconte qu’il tua un homme la nuit et qu’une vieille femme à la lampe vit tout.', 'Eine Büste König Pedros I. in einer Nische. Er soll nachts einen Mann getötet haben, und eine alte Frau mit Öllampe sah alles.', 'Un busto del re Pietro I in una nicchia. Si dice che uccise un uomo di notte e che un’anziana con un lume vide tutto.', '墙龛中是国王佩德罗一世的胸像。传说他在夜里杀了人，被一位提灯的老妇人看见。', 'Popiersie króla Piotra I w niszy. Podobno zabił nocą człowieka, a staruszka z lampką wszystko widziała.', 'Um busto do rei Pedro I num nicho. Dizem que matou um homem à noite e que uma idosa com uma candeia viu tudo.'),
      reinoso: T('La llaman la calle de los besos: en su punto más estrecho mide 106 cm y los balcones casi se tocan.', 'Known as the street of kisses: just 106 cm at its narrowest, with balconies that almost touch.', 'On l’appelle la rue des baisers : 106 cm au plus étroit, et des balcons qui se touchent presque.', 'Man nennt sie die Gasse der Küsse: an der engsten Stelle 106 cm, die Balkone berühren sich fast.', 'La chiamano la via dei baci: nel punto più stretto misura 106 cm e i balconi quasi si toccano.', '人称“亲吻街”：最窄处仅 106 厘米，两侧阳台几乎相碰。', 'Zwana ulicą pocałunków: w najwęższym miejscu ma 106 cm, a balkony prawie się stykają.', 'Chamam-lhe a rua dos beijos: tem 106 cm no ponto mais estreito e as varandas quase se tocam.'),
      susona: T('La joven judía que por amor a un cristiano delató a su padre. Dos azulejos en el número 10 la recuerdan.', 'The young Jewish woman who betrayed her father for love of a Christian. Two tiles at number 10 remember her.', 'La jeune Juive qui trahit son père par amour d’un chrétien. Deux azulejos au numéro 10 la rappellent.', 'Die junge Jüdin, die aus Liebe zu einem Christen ihren Vater verriet. Zwei Kacheln an Nummer 10 erinnern an sie.', 'La giovane ebrea che per amore di un cristiano tradì il padre. Due azulejos al numero 10 la ricordano.', '一位犹太少女因爱上基督徒而告发了父亲。10 号门前的两块瓷砖纪念着她。', 'Młoda Żydówka, która z miłości do chrześcijanina wydała ojca. Upamiętniają ją dwa kafle pod numerem 10.', 'A jovem judia que, por amor a um cristão, denunciou o pai. Dois azulejos no número 10 a recordam.'),
      agua: T('Pegado a la muralla del Alcázar. Por aquí llegaba el agua a palacio.', 'Right beside the Alcázar wall. Water reached the palace this way.', 'Le long du mur de l’Alcázar. L’eau arrivait au palais par ici.', 'Direkt an der Mauer des Alcázar. Hier floss das Wasser zum Palast.', 'Accanto alle mura dell’Alcázar. Da qui l’acqua arrivava al palazzo.', '紧挨王宫城墙，昔日的水就由此流入宫中。', 'Tuż przy murze Alcázaru. Tędy woda płynęła do pałacu.', 'Junto à muralha do Alcázar. Por aqui a água chegava ao palácio.'),
      refinadores: T('La estatua de don Juan Tenorio, el seductor más famoso de Sevilla.', 'The statue of Don Juan Tenorio, Seville’s most famous seducer.', 'La statue de Don Juan Tenorio, le plus célèbre séducteur de Séville.', 'Die Statue von Don Juan Tenorio, Sevillas berühmtestem Verführer.', 'La statua di Don Giovanni Tenorio, il più celebre seduttore di Siviglia.', '唐璜雕像，塞维利亚最著名的情圣。', 'Pomnik Don Juana Tenorio, najsłynniejszego uwodziciela Sewilli.', 'A estátua de Dom Juan Tenorio, o sedutor mais famoso de Sevilha.'),
      sanbartolome: T('El rincón más tranquilo de la judería, para pasear sin prisa.', 'The quietest corner of the old Jewish quarter, made for a slow wander.', 'Le coin le plus calme de la juiverie, à savourer sans hâte.', 'Die ruhigste Ecke des alten jüdischen Viertels, ganz ohne Eile.', 'L’angolo più tranquillo della judería, da godersi senza fretta.', '旧犹太区最安静的角落，适合慢慢走。', 'Najspokojniejszy zakątek dzielnicy żydowskiej, bez pośpiechu.', 'O canto mais tranquilo da judiaria, para aproveitar sem pressa.'),
    },
  },
  tesoro: {
    title: T('La búsqueda del tesoro', 'The treasure hunt', 'La chasse au trésor', 'Die Schatzsuche', 'La caccia al tesoro', '寻宝之旅', 'Poszukiwanie skarbów', 'A caça ao tesouro'),
    why: T('Una pista en cada parada para que los niños miren hacia arriba y descubran el centro.', 'A clue at every stop so children look up and discover the centre.', 'Un indice à chaque étape pour que les enfants lèvent les yeux et découvrent le centre.', 'An jedem Halt ein Rätsel, damit Kinder nach oben schauen und das Zentrum entdecken.', 'Un indizio a ogni tappa perché i bambini guardino in alto e scoprano il centro.', '每一站都有一条线索，让孩子抬头寻找、探索老城。', 'Na każdym przystanku zagadka, by dzieci patrzyły w górę i odkrywały centrum.', 'Uma pista em cada parada para que as crianças olhem para cima e descubram o centro.'),
    tip: T('Quien encuentre todas las pistas elige el helado.', 'Whoever finds every clue chooses the ice cream.', 'Celui qui trouve tous les indices choisit la glace.', 'Wer alle Rätsel löst, sucht das Eis aus.', 'Chi trova tutti gli indizi sceglie il gelato.', '找齐所有线索的人来挑冰淇淋。', 'Kto rozwiąże wszystkie zagadki, wybiera lody.', 'Quem encontrar todas as pistas escolhe o sorvete.'),
    notes: {
      setas: T('¿Cuántas setas gigantes hay? (Solución: seis)', 'How many giant mushrooms are there? (Answer: six)', 'Combien y a-t-il de champignons géants ? (Réponse : six)', 'Wie viele Riesenpilze gibt es? (Lösung: sechs)', 'Quanti funghi giganti ci sono? (Soluzione: sei)', '这里有几朵巨型蘑菇？（答案：六朵）', 'Ile jest gigantycznych grzybów? (Odpowiedź: sześć)', 'Quantos cogumelos gigantes há? (Resposta: seis)'),
      cabezarey: T('Un rey vigila la calle desde la pared. ¿Quién encuentra su cabeza?', 'A king watches the street from a wall. Who can find his head?', 'Un roi surveille la rue depuis un mur. Qui trouvera sa tête ?', 'Ein König bewacht die Straße von der Wand aus. Wer findet seinen Kopf?', 'Un re sorveglia la strada dal muro. Chi trova la sua testa?', '有位国王在墙上注视着街道，谁能找到他的头像？', 'Król pilnuje ulicy ze ściany. Kto znajdzie jego głowę?', 'Um rei vigia a rua a partir da parede. Quem encontra a cabeça dele?'),
      salvador: T('Un escultor de bronce mira hacia la iglesia. ¿Cómo se llama? (Solución: Martínez Montañés)', 'A bronze sculptor stands in the square. What is his name? (Answer: Martínez Montañés)', 'Un sculpteur en bronze se tient sur la place. Comment s’appelle-t-il ? (Réponse : Martínez Montañés)', 'Auf dem Platz steht ein Bildhauer aus Bronze. Wie heißt er? (Lösung: Martínez Montañés)', 'Nella piazza c’è uno scultore di bronzo. Come si chiama? (Soluzione: Martínez Montañés)', '广场上有一位雕塑家的铜像，他叫什么名字？（答案：Martínez Montañés）', 'Na placu stoi rzeźbiarz z brązu. Jak się nazywa? (Odpowiedź: Martínez Montañés)', 'Há um escultor de bronze na praça. Como se chama? (Resposta: Martínez Montañés)'),
      sanfrancisco: T('Buscar el símbolo NO8DO en el Ayuntamiento, las farolas o el suelo. El 8 es una madeja de lana.', 'Look for the NO8DO symbol on the City Hall, the lamp posts or the ground. The 8 is a skein of wool.', 'Chercher le symbole NO8DO sur l’hôtel de ville, les réverbères ou le sol. Le 8 est un écheveau de laine.', 'Sucht das Zeichen NO8DO am Rathaus, an Laternen oder am Boden. Die 8 ist ein Wollstrang.', 'Cercare il simbolo NO8DO sul municipio, sui lampioni o a terra. L’8 è una matassa di lana.', '在市政厅、路灯或地面上找 NO8DO 标志。中间的 8 是一束毛线。', 'Szukajcie znaku NO8DO na ratuszu, latarniach lub chodniku. Ósemka to motek wełny.', 'Procurar o símbolo NO8DO na prefeitura, nos postes ou no chão. O 8 é uma meada de lã.'),
      catedral: T('En lo más alto de la Giralda hay una figura que gira con el viento: el Giraldillo. ¿Hacia dónde mira hoy?', 'At the very top of the Giralda a figure turns with the wind: the Giraldillo. Which way is it facing today?', 'Tout en haut de la Giralda, une figure tourne avec le vent : le Giraldillo. Où regarde-t-elle aujourd’hui ?', 'Ganz oben auf der Giralda dreht sich eine Figur im Wind: der Giraldillo. Wohin schaut sie heute?', 'In cima alla Giralda una figura gira con il vento: il Giraldillo. Dove guarda oggi?', 'Giralda 塔顶有个随风转动的人像 Giraldillo，今天它朝哪边？', 'Na samym szczycie Giraldy figura obraca się na wietrze: Giraldillo. W którą stronę dziś patrzy?', 'No alto da Giralda há uma figura que gira com o vento: o Giraldillo. Para onde olha hoje?'),
      alcazar: T('¿Qué animal guarda la puerta del palacio? (Solución: un león)', 'Which animal guards the palace gate? (Answer: a lion)', 'Quel animal garde la porte du palais ? (Réponse : un lion)', 'Welches Tier bewacht das Palasttor? (Lösung: ein Löwe)', 'Quale animale fa la guardia alla porta del palazzo? (Soluzione: un leone)', '是什么动物守卫着王宫大门？（答案：狮子）', 'Jakie zwierzę strzeże bramy pałacu? (Odpowiedź: lew)', 'Que animal guarda a porta do palácio? (Resposta: um leão)'),
      reinoso: T('¿Quién consigue tocar las dos paredes a la vez? En su punto más estrecho mide 106 cm.', 'Who can touch both walls at once? It is 106 cm at its narrowest.', 'Qui peut toucher les deux murs à la fois ? 106 cm au plus étroit.', 'Wer kann beide Wände gleichzeitig berühren? An der engsten Stelle sind es 106 cm.', 'Chi riesce a toccare i due muri insieme? Nel punto più stretto misura 106 cm.', '谁能同时摸到两边的墙？最窄处只有 106 厘米。', 'Kto dotknie obu ścian naraz? W najwęższym miejscu ma 106 cm.', 'Quem consegue tocar nas duas paredes ao mesmo tempo? No ponto mais estreito tem 106 cm.'),
    },
  },
  atardecer: {
    title: T('Atardecer junto al río', 'Sunset by the river', 'Coucher de soleil au bord du fleuve', 'Sonnenuntergang am Fluss', 'Tramonto sul fiume', '河畔日落', 'Zachód słońca nad rzeką', 'Pôr do sol junto ao rio'),
    why: T('La Torre del Oro, dos puentes y la calle Betis con la última luz del día.', 'The Torre del Oro, two bridges and Calle Betis in the last light of the day.', 'La Torre del Oro, deux ponts et la calle Betis aux dernières lueurs du jour.', 'Torre del Oro, zwei Brücken und die Calle Betis im letzten Tageslicht.', 'La Torre del Oro, due ponti e calle Betis nell’ultima luce del giorno.', '在一天最后的光线中欣赏黄金塔、两座桥和 Betis 街。', 'Torre del Oro, dwa mosty i ulica Betis w ostatnim świetle dnia.', 'A Torre del Oro, duas pontes e a rua Betis com a última luz do dia.'),
    notes: {
      santelmo: T('Desde el puente se ve la Torre del Oro reflejada en el agua.', 'From the bridge you see the Torre del Oro reflected in the water.', 'Depuis le pont, on voit la Torre del Oro se refléter dans l’eau.', 'Von der Brücke sieht man die Torre del Oro im Wasser gespiegelt.', 'Dal ponte si vede la Torre del Oro riflessa nell’acqua.', '从桥上可以看到黄金塔在水中的倒影。', 'Z mostu widać Torre del Oro odbijającą się w wodzie.', 'Da ponte vê-se a Torre del Oro refletida na água.'),
      betis: T('El mejor sitio para sentarse a ver cómo se dora la otra orilla.', 'The best place to sit and watch the far bank turn gold.', 'Le meilleur endroit pour s’asseoir et voir l’autre rive se dorer.', 'Der beste Platz, um zuzusehen, wie das andere Ufer golden wird.', 'Il posto migliore per sedersi a guardare l’altra riva tingersi d’oro.', '最适合坐下来，看对岸慢慢染上金色。', 'Najlepsze miejsce, by usiąść i patrzeć, jak drugi brzeg się złoci.', 'O melhor lugar para se sentar e ver a outra margem ficar dourada.'),
      puentetriana: T('Se vuelve por el puente con las luces ya encendidas.', 'Head back over the bridge with the lights already on.', 'On rentre par le pont, une fois les lumières allumées.', 'Zurück geht es über die Brücke, wenn schon die Lichter brennen.', 'Si torna attraversando il ponte con le luci già accese.', '灯光亮起时，从桥上走回来。', 'Powrót przez most, gdy świecą się już światła.', 'O regresso é pela ponte, já com as luzes acesas.'),
    },
  },
  imprescindibles: {
    title: T('Lo imprescindible', 'The essentials', 'Les incontournables', 'Die Highlights', 'Gli imperdibili', '必看景点', 'To, co najważniejsze', 'O imprescindível'),
    why: T('Los grandes monumentos en un solo paseo, ideal para el primer día.', 'The great monuments in a single walk, ideal for your first day.', 'Les grands monuments en une seule balade, idéale le premier jour.', 'Die großen Sehenswürdigkeiten in einem Spaziergang, ideal für den ersten Tag.', 'I grandi monumenti in una sola passeggiata, ideale per il primo giorno.', '一次走遍主要古迹，最适合第一天。', 'Najważniejsze zabytki na jednym spacerze, idealnie na pierwszy dzień.', 'Os grandes monumentos num só passeio, ideal para o primeiro dia.'),
    tip: T('El tiempo cuenta verlos por fuera. Para entrar en la Catedral o el Alcázar conviene reservar.', 'The time covers seeing them from outside. To go into the Cathedral or the Alcázar, book ahead.', 'La durée compte la visite extérieure. Pour entrer à la Cathédrale ou à l’Alcázar, mieux vaut réserver.', 'Die Zeit gilt für die Besichtigung von außen. Für Kathedrale und Alcázar besser vorab reservieren.', 'Il tempo considera la vista dall’esterno. Per entrare in Cattedrale o all’Alcázar conviene prenotare.', '所列时间仅含外观游览。进入大教堂或王宫建议提前预订。', 'Czas dotyczy oglądania z zewnątrz. Wejście do katedry lub Alcázaru warto zarezerwować.', 'O tempo é para vê-los por fora. Para entrar na Catedral ou no Alcázar convém reservar.'),
  },
  macarena: {
    title: T('Sevilla de barrio: Alameda y Macarena', 'Local Seville: Alameda and Macarena', 'Séville côté quartier : Alameda et Macarena', 'Sevillas Viertel: Alameda und Macarena', 'La Siviglia di quartiere: Alameda e Macarena', '街坊塞维利亚：Alameda 与 Macarena', 'Sewilla lokalna: Alameda i Macarena', 'Sevilha de bairro: Alameda e Macarena'),
    why: T('Mercado, murallas y terrazas donde se mezclan familias y vecinos.', 'A market, city walls and café terraces shared by families and locals.', 'Marché, remparts et terrasses où se mêlent familles et habitants.', 'Markt, Stadtmauer und Terrassen, wo sich Familien und Nachbarn treffen.', 'Mercato, mura e terrazze dove si incontrano famiglie e vicini.', '市场、城墙，还有街坊和家庭常去的露天座位。', 'Targ, mury i ogródki kawiarniane pełne rodzin i sąsiadów.', 'Mercado, muralhas e esplanadas onde se misturam famílias e vizinhos.'),
    notes: {
      mercadoferia: T('De lunes a sábado por la mañana. Los jueves hay además un rastro en la calle Feria.', 'Monday to Saturday mornings. On Thursdays there is also a flea market along Calle Feria.', 'Du lundi au samedi matin. Le jeudi, il y a aussi un marché aux puces calle Feria.', 'Montag bis Samstag vormittags. Donnerstags gibt es außerdem einen Flohmarkt in der Calle Feria.', 'Dal lunedì al sabato mattina. Il giovedì c’è anche un mercatino delle pulci in calle Feria.', '周一至周六上午营业。周四 Feria 街上还有跳蚤市场。', 'Od poniedziałku do soboty rano. W czwartki na ulicy Feria jest też pchli targ.', 'De segunda a sábado de manhã. Às quintas há também uma feira de antiguidades na rua Feria.'),
      alameda: T('Columpios y fuentes para los niños, terrazas para los mayores.', 'Swings and fountains for the children, café terraces for the grown-ups.', 'Balançoires et fontaines pour les enfants, terrasses pour les grands.', 'Schaukeln und Brunnen für die Kinder, Terrassen für die Großen.', 'Altalene e fontane per i bambini, terrazze per i grandi.', '孩子有秋千和喷泉，大人有露天座位。', 'Huśtawki i fontanny dla dzieci, ogródki dla dorosłych.', 'Balanços e fontes para as crianças, esplanadas para os adultos.'),
    },
  },
  triana: {
    title: T('Triana, cerámica y flamenco', 'Triana, ceramics and flamenco', 'Triana, céramique et flamenco', 'Triana, Keramik und Flamenco', 'Triana, ceramica e flamenco', 'Triana：陶瓷与弗拉门戈', 'Triana, ceramika i flamenco', 'Triana, cerâmica e flamenco'),
    why: T('Al otro lado del puente: mercado, talleres de azulejos y mucho carácter.', 'Across the bridge: a market, tile workshops and plenty of character.', 'De l’autre côté du pont : marché, ateliers d’azulejos et beaucoup de caractère.', 'Jenseits der Brücke: Markt, Fliesenwerkstätten und viel Charakter.', 'Oltre il ponte: mercato, botteghe di azulejos e tanto carattere.', '过桥之后：市场、瓷砖作坊和浓浓的地方个性。', 'Po drugiej stronie mostu: targ, pracownie kafli i mnóstwo charakteru.', 'Do outro lado da ponte: mercado, oficinas de azulejos e muito caráter.'),
    tip: T('El mercado tiene más vida por la mañana.', 'The market is liveliest in the morning.', 'Le marché est plus animé le matin.', 'Auf dem Markt ist vormittags am meisten los.', 'Il mercato è più vivace al mattino.', '市场上午最热闹。', 'Na targu najwięcej dzieje się rano.', 'O mercado é mais animado de manhã.'),
  },
  parque: {
    title: T('Barcas, patos y palomas', 'Boats, ducks and doves', 'Barques, canards et colombes', 'Boote, Enten und Tauben', 'Barche, anatre e colombe', '划船、鸭子与鸽子', 'Łódki, kaczki i gołębie', 'Barcos, patos e pombas'),
    why: T('Una mañana en la Plaza de España y el parque de María Luisa, con sitio para correr.', 'A morning at Plaza de España and María Luisa Park, with room to run.', 'Une matinée à la Plaza de España et au parc de María Luisa, avec de la place pour courir.', 'Ein Vormittag an der Plaza de España und im Park María Luisa, mit viel Platz zum Toben.', 'Una mattina a Plaza de España e nel parco di María Luisa, con spazio per correre.', '在西班牙广场和 María Luisa 公园度过一个上午，孩子可以尽情奔跑。', 'Poranek na Plaza de España i w parku Marii Luizy, z miejscem do biegania.', 'Uma manhã na Plaza de España e no parque de María Luisa, com espaço para correr.'),
    tip: T('Si los niños se cansan, el tranvía T1 lleva del Prado de San Sebastián a Plaza Nueva.', 'If the children get tired, the T1 tram runs from Prado de San Sebastián to Plaza Nueva.', 'Si les enfants fatiguent, le tram T1 va du Prado de San Sebastián à Plaza Nueva.', 'Wenn die Kinder müde werden: Die Tram T1 fährt vom Prado de San Sebastián zur Plaza Nueva.', 'Se i bambini si stancano, il tram T1 va da Prado de San Sebastián a Plaza Nueva.', '孩子累了，可从 Prado de San Sebastián 乘 T1 电车到 Plaza Nueva。', 'Gdy dzieci się zmęczą, tramwaj T1 jedzie z Prado de San Sebastián na Plaza Nueva.', 'Se as crianças se cansarem, o bonde T1 vai do Prado de San Sebastián à Plaza Nueva.'),
    notes: {
      murillo: T('Sombra y un parque infantil en la entrada norte.', 'Shade and a playground at the north entrance.', 'De l’ombre et une aire de jeux à l’entrée nord.', 'Schatten und ein Spielplatz am Nordeingang.', 'Ombra e un’area giochi all’ingresso nord.', '树荫充足，北入口有儿童游乐区。', 'Cień i plac zabaw przy północnym wejściu.', 'Sombra e um parquinho na entrada norte.'),
      plazaespana: T('Barcas de remos en el canal (de pago, sin reserva) y puentes para cruzar corriendo.', 'Rowing boats on the canal (paid, no booking) and bridges to run across.', 'Barques sur le canal (payant, sans réservation) et ponts à traverser en courant.', 'Ruderboote auf dem Kanal (kostenpflichtig, ohne Reservierung) und Brücken zum Rennen.', 'Barche a remi sul canale (a pagamento, senza prenotazione) e ponti da attraversare di corsa.', '运河上可划船（付费，无需预订），还有小桥可以跑来跑去。', 'Łódki na kanale (płatne, bez rezerwacji) i mostki do biegania.', 'Barcos a remo no canal (pago, sem reserva) e pontes para atravessar correndo.'),
      patos: T('Un estanque con patos y columpios al lado.', 'A pond with ducks, and swings close by.', 'Un étang avec des canards et des jeux juste à côté.', 'Ein Teich mit Enten und Spielplätze gleich daneben.', 'Uno stagno con le anatre e un’area giochi accanto.', '有鸭子的池塘，旁边就是儿童游乐设施。', 'Staw z kaczkami, a obok plac zabaw.', 'Um lago com patos e um parquinho ao lado.'),
      plazaamerica: T('Los sevillanos la llaman el parque de las palomas.', 'Locals call it the doves’ park.', 'Les Sévillans l’appellent le parc aux colombes.', 'Die Sevillaner nennen ihn den Taubenpark.', 'I sivigliani lo chiamano il parco delle colombe.', '当地人称它为“鸽子公园”。', 'Sewilczycy nazywają go parkiem gołębi.', 'Os sevilhanos chamam-lhe o parque das pombas.'),
    },
  },
};

// Nombres de parada propios; el resto usa el título del itinerario (POIS).
export const STOP_NAME: Record<string, L8> = {
  alfalfa: same('Plaza de la Alfalfa'),
  salvador: same('Plaza del Salvador'),
  setas: same('Las Setas'),
  sanfrancisco: same('Plaza de San Francisco'),
  reinoso: same('Calle Reinoso'),
  susona: same('Calle Susona'),
  agua: same('Callejón del Agua'),
  refinadores: same('Plaza de los Refinadores'),
  cabezarey: same('Calle Cabeza del Rey Don Pedro'),
  santelmo: same('Puente de San Telmo'),
  betis: same('Calle Betis'),
  puentetriana: T('Puente de Triana', 'Triana Bridge', 'Pont de Triana', 'Triana-Brücke', 'Ponte di Triana', 'Triana 桥', 'Most Triana', 'Ponte de Triana'),
  plazaespana: T('Plaza de España', 'Plaza de España', 'Plaza de España', 'Plaza de España', 'Plaza de España', '西班牙广场', 'Plaza de España', 'Plaza de España'),
  patos: T('Isleta de los Patos', 'Duck pond (Isleta de los Patos)', 'Étang aux canards (Isleta de los Patos)', 'Ententeich (Isleta de los Patos)', 'Laghetto delle anatre (Isleta de los Patos)', '鸭子池塘（Isleta de los Patos）', 'Staw z kaczkami (Isleta de los Patos)', 'Lago dos patos (Isleta de los Patos)'),
  plazaamerica: same('Plaza de América'),
  mercadoferia: T('Mercado de la Feria', 'Feria Market', 'Marché de la Feria', 'Markt Mercado de la Feria', 'Mercato della Feria', 'Feria 市场', 'Targ Feria', 'Mercado da Feria'),
};
// Audioguía de Rocío de cada parada
export const STOP_GUIDE: Record<string, string> = {
  catedral: '01', alcazar: '02', plazaespana: '03', duenas: '05', salvador: '06', santacruz: '08', puentetriana: '09',
  torreoro: '10', macarena: '11', alameda: '12', setas: '13', sanbartolome: '14',
};

export interface WalkUI {
  title: string; intro: string; all: string; parejas: string; familias: string; withStops: string;
  tip: string; itineraries: string; seeAll: string; note: string; sunset: (sun: string, leave: string) => string;
}
export const WALK_UI: Record<Language, WalkUI> = {
  es: { title: 'Rutas a pie desde el apartamento', intro: 'Salen de su puerta y terminan en ella. Las hay para parejas y para familias con niños.', all: 'Todas', parejas: 'En pareja', familias: 'Con niños', withStops: 'con paradas', tip: 'Consejo', itineraries: '¿Tiene el día entero? Itinerarios de 1 a 6 días', seeAll: 'Ver las rutas a pie', note: 'Tiempos aproximados. En verano, mejor a primera hora o al caer la tarde.', sunset: (s, l) => `Hoy el sol se pone a las ${s}. Conviene salir hacia las ${l}.` },
  en: { title: 'Walks from the apartment', intro: 'They start and end at your door. Some are made for couples, others for families with children.', all: 'All', parejas: 'For couples', familias: 'With children', withStops: 'with stops', tip: 'Tip', itineraries: 'Got the whole day? Itineraries for 1 to 6 days', seeAll: 'See the walks', note: 'Times are approximate. In summer, go early or in the evening.', sunset: (s, l) => `Today the sun sets at ${s}. Leave at around ${l}.` },
  fr: { title: 'Balades à pied depuis l’appartement', intro: 'Elles partent de votre porte et y reviennent. Certaines sont pour les couples, d’autres pour les familles avec enfants.', all: 'Toutes', parejas: 'En couple', familias: 'Avec enfants', withStops: 'avec les arrêts', tip: 'Conseil', itineraries: 'Toute la journée ? Itinéraires de 1 à 6 jours', seeAll: 'Voir les balades', note: 'Durées approximatives. En été, partez tôt ou en fin de journée.', sunset: (s, l) => `Aujourd’hui le soleil se couche à ${s}. Partez vers ${l}.` },
  de: { title: 'Spaziergänge ab der Wohnung', intro: 'Sie beginnen und enden an Ihrer Tür. Es gibt welche für Paare und für Familien mit Kindern.', all: 'Alle', parejas: 'Zu zweit', familias: 'Mit Kindern', withStops: 'mit Stopps', tip: 'Tipp', itineraries: 'Den ganzen Tag Zeit? Routen für 1 bis 6 Tage', seeAll: 'Spaziergänge ansehen', note: 'Zeiten sind Richtwerte. Im Sommer besser früh oder abends.', sunset: (s, l) => `Heute geht die Sonne um ${s} unter. Gehen Sie gegen ${l} los.` },
  it: { title: 'Passeggiate dall’appartamento', intro: 'Partono dalla sua porta e vi ritornano. Ce ne sono per coppie e per famiglie con bambini.', all: 'Tutte', parejas: 'In coppia', familias: 'Con bambini', withStops: 'con soste', tip: 'Consiglio', itineraries: 'Ha tutta la giornata? Itinerari da 1 a 6 giorni', seeAll: 'Vedi le passeggiate', note: 'Tempi approssimativi. In estate meglio presto o verso sera.', sunset: (s, l) => `Oggi il sole tramonta alle ${s}. Conviene uscire verso le ${l}.` },
  zh: { title: '从公寓出发的步行路线', intro: '从您的门口出发，再回到门口。有适合情侣的，也有适合带孩子家庭的。', all: '全部', parejas: '情侣', familias: '带孩子', withStops: '含停留', tip: '小贴士', itineraries: '有一整天？查看 1 至 6 天行程', seeAll: '查看步行路线', note: '时间仅供参考。夏季建议清晨或傍晚出行。', sunset: (s, l) => `今天日落时间为 ${s}，建议 ${l} 左右出发。` },
  pl: { title: 'Spacery od apartamentu', intro: 'Zaczynają się i kończą pod drzwiami apartamentu. Są trasy dla par i dla rodzin z dziećmi.', all: 'Wszystkie', parejas: 'We dwoje', familias: 'Z dziećmi', withStops: 'z postojami', tip: 'Wskazówka', itineraries: 'Masz cały dzień? Plany na 1 do 6 dni', seeAll: 'Zobacz spacery', note: 'Czasy są orientacyjne. Latem najlepiej wcześnie rano lub wieczorem.', sunset: (s, l) => `Dziś słońce zachodzi o ${s}. Najlepiej wyjść około ${l}.` },
  pt: { title: 'Passeios a pé a partir do apartamento', intro: 'Começam e terminam à sua porta. Há passeios para casais e para famílias com crianças.', all: 'Todos', parejas: 'A dois', familias: 'Com crianças', withStops: 'com paradas', tip: 'Dica', itineraries: 'Tem o dia inteiro? Roteiros de 1 a 6 dias', seeAll: 'Ver os passeios a pé', note: 'Tempos aproximados. No verão, melhor cedo ou ao fim da tarde.', sunset: (s, l) => `Hoje o sol se põe às ${s}. Convém sair por volta das ${l}.` },
};

export interface Walk {
  id: WalkId;
  audiences: Audience[];
  guide: string;        // audioguía cuya foto ilustra la ruta
  stops: { place: string; minutes: number; coords: LatLng }[];
  legs: number[];       // metros de cada tramo, incluida la vuelta a casa
  metres: number;
  walkMinutes: number;
  totalMinutes: number;
  line: string;         // trazado codificado
  mapsUrl: string;
}

const PACE = 75; // m/min, como en los itinerarios
const round5 = (n: number) => Math.round(n / 5) * 5;
export const legMinutes = (m: number) => Math.max(1, Math.round(m / PACE));

/** Rutas de un apartamento, de la más corta a la más larga. */
export function walksFor(apartment: Apartment): Walk[] {
  const places = source.places as unknown as Record<string, LatLng>;
  const home = (source.homes as unknown as Record<Apartment, LatLng>)[apartment];
  return source.routes.map((r) => {
    const id = r.id as WalkId;
    const m = (measured as Record<WalkId, Record<Apartment, { legs: number[]; line: string }>>)[id][apartment];
    const stops = (r.stops[apartment] as [string, number][]).map(([place, minutes]) => ({ place, minutes, coords: places[place] }));
    const metres = m.legs.reduce((a, b) => a + b, 0);
    const h = home.join(',');
    return {
      id,
      audiences: r.for as Audience[],
      guide: r.guide[apartment],
      stops,
      legs: m.legs,
      metres,
      walkMinutes: round5(metres / PACE),
      totalMinutes: round5(metres / PACE + stops.reduce((a, s) => a + s.minutes, 0)),
      line: m.line,
      mapsUrl: `https://www.google.com/maps/dir/?api=1&origin=${h}&destination=${h}&travelmode=walking&waypoints=${encodeURIComponent(stops.map((s) => s.coords.join(',')).join('|'))}`,
    };
  }).sort((a, b) => a.totalMinutes - b.totalMinutes);
}

/** Decodifica el trazado (formato «encoded polyline», precisión 5). */
export function decodeLine(line: string): LatLng[] {
  const out: LatLng[] = [];
  let i = 0, lat = 0, lng = 0;
  const next = () => {
    let shift = 0, result = 0, b: number;
    do { b = line.charCodeAt(i++) - 63; result |= (b & 0x1f) << shift; shift += 5; } while (b >= 0x20);
    return result & 1 ? ~(result >> 1) : result >> 1;
  };
  while (i < line.length) { lat += next(); lng += next(); out.push([lat / 1e5, lng / 1e5]); }
  return out;
}

/** Puesta de sol en Sevilla (fórmula de la NOAA, error de un par de minutos). */
export function sunsetInSeville(date: Date): Date {
  const LAT = 37.386, LNG = -5.992, rad = Math.PI / 180;
  const day = Math.floor((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - Date.UTC(date.getFullYear(), 0, 0)) / 86400000);
  const g = (2 * Math.PI / 365) * (day - 1 + 0.25);
  const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(LAT * rad) * Math.cos(dec)) - Math.tan(LAT * rad) * Math.tan(dec)) / rad;
  const utcMin = 720 - 4 * (LNG - ha) - eq;
  return new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) + utcMin * 60000);
}
export const sevilleTime = (d: Date) => d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' });

/** Hora de salida para llegar a la calle Betis unos 20 minutos antes de la puesta de sol. */
export function sunsetPlan(walk: Walk, today: Date): { sunset: string; leave: string } | null {
  const at = walk.stops.findIndex((s) => s.place === 'betis');
  if (at < 0) return null;
  const sun = sunsetInSeville(today);
  const before = walk.legs.slice(0, at + 1).reduce((a, m) => a + m, 0) / PACE + walk.stops.slice(0, at).reduce((a, s) => a + s.minutes, 0) + 20;
  const leave = new Date(Math.floor((sun.getTime() - before * 60000) / 300000) * 300000);
  return { sunset: sevilleTime(sun), leave: sevilleTime(leave) };
}
