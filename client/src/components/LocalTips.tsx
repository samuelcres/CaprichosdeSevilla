// Pestaña «Consejos locales» de Comer y Visitar: bloques desplegables con recomendaciones prácticas.
// Por ahora: qué pedir, cómo se come aquí y azoteas y miradores (con mapa). Pensado para ir añadiendo
// más bloques (dulces, con niños, excursiones, compras…) sin tocar el menú.
import { Suspense, lazy, useState, type ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Footprints, Loader2, MapPinned, Navigation, ExternalLink, Utensils, Clock, Sunset, Lightbulb } from 'lucide-react';
import type { Apartment, Language } from '@/lib/i18n';
import { walkMinutes, type Restaurant } from '@/lib/restaurantData';
import { APARTMENT_COORDS } from '@/lib/audioguiasContent';
import heroImg from '@assets/tips/skyline.webp';
import tapasImg from '@assets/tips/tapas.webp';
import setasImg from '@assets/tips/setas.webp';
import torreoroImg from '@assets/tips/torreoro.webp';
import plazaImg from '@assets/tips/plazaespana.webp';
import giraldaImg from '@assets/tips/giralda.webp';
import betisImg from '@assets/tips/betis.webp';
import trianaImg from '@assets/tips/triana.webp';

const PlacesMap = lazy(() => import('./PlacesMap'));

type L = Record<Language, string>;
const T = (es: string, en: string, fr: string, de: string, it: string, zh: string, pl: string, pt: string): L => ({ es, en, fr, de, it, zh, pl, pt });
const tr = (x: L, lang: Language) => x[lang] ?? x.en;

export const TIPS_TAB: L = T('Consejos locales', 'Local tips', 'Conseils locaux', 'Insider-Tipps', 'Consigli locali', '本地贴士', 'Rady od miejscowych', 'Dicas locais');

const UI = {
  title: TIPS_TAB,
  intro: T('Lo que te diría un sevillano: qué pedir, cómo funcionan los bares y dónde ver la ciudad desde arriba.',
    'What a local would tell you: what to order, how bars work here and where to see the city from above.',
    'Ce que vous dirait un Sévillan : quoi commander, comment fonctionnent les bars et où voir la ville d’en haut.',
    'Was dir ein Einheimischer sagen würde: was man bestellt, wie die Bars funktionieren und wo man die Stadt von oben sieht.',
    'Quello che ti direbbe un sivigliano: cosa ordinare, come funzionano i bar e dove vedere la città dall’alto.',
    '本地人会告诉你的：点什么、酒吧怎么运作、在哪里俯瞰城市。',
    'To, co powiedziałby ci ktoś stąd: co zamówić, jak działają tu bary i skąd zobaczyć miasto z góry.',
    'O que um sevilhano lhe diria: o que pedir, como funcionam os bares daqui e de onde ver a cidade do alto.'),
  dishes: T('Qué pedir en Sevilla', 'What to order in Seville', 'Quoi commander à Séville', 'Was man in Sevilla bestellt', 'Cosa ordinare a Siviglia', '在塞维利亚点什么', 'Co zamówić w Sewilli', 'O que pedir em Sevilha'),
  eat: T('Platos y tapas', 'Dishes & tapas', 'Plats et tapas', 'Gerichte & Tapas', 'Piatti e tapas', '菜肴与 tapas', 'Dania i tapas', 'Pratos e tapas'),
  drink: T('Para beber', 'To drink', 'À boire', 'Zum Trinken', 'Da bere', '饮品', 'Do picia', 'Para beber'),
  customs: T('Cómo se come aquí', 'How eating out works here', 'Comment on mange ici', 'So isst man hier', 'Come si mangia qui', '这里怎么吃饭', 'Jak się tu jada na mieście', 'Como funciona comer fora aqui'),
  views: T('Azoteas y miradores', 'Rooftops & viewpoints', 'Rooftops et belvédères', 'Dachterrassen & Aussichtspunkte', 'Terrazze e belvedere', '天台与观景点', 'Tarasy i punkty widokowe', 'Terraços e miradouros'),
  viewsIntro: T('Los mejores sitios para ver Sevilla desde arriba o al atardecer. Los números son los del mapa.',
    'The best places to see Seville from above or at sunset. Numbers match the map.',
    'Les meilleurs endroits pour voir Séville d’en haut ou au coucher du soleil. Les numéros sont ceux de la carte.',
    'Die besten Orte, um Sevilla von oben oder bei Sonnenuntergang zu sehen. Die Nummern entsprechen der Karte.',
    'I posti migliori per vedere Siviglia dall’alto o al tramonto. I numeri sono quelli della mappa.',
    '俯瞰塞维利亚或看日落的最佳地点，编号与地图一致。',
    'Najlepsze miejsca, by zobaczyć Sewillę z góry lub o zachodzie słońca. Numery odpowiadają mapie.',
    'Os melhores lugares para ver Sevilha do alto ou ao pôr do sol. Os números correspondem ao mapa.'),
  map: T('Ver en el mapa', 'Show on map', 'Voir sur la carte', 'Auf der Karte', 'Vedi sulla mappa', '在地图上查看', 'Pokaż na mapie', 'Ver no mapa'),
  hideMap: T('Ocultar mapa', 'Hide map', 'Masquer la carte', 'Karte ausblenden', 'Nascondi mappa', '隐藏地图', 'Ukryj mapę', 'Ocultar mapa'),
  go: T('Cómo llegar', 'Directions', 'Itinéraire', 'Route', 'Indicazioni', '路线', 'Jak dojść', 'Como chegar'),
  more: T('Horarios', 'Opening times', 'Horaires', 'Öffnungszeiten', 'Orari', '开放时间', 'Godziny otwarcia', 'Horários'),
  walk: T('min a pie', 'min walk', 'min à pied', 'Min. zu Fuß', 'min a piedi', '分钟步行', 'min pieszo', 'min a pé'),
  free: T('Gratis', 'Free', 'Gratuit', 'Gratis', 'Gratis', '免费', 'Bezpłatnie', 'Grátis'),
  paid: T('Con entrada', 'Ticket needed', 'Entrée payante', 'Mit Eintritt', 'A pagamento', '需门票', 'Wymagany bilet', 'Precisa de ingresso'),
  donation: T('Donativo', 'By donation', 'Sur donation', 'Gegen Spende', 'Offerta libera', '自愿捐款', 'Datki dobrowolne', 'Contribuição voluntária'),
  drinkOnly: T('Consumición', 'Buy a drink', 'Consommation', 'Mit Getränk', 'Consumazione', '需消费', 'Zamów napój', 'Peça uma bebida'),
};

// ───────── Qué pedir ─────────
const DISHES: { icon: string; name: L; text: L }[] = [
  { icon: '🍅', name: T('Salmorejo', 'Salmorejo', 'Salmorejo', 'Salmorejo', 'Salmorejo', '冷番茄浓汤（Salmorejo）', 'Salmorejo', 'Salmorejo'),
    text: T('Crema fría de tomate, pan y aceite de oliva, con huevo y jamón por encima.', 'Cold, thick tomato, bread and olive-oil cream topped with egg and ham.', 'Crème froide de tomate, pain et huile d’olive, avec œuf et jambon.', 'Kalte, cremige Tomatensuppe mit Brot und Olivenöl, mit Ei und Schinken.', 'Crema fredda di pomodoro, pane e olio d’oliva, con uovo e prosciutto.', '番茄、面包和橄榄油做成的冷浓汤，上面撒鸡蛋和火腿。', 'Zimny, gęsty krem z pomidorów, chleba i oliwy, podany z jajkiem i szynką.', 'Creme frio e espesso de tomate, pão e azeite, coberto com ovo e presunto.') },
  { icon: '🥬', name: T('Espinacas con garbanzos', 'Spinach with chickpeas', 'Épinards aux pois chiches', 'Spinat mit Kichererbsen', 'Spinaci con ceci', '鹰嘴豆菠菜', 'Szpinak z ciecierzycą', 'Espinafres com grão-de-bico'),
    text: T('El guiso sevillano por excelencia, con comino y pimentón. Apto para vegetarianos.', 'The classic Sevillian stew, with cumin and paprika. Vegetarian.', 'Le ragoût sévillan par excellence, au cumin et paprika. Végétarien.', 'Der sevillanische Klassiker mit Kreuzkümmel und Paprika. Vegetarisch.', 'Lo stufato sivigliano per eccellenza, con cumino e paprika. Vegetariano.', '塞维利亚经典炖菜，加孜然和红椒粉，素食。', 'Klasyczne sewilskie danie duszone z kuminem i papryką. Wegetariańskie.', 'O guisado sevilhano clássico, com cominho e páprica. Vegetariano.') },
  { icon: '🥪', name: T('Montadito de pringá', 'Pringá montadito', 'Montadito de pringá', 'Montadito de pringá', 'Montadito de pringá', '炖肉小面包（Pringá）', 'Montadito z pringá', 'Montadito de pringá'),
    text: T('Panecillo caliente relleno de la carne del cocido. Muy de barra.', 'A warm little roll filled with slow-cooked stew meats. A bar classic.', 'Petit pain chaud garni des viandes du pot-au-feu. Un classique de comptoir.', 'Warmes Brötchen mit dem Fleisch aus dem Eintopf. Ein Theken-Klassiker.', 'Panino caldo con la carne del bollito. Un classico da bancone.', '夹着炖肉的热小面包，吧台经典。', 'Ciepła bułeczka z mięsem z długo gotowanego gulaszu. Klasyka barów.', 'Um pãozinho quente recheado com as carnes de um cozido lento. Um clássico dos bares.') },
  { icon: '🍖', name: T('Carrillada', 'Pork cheeks (carrillada)', 'Joues de porc (carrillada)', 'Schweinebäckchen (Carrillada)', 'Guancia di maiale (carrillada)', '炖猪脸肉', 'Policzki wieprzowe (carrillada)', 'Bochechas de porco (carrillada)'),
    text: T('Carrillera de cerdo ibérico guisada a fuego lento; se deshace.', 'Iberian pork cheeks slow-cooked until they melt.', 'Joues de porc ibérique mijotées, fondantes.', 'Iberische Schweinebäckchen, langsam geschmort, butterzart.', 'Guancia di maiale iberico cotta a lungo, si scioglie in bocca.', '慢炖伊比利亚猪脸肉，入口即化。', 'Policzki z iberyjskiej świni duszone, aż rozpływają się w ustach.', 'Bochechas de porco ibérico cozidas lentamente até desmancharem.') },
  { icon: '🐟', name: T('Pescaíto frito y adobo', 'Fried fish & adobo', 'Friture et adobo', 'Frittierter Fisch & Adobo', 'Pesce fritto e adobo', '炸鱼与腌炸鲨鱼', 'Smażone ryby i adobo', 'Peixe frito e adobo'),
    text: T('Pescado frito andaluz; prueba el cazón en adobo (marinado con comino y vinagre).', 'Andalusian fried fish; try cazón en adobo (dogfish marinated with cumin and vinegar).', 'Friture andalouse ; goûtez le cazón en adobo (roussette marinée au cumin et vinaigre).', 'Andalusischer Backfisch; probier cazón en adobo (Hundshai, mariniert mit Kreuzkümmel und Essig).', 'Frittura andalusa; prova il cazón en adobo (palombo marinato con cumino e aceto).', '安达卢西亚炸鱼，推荐孜然醋腌炸鲨鱼（cazón en adobo）。', 'Andaluzyjska smażona ryba; spróbuj cazón en adobo (rekinek marynowany z kuminem i octem).', 'Peixe frito à andaluza; prove o cazón en adobo (cação marinado com cominho e vinagre).') },
  { icon: '🥩', name: T('Solomillo al whisky', 'Pork in whisky sauce', 'Filet au whisky', 'Filet in Whiskysauce', 'Filetto al whisky', '威士忌酱里脊', 'Wieprzowina w sosie whisky', 'Porco ao molho de uísque'),
    text: T('Un clásico de Sevilla: solomillo de cerdo con ajo, aceite y whisky. Moja pan.', 'A Seville classic: pork tenderloin with garlic, olive oil and whisky. Dip your bread.', 'Un classique de Séville : filet de porc à l’ail, huile et whisky. Trempez le pain.', 'Ein Sevilla-Klassiker: Schweinefilet mit Knoblauch, Öl und Whisky. Brot eintunken!', 'Un classico di Siviglia: filetto di maiale con aglio, olio e whisky. Fai la scarpetta.', '塞维利亚经典：蒜香橄榄油威士忌猪里脊，记得蘸面包。', 'Sewilski klasyk: polędwiczka wieprzowa z czosnkiem, oliwą i whisky. Maczaj chleb w sosie.', 'Um clássico de Sevilha: lombo de porco com alho, azeite e uísque. Molhe o pão no molho.') },
  { icon: '🐖', name: T('Jamón ibérico', 'Iberian ham', 'Jambon ibérique', 'Iberischer Schinken', 'Prosciutto iberico', '伊比利亚火腿', 'Szynka iberyjska', 'Presunto ibérico'),
    text: T('Cortado a mano; pídelo en media ración con queso o picos (palitos de pan).', 'Hand-carved; order a half portion with cheese or picos (breadsticks).', 'Coupé au couteau ; en demi-portion avec du fromage ou des picos (gressins).', 'Von Hand geschnitten; als halbe Portion mit Käse oder Picos (Brotstangen).', 'Tagliato a mano; chiedilo in mezza porzione con formaggio o picos (grissini).', '手切火腿，可点半份，配奶酪或小面包棒。', 'Krojona ręcznie; zamów pół porcji z serem lub picos (paluszkami chlebowymi).', 'Cortado à mão; peça meia porção com queijo ou picos (palitinhos de pão).') },
  { icon: '🥔', name: T('Papas aliñás', 'Dressed potatoes', 'Pommes de terre assaisonnées', 'Angemachte Kartoffeln', 'Patate condite', '凉拌土豆', 'Ziemniaki „aliñás”', 'Batatas temperadas (aliñás)'),
    text: T('Patata cocida fría con cebolleta, perejil, aceite y vinagre; a veces con melva o atún.', 'Cold boiled potato with spring onion, parsley, oil and vinegar; sometimes with tuna.', 'Pommes de terre froides, oignon nouveau, persil, huile et vinaigre ; parfois avec du thon.', 'Kalte Kartoffeln mit Frühlingszwiebel, Petersilie, Öl und Essig; manchmal mit Thunfisch.', 'Patate lesse fredde con cipollotto, prezzemolo, olio e aceto; a volte con tonno.', '冷土豆拌葱、欧芹、油和醋，有时加金枪鱼。', 'Zimne gotowane ziemniaki z dymką, natką pietruszki, oliwą i octem; czasem z tuńczykiem.', 'Batata cozida fria com cebolinha, salsa, azeite e vinagre; às vezes com atum.') },
  { icon: '🥣', name: T('Gazpacho', 'Gazpacho', 'Gaspacho', 'Gazpacho', 'Gazpacho', '西班牙冷汤（Gazpacho）', 'Gazpacho', 'Gaspacho'),
    text: T('Sopa fría de tomate, pepino y pimiento, sobre todo en verano. Se puede beber en vaso.', 'Cold tomato, cucumber and pepper soup, mostly in summer. Often served in a glass.', 'Soupe froide de tomate, concombre et poivron, surtout l’été. Souvent servie en verre.', 'Kalte Suppe aus Tomate, Gurke und Paprika, vor allem im Sommer. Oft im Glas.', 'Zuppa fredda di pomodoro, cetriolo e peperone, soprattutto d’estate. Spesso in bicchiere.', '番茄黄瓜甜椒冷汤，夏天常见，常装在杯子里喝。', 'Zimna zupa z pomidorów, ogórka i papryki, głównie latem. Często podawana w szklance.', 'Sopa fria de tomate, pepino e pimentão, sobretudo no verão. Muitas vezes servida em copo.') },
  { icon: '🍞', name: T('Torrijas y dulces de convento', 'Torrijas & convent sweets', 'Torrijas et douceurs de couvent', 'Torrijas & Klostersüßes', 'Torrijas e dolci di convento', '炸面包片与修道院甜点', 'Torrijas i słodycze z klasztorów', 'Torrijas e doces de convento'),
    text: T('Pan empapado en leche o vino, frito y con miel (sobre todo en Semana Santa); y las yemas de las monjas.', 'Bread soaked in milk or wine, fried and drizzled with honey (mainly at Easter); and the nuns’ egg-yolk sweets.', 'Pain trempé dans du lait ou du vin, frit et au miel (surtout à Pâques) ; et les yemas des religieuses.', 'In Milch oder Wein getränktes, frittiertes Brot mit Honig (vor allem Ostern); und die Eigelb-Süßigkeiten der Nonnen.', 'Pane imbevuto di latte o vino, fritto e con miele (soprattutto a Pasqua); e le yemas delle suore.', '浸牛奶或酒后油炸再淋蜂蜜的面包（复活节最常见），还有修女做的蛋黄甜点。', 'Chleb namoczony w mleku lub winie, smażony i polany miodem (głównie na Wielkanoc); oraz słodycze z żółtek robione przez zakonnice.', 'Pão embebido em leite ou vinho, frito e regado com mel (sobretudo na Páscoa); e os doces de gema das freiras.') },
];

const DRINKS: { icon: string; name: L; text: L }[] = [
  { icon: '🍺', name: T('Una caña', 'A caña', 'Une caña', 'Eine Caña', 'Una caña', '一小杯啤酒（caña）', 'Caña', 'Uma caña'),
    text: T('Cerveza de barril en vaso pequeño, muy fría. Aquí lo normal es Cruzcampo.', 'Small, ice-cold draught beer. Cruzcampo is the local one.', 'Petite bière pression bien fraîche. Ici, c’est la Cruzcampo.', 'Kleines, eiskaltes Bier vom Fass. Hier trinkt man Cruzcampo.', 'Birra alla spina piccola e ghiacciata. Qui si beve Cruzcampo.', '小杯冰镇生啤，本地品牌是 Cruzcampo。', 'Małe, lodowato zimne piwo z beczki. Lokalna marka to Cruzcampo.', 'Chope pequeno e bem gelado. A cerveja local é a Cruzcampo.') },
  { icon: '🍷', name: T('Tinto de verano', 'Tinto de verano', 'Tinto de verano', 'Tinto de verano', 'Tinto de verano', '夏日红酒（Tinto de verano）', 'Tinto de verano', 'Tinto de verano'),
    text: T('Vino tinto con gaseosa y hielo: lo que bebe la gente de aquí (más que la sangría).', 'Red wine with lemon soda and ice – what locals drink (more than sangría).', 'Vin rouge, limonade et glaçons : ce que boivent les gens d’ici (plus que la sangria).', 'Rotwein mit Zitronenlimo und Eis – das trinken die Einheimischen (mehr als Sangría).', 'Vino rosso con gassosa e ghiaccio: quello che bevono i locali (più della sangria).', '红酒兑汽水加冰，本地人比桑格利亚喝得更多。', 'Czerwone wino z lemoniadą i lodem – to piją miejscowi (częściej niż sangrię).', 'Vinho tinto com refrigerante de limão e gelo – é o que os locais bebem (mais do que sangria).') },
  { icon: '🥂', name: T('Manzanilla y fino', 'Manzanilla & fino', 'Manzanilla et fino', 'Manzanilla & Fino', 'Manzanilla e fino', '曼萨尼亚与菲诺雪利酒', 'Manzanilla i fino', 'Manzanilla e fino'),
    text: T('Vinos blancos secos y muy fríos de Sanlúcar y Jerez; perfectos con pescaíto y jamón.', 'Dry, chilled sherries from Sanlúcar and Jerez; perfect with fried fish and ham.', 'Vins blancs secs bien frais de Sanlúcar et Jerez ; parfaits avec la friture et le jambon.', 'Trockene, gekühlte Sherrys aus Sanlúcar und Jerez; ideal zu Fisch und Schinken.', 'Sherry secchi e freddi di Sanlúcar e Jerez; perfetti con frittura e prosciutto.', '来自桑卢卡尔和赫雷斯的冰镇干型雪利酒，配炸鱼和火腿正好。', 'Wytrawne, schłodzone sherry z Sanlúcar i Jerez; idealne do smażonej ryby i szynki.', 'Xerezes secos e gelados de Sanlúcar e Jerez; perfeitos com peixe frito e presunto.') },
  { icon: '🍸', name: T('Vermut de grifo', 'Vermouth on tap', 'Vermouth à la pression', 'Wermut vom Fass', 'Vermut alla spina', '生啤式苦艾酒', 'Wermut z kranu', 'Vermute de torneira'),
    text: T('El aperitivo de antes de comer, con hielo y una rodaja de naranja.', 'The pre-lunch aperitif, with ice and a slice of orange.', 'L’apéritif d’avant le repas, avec glaçons et une tranche d’orange.', 'Der Aperitif vor dem Mittagessen, mit Eis und Orangenscheibe.', 'L’aperitivo prima di pranzo, con ghiaccio e una fetta d’arancia.', '午饭前的开胃酒，加冰和一片橙子。', 'Aperitif przed obiadem, z lodem i plasterkiem pomarańczy.', 'O aperitivo antes do almoço, com gelo e uma rodela de laranja.') },
  { icon: '🍹', name: T('Agua de Sevilla', 'Agua de Sevilla', 'Agua de Sevilla', 'Agua de Sevilla', 'Agua de Sevilla', '塞维利亚之水（鸡尾酒）', 'Agua de Sevilla', 'Agua de Sevilla'),
    text: T('Cóctel local con cava, piña, nata y algún licor. Ojo: no es agua.', 'A local cocktail of cava, pineapple, cream and liqueur. Careful: it isn’t water!', 'Cocktail local au cava, ananas, crème et liqueur. Attention : ce n’est pas de l’eau !', 'Lokaler Cocktail aus Cava, Ananas, Sahne und Likör. Achtung: kein Wasser!', 'Cocktail locale con cava, ananas, panna e liquore. Attenzione: non è acqua!', '用卡瓦起泡酒、菠萝、奶油和利口酒调的本地鸡尾酒——不是水！', 'Lokalny koktajl z cavy, ananasa, śmietanki i likieru. Uwaga: to nie woda!', 'Um coquetel local de cava, abacaxi, creme de leite e licor. Cuidado: não é água!') },
];

// ───────── Cómo se come aquí ─────────
const CUSTOMS: { icon: string; text: L }[] = [
  { icon: '🕑', text: T('Horarios: se almuerza de 14:00 a 16:00 y se cena de 21:00 a 23:30. Entre medias muchas cocinas cierran.', 'Meal times: lunch 14:00–16:00, dinner 21:00–23:30. Many kitchens close in between.', 'Horaires : déjeuner de 14 h à 16 h, dîner de 21 h à 23 h 30. Beaucoup de cuisines ferment entre les deux.', 'Essenszeiten: Mittag 14–16 Uhr, Abendessen 21–23:30 Uhr. Dazwischen schließen viele Küchen.', 'Orari: pranzo 14:00–16:00, cena 21:00–23:30. In mezzo molte cucine chiudono.', '用餐时间：午餐 14:00–16:00，晚餐 21:00–23:30，中间很多厨房不营业。', 'Pory posiłków: obiad 14:00–16:00, kolacja 21:00–23:30. Wiele kuchni w międzyczasie jest zamkniętych.', 'Horários: almoço 14:00–16:00, jantar 21:00–23:30. Muitas cozinhas fecham no intervalo.') },
  { icon: '⏰', text: T('Truco: llega a las 13:30 o a las 20:30 y tendrás mesa casi seguro; a las 15:00 o las 22:00 habrá cola.', 'Tip: arrive at 13:30 or 20:30 and you’ll almost always get a table; at 15:00 or 22:00 expect a queue.', 'Astuce : arrivez à 13 h 30 ou 20 h 30 pour avoir une table ; à 15 h ou 22 h, il y aura la queue.', 'Tipp: um 13:30 oder 20:30 kommen, dann gibt es fast immer einen Tisch; um 15 oder 22 Uhr wartet man.', 'Trucco: arriva alle 13:30 o alle 20:30 e troverai quasi sempre posto; alle 15:00 o alle 22:00 c’è fila.', '小窍门：13:30 或 20:30 到几乎都有位子；15:00 或 22:00 要排队。', 'Rada: przyjdź o 13:30 lub 20:30, a prawie zawsze dostaniesz stolik; o 15:00 lub 22:00 licz się z kolejką.', 'Dica: chegue às 13:30 ou às 20:30 e quase sempre terá mesa; às 15:00 ou às 22:00, conte com fila.') },
  { icon: '🍽️', text: T('Tapa, media ración o ración: la tapa es un platito para uno; la ración es para compartir. Pedir varias tapas y compartir es lo normal.', 'Tapa, half or full portion: a tapa is a small plate for one; a ración is for sharing. Ordering several and sharing is the norm.', 'Tapa, demi-portion ou portion : la tapa est une petite assiette pour un ; la ración se partage. On commande plusieurs plats à partager.', 'Tapa, halbe oder ganze Portion: Die Tapa ist ein Tellerchen für eine Person, die Ración zum Teilen. Man bestellt mehrere und teilt.', 'Tapa, mezza o intera porzione: la tapa è un piattino per uno, la ración si condivide. Si ordinano varie cose da dividere.', 'Tapa 是一人份小碟，ración 是分享的大份，点几样大家分着吃最常见。', 'Tapa, pół porcji czy cała: tapa to mały talerzyk dla jednej osoby; ración jest do dzielenia się. Zwykle zamawia się kilka i wszyscy jedzą ze wspólnych talerzy.', 'Tapa, meia porção ou porção inteira: a tapa é um pratinho para uma pessoa; a ración é para dividir. O normal é pedir várias e partilhar.') },
  { icon: '🙋', text: T('En la barra se pide directamente al camarero y se paga al final; en algunos bares apuntan la cuenta con tiza en el mostrador.', 'At the bar, order straight from the waiter and pay at the end; some bars chalk your bill on the counter.', 'Au comptoir, on commande directement au serveur et on paie à la fin ; certains bars notent l’addition à la craie.', 'An der Theke bestellt man direkt beim Kellner und zahlt am Ende; manche Bars schreiben die Rechnung mit Kreide auf.', 'Al bancone si ordina direttamente al cameriere e si paga alla fine; alcuni bar segnano il conto col gesso.', '在吧台直接向服务员点单，最后结账；有些酒吧会用粉笔把账写在台面上。', 'Przy barze zamawiasz bezpośrednio u kelnera i płacisz na końcu; w niektórych barach rachunek zapisują kredą na ladzie.', 'No balcão, peça diretamente ao garçom e pague no final; alguns bares anotam a conta a giz no balcão.') },
  { icon: '📅', text: T('Muchos bares cierran el domingo por la noche y el lunes, y algunos en agosto. Mira el horario antes de ir.', 'Many bars close on Sunday evening and Monday, and some in August. Check opening times before you go.', 'Beaucoup de bars ferment le dimanche soir et le lundi, certains en août. Vérifiez les horaires.', 'Viele Bars haben Sonntagabend und montags zu, manche im August. Vorher Öffnungszeiten prüfen.', 'Molti bar chiudono la domenica sera e il lunedì, alcuni ad agosto. Controlla gli orari.', '很多酒吧周日晚上和周一休息，部分八月放假，去之前查一下时间。', 'Wiele barów jest zamkniętych w niedzielę wieczorem i w poniedziałek, a niektóre w sierpniu. Sprawdź godziny przed wyjściem.', 'Muitos bares fecham no domingo à noite e na segunda-feira, e alguns em agosto. Confira os horários antes de ir.') },
  { icon: '💶', text: T('Propina: no es obligatoria. Si te ha gustado, se suele redondear o dejar alrededor de un 5–10 %.', 'Tipping isn’t compulsory. If you liked it, round up or leave around 5–10%.', 'Le pourboire n’est pas obligatoire. Si vous êtes content, arrondissez ou laissez 5–10 %.', 'Trinkgeld ist nicht Pflicht. Wenn es geschmeckt hat, aufrunden oder etwa 5–10 % geben.', 'La mancia non è obbligatoria. Se ti è piaciuto, arrotonda o lascia circa il 5–10%.', '小费不是必须的，满意的话凑个整或给 5–10%。', 'Napiwek nie jest obowiązkowy. Jeśli ci smakowało, zaokrąglij kwotę lub zostaw ok. 5–10%.', 'A gorjeta não é obrigatória. Se gostou, arredonde a conta ou deixe cerca de 5–10%.') },
  { icon: '🥖', text: T('El pan y el aperitivo a veces se cobran; si no los quieres, dilo al sentarte. Puedes pedir agua del grifo.', 'Bread and nibbles are sometimes charged; say so if you don’t want them. You can ask for tap water.', 'Le pain et l’amuse-bouche sont parfois facturés ; dites-le si vous n’en voulez pas. On peut demander de l’eau du robinet.', 'Brot und Knabbereien werden manchmal berechnet; sag es, wenn du sie nicht willst. Leitungswasser kann man bestellen.', 'Pane e stuzzichini a volte si pagano; dillo se non li vuoi. Puoi chiedere acqua del rubinetto.', '面包和小吃有时要收费，不想要就在入座时说明。可以要自来水。', 'Za chleb i przekąski czasem się płaci; powiedz, jeśli ich nie chcesz. Możesz poprosić o wodę z kranu.', 'Às vezes o pão e os petiscos são cobrados; avise se não quiser. Pode pedir água da torneira.') },
];

// ───────── Azoteas y miradores ─────────
type Access = 'free' | 'paid' | 'drink' | 'donation';
interface Viewpoint { id: string; name: string; lat: number; lng: number; placeId?: string; access: Access; photo: string; text: L }
const VIEWS: Viewpoint[] = [
  { id: 'setas', name: 'Setas de Sevilla', lat: 37.3929799, lng: -5.9921608, placeId: 'ChIJH1SaEAVsEg0RxNL-4W2upL0', access: 'paid', photo: setasImg,
    text: T('Pasarela sobre la gran estructura de madera, con vistas a todo el centro. Ve al atardecer y compra la entrada antes.', 'A walkway on top of the huge wooden structure with views over the whole centre. Go at sunset and buy tickets ahead.', 'Passerelle au sommet de la grande structure en bois, vue sur tout le centre. Au coucher du soleil, billets à l’avance.', 'Rundweg auf der riesigen Holzkonstruktion mit Blick über das Zentrum. Zum Sonnenuntergang, Tickets vorher kaufen.', 'Passerella sulla grande struttura in legno, con vista su tutto il centro. Vai al tramonto e compra il biglietto prima.', '巨大木结构顶上的步道，可俯瞰整个市中心。日落时去，提前买票。', 'Kładka na szczycie ogromnej drewnianej konstrukcji z widokiem na całe centrum. Idź o zachodzie słońca i kup bilety wcześniej.', 'Uma passarela no topo da enorme estrutura de madeira, com vista sobre todo o centro. Vá ao pôr do sol e compre o ingresso com antecedência.') },
  { id: 'giralda', name: 'Giralda', lat: 37.3861, lng: -5.9926, access: 'paid', photo: giraldaImg,
    text: T('Se sube por rampas (no escalones) con la entrada de la Catedral. La vista más famosa de Sevilla.', 'You climb ramps (not stairs) with the Cathedral ticket. Seville’s most famous view.', 'On monte par des rampes (pas d’escaliers) avec le billet de la cathédrale. La vue la plus célèbre de Séville.', 'Über Rampen (keine Stufen) mit dem Kathedralen-Ticket. Der berühmteste Blick Sevillas.', 'Si sale con rampe (non scale) con il biglietto della Cattedrale. La vista più famosa di Siviglia.', '凭大教堂门票沿坡道（不是台阶）登塔，塞维利亚最著名的景观。', 'Wchodzi się rampami (nie schodami) z biletem do katedry. Najsłynniejszy widok Sewilli.', 'Sobe-se por rampas (não escadas) com o ingresso da Catedral. A vista mais famosa de Sevilha.') },
  { id: 'eme', name: 'La Terraza del EME', lat: 37.3869215, lng: -5.9927791, placeId: 'ChIJI2OjFhpsEg0REP4xKrYYYzs', access: 'drink', photo: giraldaImg,
    text: T('Azotea de hotel frente a la Catedral, con la Giralda casi al alcance de la mano. Copas más caras de lo normal.', 'A hotel rooftop facing the Cathedral, with the Giralda almost within reach. Drinks pricier than usual.', 'Rooftop d’hôtel face à la cathédrale, la Giralda presque à portée de main. Verres plus chers.', 'Hoteldachterrasse gegenüber der Kathedrale, die Giralda zum Greifen nah. Getränke teurer als üblich.', 'Terrazza d’hotel di fronte alla Cattedrale, con la Giralda a portata di mano. Drink più cari del solito.', '大教堂对面的酒店天台，吉拉尔达塔近在眼前，饮品比一般贵。', 'Taras hotelowy naprzeciw katedry, z Giraldą niemal na wyciągnięcie ręki. Napoje droższe niż zwykle.', 'Terraço de hotel em frente à Catedral, com a Giralda quase ao alcance da mão. Bebidas mais caras do que o normal.') },
  { id: 'donamaria', name: 'Terraza Doña María', lat: 37.3865152, lng: -5.9915447, placeId: 'ChIJoQucHNBtEg0RyoT5ftrslUQ', access: 'drink', photo: giraldaImg,
    text: T('Otra azotea junto a la Giralda; muy buena para ver la puesta de sol tras la torre.', 'Another rooftop next to the Giralda; great for watching the sun set behind the tower.', 'Un autre rooftop près de la Giralda ; idéal pour le coucher du soleil derrière la tour.', 'Noch eine Dachterrasse an der Giralda; ideal für den Sonnenuntergang hinter dem Turm.', 'Un’altra terrazza accanto alla Giralda; ottima per il tramonto dietro la torre.', '吉拉尔达塔旁的另一处天台，看塔后日落很棒。', 'Kolejny taras obok Giraldy; świetny, by oglądać zachód słońca za wieżą.', 'Outro terraço ao lado da Giralda; ótimo para ver o sol se pôr atrás da torre.') },
  { id: 'torreoro', name: 'Torre del Oro', lat: 37.3824529, lng: -5.9963128, placeId: 'ChIJZdsRrxZsEg0R5U_Sd56ZBHU', access: 'donation', photo: torreoroImg,
    text: T('Torre junto al río con un pequeño museo naval; arriba, vistas al Guadalquivir y Triana. Entrada con donativo.', 'Riverside tower with a small naval museum; views of the river and Triana from the top. Entry by donation.', 'Tour au bord du fleuve avec un petit musée naval ; vue sur le Guadalquivir et Triana. Entrée sur donation.', 'Turm am Fluss mit kleinem Marinemuseum; oben Blick auf Fluss und Triana. Eintritt gegen Spende.', 'Torre sul fiume con un piccolo museo navale; dall’alto vista sul Guadalquivir e Triana. Ingresso a offerta.', '河边的塔，内有小型海事博物馆，顶上可看河景和 Triana，自愿捐款入内。', 'Wieża nad rzeką z małym muzeum morskim; z góry widok na rzekę i Trianę. Wstęp za dobrowolnym datkiem.', 'Torre à beira do rio com um pequeno museu naval; lá do alto, vista do rio e de Triana. Entrada com contribuição voluntária.') },
  { id: 'triana', name: 'Puente de Triana', lat: 37.3864171, lng: -6.0022761, placeId: 'ChIJpZArbhNsEg0REyn_TVfMC0w', access: 'free', photo: trianaImg,
    text: T('Al atardecer, el río, la Torre del Oro y la Giralda a contraluz. Luego, a tapear a Triana.', 'At sunset: the river, Torre del Oro and the Giralda against the light. Then tapas in Triana.', 'Au coucher du soleil : le fleuve, la Torre del Oro et la Giralda à contre-jour. Ensuite, tapas à Triana.', 'Bei Sonnenuntergang: Fluss, Torre del Oro und Giralda im Gegenlicht. Danach Tapas in Triana.', 'Al tramonto: il fiume, la Torre del Oro e la Giralda in controluce. Poi tapas a Triana.', '日落时可看河景及逆光中的黄金塔和吉拉尔达塔，之后去 Triana 吃 tapas。', 'O zachodzie słońca: rzeka, Torre del Oro i Giralda pod światło. Potem tapas w Trianie.', 'Ao pôr do sol: o rio, a Torre del Oro e a Giralda contra a luz. Depois, tapas em Triana.') },
  { id: 'betis', name: 'Calle Betis', lat: 37.383269, lng: -5.9996692, placeId: 'ChIJTVSBMxRsEg0RYKwgHRPw3Ts', access: 'free', photo: betisImg,
    text: T('El paseo de Triana junto al río, con la mejor vista de la otra orilla y bares con terraza.', 'Triana’s riverside street, with the best view of the opposite bank and bars with terraces.', 'La rue de Triana au bord du fleuve, la plus belle vue sur l’autre rive, bars en terrasse.', 'Trianas Uferstraße mit dem schönsten Blick aufs andere Ufer und Bars mit Terrasse.', 'La via di Triana lungo il fiume, con la vista migliore sull’altra sponda e bar con terrazza.', 'Triana 河边的街道，对岸风景最好，有很多露台酒吧。', 'Nadrzeczna ulica Triany z najlepszym widokiem na drugi brzeg i barami z ogródkami.', 'A rua de Triana à beira do rio, com a melhor vista da outra margem e bares com esplanada.') },
  { id: 'plazaespana', name: 'Plaza de España', lat: 37.3771957, lng: -5.986893, placeId: 'ChIJD7G2bqduEg0ROdrTdOj1Jok', access: 'free', photo: plazaImg,
    text: T('Sube a los balcones de la galería superior para ver la plaza entera. Mejor a primera hora o a última de la tarde.', 'Go up to the upper gallery balconies to see the whole square. Best early morning or late afternoon.', 'Montez aux balcons de la galerie supérieure pour voir toute la place. Tôt le matin ou en fin d’après-midi.', 'Auf die Balkone der oberen Galerie steigen, um den ganzen Platz zu sehen. Am besten früh oder am späten Nachmittag.', 'Sali ai balconi della galleria superiore per vedere tutta la piazza. Meglio presto o nel tardo pomeriggio.', '登上二层回廊的阳台可看全景，清晨或傍晚最佳。', 'Wejdź na balkony górnej galerii, by zobaczyć cały plac. Najlepiej wcześnie rano lub późnym popołudniem.', 'Suba às varandas da galeria superior para ver a praça inteira. Melhor de manhã cedo ou no fim da tarde.') },
];

function Block({ value, icon, title, children }: { value: string; icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <AccordionItem value={value} className="border rounded-xl px-4 sm:px-6 bg-card shadow-sm">
      <AccordionTrigger className="hover:no-underline" data-testid={`accordion-tips-${value}`}>
        <div className="flex items-center gap-2 text-left">{icon}<h3 className="text-xl font-semibold text-foreground">{title}</h3></div>
      </AccordionTrigger>
      <AccordionContent className="space-y-3 pt-3">{children}</AccordionContent>
    </AccordionItem>
  );
}

function Item({ icon, name, text }: { icon: string; name?: string; text: string }) {
  return (
    <div className="flex gap-3 items-start">
      <span className="text-2xl leading-none shrink-0 w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center" aria-hidden="true">{icon}</span>
      <p className="text-sm leading-snug">{name && <strong className="text-foreground">{name}. </strong>}<span className="text-muted-foreground">{text}</span></p>
    </div>
  );
}

export default function LocalTips({ apartment, lang }: { apartment: Apartment; lang: Language }) {
  const [showMap, setShowMap] = useState(false);
  const [alat, alng] = APARTMENT_COORDS[apartment];
  const views = VIEWS.map((v) => ({ ...v, distance: walkMinutes(alat, alng, v.lat, v.lng) })).sort((a, b) => a.distance - b.distance);
  const asPlaces = views.map((v) => ({ id: v.id, name: v.name, lat: v.lat, lng: v.lng, placeId: v.placeId, distance: v.distance, photo: v.photo } as unknown as Restaurant));
  const q = (v: Viewpoint) => `${encodeURIComponent(v.name + ', Sevilla')}${v.placeId ? `&query_place_id=${v.placeId}` : ''}`;
  const goTo = (k: number) => document.getElementById(`mirador-${k}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const accessLabel = (a: Access) => tr(a === 'free' ? UI.free : a === 'paid' ? UI.paid : a === 'donation' ? UI.donation : UI.drinkOnly, lang);

  return (
    <div className="space-y-4" data-testid="local-tips">
      <Card className="overflow-hidden">
        <div className="relative h-36 sm:h-48">
          <img src={heroImg} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <h2 className="absolute bottom-3 left-4 right-4 text-2xl font-bold text-white flex items-center gap-2"><Lightbulb className="w-6 h-6" aria-hidden="true" />{tr(UI.title, lang)}</h2>
        </div>
        <p className="p-4 text-sm text-muted-foreground">{tr(UI.intro, lang)}</p>
      </Card>

      <Accordion type="multiple" className="space-y-4">
        <Block value="dishes" icon={<Utensils className="w-5 h-5 text-primary" />} title={tr(UI.dishes, lang)}>
          <img src={tapasImg} alt="" loading="lazy" className="w-full h-36 object-cover rounded-xl" />
          <h4 className="font-semibold pt-1">{tr(UI.eat, lang)}</h4>
          {DISHES.map((d) => <Item key={d.name.es} icon={d.icon} name={tr(d.name, lang)} text={tr(d.text, lang)} />)}
          <h4 className="font-semibold pt-2">{tr(UI.drink, lang)}</h4>
          {DRINKS.map((d) => <Item key={d.name.es} icon={d.icon} name={tr(d.name, lang)} text={tr(d.text, lang)} />)}
        </Block>

        <Block value="customs" icon={<Clock className="w-5 h-5 text-primary" />} title={tr(UI.customs, lang)}>
          {CUSTOMS.map((c) => <Item key={c.text.es} icon={c.icon} text={tr(c.text, lang)} />)}
        </Block>

        <Block value="views" icon={<Sunset className="w-5 h-5 text-primary" />} title={tr(UI.views, lang)}>
          <p className="text-sm text-muted-foreground">{tr(UI.viewsIntro, lang)}</p>
          <Button type="button" variant={showMap ? 'secondary' : 'outline'} className="w-full" onClick={() => setShowMap((v) => !v)} aria-expanded={showMap} data-testid="button-map-views">
            <MapPinned className="w-4 h-4 mr-2" aria-hidden="true" />{tr(showMap ? UI.hideMap : UI.map, lang)}
          </Button>
          {showMap && (
            <Suspense fallback={<div className="h-[300px] rounded-2xl bg-muted flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-primary" aria-hidden="true" /></div>}>
              <PlacesMap places={asPlaces} apartment={apartment} lang={lang} onSelect={goTo} />
            </Suspense>
          )}
          {views.map((v, k) => (
            <Card key={v.id} id={`mirador-${k}`} className="overflow-hidden scroll-mt-24" data-testid={`mirador-${v.id}`}>
              <img src={v.photo} alt="" loading="lazy" className="w-full h-32 object-cover" />
              <div className="p-3 space-y-2">
                <h4 className="font-semibold leading-tight flex items-start gap-2">
                  <span className="shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">{k + 1}</span>
                  <span>{v.name}</span>
                </h4>
                <div className="flex flex-wrap gap-1.5 text-xs">
                  <span className={`rounded-full px-2 py-0.5 font-medium ${v.access === 'free' || v.access === 'donation' ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-800'}`}>{accessLabel(v.access)}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5"><Footprints className="w-3 h-3" aria-hidden="true" />{v.distance} {tr(UI.walk, lang)}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-snug">{tr(v.text, lang)}</p>
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" asChild><a href={`https://www.google.com/maps/dir/?api=1&destination=${q(v).replace('&query_place_id=', '&destination_place_id=')}&travelmode=walking`} target="_blank" rel="noopener noreferrer"><Navigation className="w-4 h-4 mr-1.5" aria-hidden="true" />{tr(UI.go, lang)}</a></Button>
                  <Button size="sm" asChild><a href={`https://www.google.com/maps/search/?api=1&query=${q(v)}`} target="_blank" rel="noopener noreferrer"><ExternalLink className="w-4 h-4 mr-1.5" aria-hidden="true" />{tr(UI.more, lang)}</a></Button>
                </div>
              </div>
            </Card>
          ))}
        </Block>
      </Accordion>
    </div>
  );
}
