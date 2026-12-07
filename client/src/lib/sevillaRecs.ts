// «Toda Sevilla»: la lista de Google Maps de Samuel «Caprichos de Sevilla - Restaurantes»
// (revisada el 07/12/2026). Los textos parten de sus notas en esa lista. Se omiten los sitios
// cerrados o que ya no existen (Tradevo Centro, Torres y García, Casa Manolo, Bar La Candelaria),
// el supermercado y la pastelería San Pablo. Los sitios que ya están en «Cerca del apartamento»
// reutilizan su ficha (y su foto) de restaurantData.ts.
import type { Language } from '@/lib/i18n';

type L = Record<Language, string>;
const T = (es: string, en: string, fr: string, de: string, it: string, zh: string): L => ({ es, en, fr, de, it, zh });

export interface SevillaPlace {
  id: string; name: string; lat: number; lng: number; placeId: string;
  priceLevel: 'low' | 'medium' | 'high'; phone?: string;
  desc: L; dishes?: L;
  /** Foto del plato (archivo de attached_assets/restaurants) usada como imagen representativa. */
  photoFrom?: string;
}

export type SevillaZone = 'breakfast' | 'triana' | 'alameda' | 'centro' | 'arenal' | 'santacruz';

export const ZONE_LABEL: Record<SevillaZone, L> = {
  breakfast: T('Desayunos y meriendas', 'Breakfast & afternoon snacks', 'Petits-déjeuners et goûters', 'Frühstück & Nachmittag', 'Colazioni e merende', '早餐与下午茶'),
  triana: T('Triana', 'Triana', 'Triana', 'Triana', 'Triana', 'Triana 区'),
  alameda: T('Alameda, Feria y Setas', 'Alameda, Feria & the Setas', 'Alameda, Feria et les Setas', 'Alameda, Feria & Setas', 'Alameda, Feria e Setas', '林荫广场、Feria 街与都市阳伞'),
  centro: T('Centro y Alfalfa', 'Centre & Alfalfa', 'Centre et Alfalfa', 'Zentrum & Alfalfa', 'Centro e Alfalfa', '市中心与阿尔法尔法'),
  arenal: T('Arenal y Plaza Nueva', 'Arenal & Plaza Nueva', 'Arenal et Plaza Nueva', 'Arenal & Plaza Nueva', 'Arenal e Plaza Nueva', '阿雷纳尔区与新广场'),
  santacruz: T('Santa Cruz y Catedral', 'Santa Cruz & Cathedral', 'Santa Cruz et cathédrale', 'Santa Cruz & Kathedrale', 'Santa Cruz e Cattedrale', '圣十字区与大教堂'),
};

export const NEW_PLACES: Record<string, SevillaPlace> = {
  // ───────── Triana ─────────
  golondrinas: {
    id: 'golondrinas', name: 'Las Golondrinas', lat: 37.3840227, lng: -6.0056245, placeId: 'ChIJbfbf3MdtEg0R0Evmdj9SMpU', priceLevel: 'low', phone: '+34 954 33 82 35', photoFrom: 'elpasaje',
    desc: T('Un clásico de Triana en Pagés del Corro: tapas sencillas y muy sevillanas, siempre lleno. Mediodía y noche, todos los días; mejor llegar pronto.',
      'A Triana classic on Pagés del Corro: simple, very Sevillian tapas, always packed. Lunch and dinner daily; best to arrive early.',
      'Un classique de Triana, rue Pagés del Corro : tapas simples et très sévillanes, toujours plein. Midi et soir tous les jours ; arrivez tôt.',
      'Ein Klassiker in Triana in der Pagés del Corro: einfache, typisch sevillanische Tapas, immer voll. Täglich mittags und abends; früh kommen.',
      'Un classico di Triana in calle Pagés del Corro: tapas semplici e molto sivigliane, sempre pieno. Pranzo e cena tutti i giorni; meglio arrivare presto.',
      'Triana 区 Pagés del Corro 街的老字号：地道简单的塞维利亚 tapas，总是满座。每天午餐和晚餐营业，最好早点去。'),
    dishes: T('Puntas de solomillo, bacalao confitado, queso al romero', 'Pork sirloin tips, confit cod, rosemary cheese', 'Pointes de filet mignon, cabillaud confit, fromage au romarin', 'Schweinefiletspitzen, confierter Kabeljau, Rosmarinkäse', 'Punte di filetto, baccalà confit, formaggio al rosmarino', '里脊尖、油封鳕鱼、迷迭香奶酪'),
  },
  alfareria21: {
    id: 'alfareria21', name: 'Alfarería 21 · Casa Montalván', lat: 37.3847724, lng: -6.0049837, placeId: 'ChIJQQo5kcxtEg0RMNhGAiqKKoI', priceLevel: 'medium', phone: '+34 955 83 48 75', photoFrom: 'abantal',
    desc: T('Restaurante dentro de una antigua fábrica de cerámica de Triana. No te pierdas una cena en sus maravillosos patios alfareros; buena relación calidad-precio. Por la noche, mejor reservar.',
      'A restaurant inside an old Triana ceramics factory. Don’t miss dinner in its wonderful potters’ courtyards; good value. Book for the evening.',
      'Restaurant installé dans une ancienne fabrique de céramique de Triana. Ne manquez pas un dîner dans ses merveilleux patios de potiers ; bon rapport qualité-prix. Réservez le soir.',
      'Restaurant in einer alten Keramikfabrik in Triana. Ein Abendessen in den wunderschönen Töpferhöfen ist ein Muss; gutes Preis-Leistungs-Verhältnis. Abends reservieren.',
      'Ristorante in un’antica fabbrica di ceramica di Triana. Non perderti una cena nei suoi splendidi cortili dei vasai; buon rapporto qualità-prezzo. La sera meglio prenotare.',
      '位于 Triana 一座老陶瓷工厂里的餐厅，一定要在美丽的陶艺庭院里吃顿晚餐，性价比高。晚餐建议预订。'),
  },
  abaceriatriana: {
    id: 'abaceriatriana', name: 'La Antigua Abacería · Triana', lat: 37.3847011, lng: -6.0022177, placeId: 'ChIJMQ73jxRsEg0RlMzfN5cbq7U', priceLevel: 'medium', phone: '+34 620 03 18 32', photoFrom: 'abaceria',
    desc: T('Taberna auténtica y pequeña en la calle Pureza, a dos pasos del puente de Triana. Cierra martes y miércoles.',
      'A small, authentic tavern on Calle Pureza, just over the Triana bridge. Closed Tuesday and Wednesday.',
      'Petite taverne authentique rue Pureza, juste après le pont de Triana. Fermé mardi et mercredi.',
      'Kleine, authentische Taverne in der Calle Pureza, direkt hinter der Triana-Brücke. Dienstag und Mittwoch geschlossen.',
      'Piccola taverna autentica in calle Pureza, appena passato il ponte di Triana. Chiuso martedì e mercoledì.',
      'Pureza 街上地道的小酒馆，过了 Triana 桥就到。周二、周三休息。'),
    dishes: T('Chicharrones de Cádiz', 'Cádiz-style pork belly (chicharrones)', 'Chicharrones de Cadix (poitrine de porc)', 'Chicharrones aus Cádiz (Schweinebauch)', 'Chicharrones di Cadice (pancetta di maiale)', '加的斯风味猪五花'),
  },
  vargas: {
    id: 'vargas', name: 'Bodega Vargas', lat: 37.3831548, lng: -6.0062006, placeId: 'ChIJW_5ju5ZtEg0RoDscKba9dQQ', priceLevel: 'low', photoFrom: 'catalina',
    desc: T('Pequeña tasca típica de Triana en la calle San Jacinto, con mucha solera. Con buen tiempo sacan mesas a la calle y se está de maravilla.',
      'A small, traditional Triana tavern on Calle San Jacinto, full of old-time charm. In good weather they put tables outside – lovely.',
      'Petite tasca typique de Triana rue San Jacinto, pleine de cachet. Par beau temps, tables dehors : un délice.',
      'Kleine, traditionsreiche Tasca in Triana in der Calle San Jacinto. Bei gutem Wetter stehen Tische draußen – herrlich.',
      'Piccola tasca tipica di Triana in calle San Jacinto, con tanta storia. Col bel tempo mettono i tavoli fuori: si sta benissimo.',
      'Triana 区 San Jacinto 街上历史悠久的传统小酒馆，天气好时会在街上摆桌，非常惬意。'),
    dishes: T('Tomate aliñado, croquetas de puerro', 'Dressed tomato salad, leek croquettes', 'Tomate assaisonnée, croquettes de poireau', 'Angemachte Tomaten, Lauchkroketten', 'Pomodoro condito, crocchette di porro', '凉拌番茄、韭葱可乐饼'),
  },
  solysombra: {
    id: 'solysombra', name: 'Taberna Sol y Sombra', lat: 37.3891297, lng: -6.0099014, placeId: 'ChIJZx4dC25sEg0R0SzWiLmlQhQ', priceLevel: 'medium', phone: '+34 954 33 39 35', photoFrom: 'romero',
    desc: T('Tasca sevillana muy típica en la calle Castilla (Triana): las servilletas son rollos de papel higiénico. Mediodía y noche (desde las 21:00).',
      'A very traditional Sevillian tavern on Calle Castilla (Triana): the napkins are toilet-paper rolls. Lunch and dinner (from 21:00).',
      'Tasca sévillane très typique rue Castilla (Triana) : les serviettes sont des rouleaux de papier toilette. Midi et soir (dès 21 h).',
      'Sehr typische sevillanische Tasca in der Calle Castilla (Triana): Servietten sind Klopapierrollen. Mittags und abends (ab 21 Uhr).',
      'Tasca sivigliana tipicissima in calle Castilla (Triana): i tovaglioli sono rotoli di carta igienica. Pranzo e cena (dalle 21:00).',
      'Triana 区 Castilla 街上非常地道的塞维利亚小酒馆，餐巾是卷筒纸。午餐和晚餐（21:00 起）营业。'),
  },
  puratasca: {
    id: 'puratasca', name: 'Puratasca', lat: 37.3865999, lng: -6.0102121, placeId: 'ChIJvy12mW5sEg0R1FE_ujr4ALY', priceLevel: 'medium', phone: '+34 954 33 16 21', photoFrom: 'andalusi',
    desc: T('Uno de nuestros favoritos, en una calle de barrio de Triana (Numancia). Reserva y no te arrepentirás. Cierra miércoles y domingo.',
      'One of our favourites, on a neighbourhood street in Triana (Numancia). Book and you won’t regret it. Closed Wednesday and Sunday.',
      'L’un de nos préférés, dans une rue de quartier de Triana (Numancia). Réservez, vous ne le regretterez pas. Fermé mercredi et dimanche.',
      'Einer unserer Favoriten, in einer Wohnstraße in Triana (Numancia). Reservieren – du wirst es nicht bereuen. Mittwoch und Sonntag geschlossen.',
      'Uno dei nostri preferiti, in una via di quartiere di Triana (Numancia). Prenota e non te ne pentirai. Chiuso mercoledì e domenica.',
      '我们的最爱之一，位于 Triana 的街区小巷（Numancia 街）。订位吧，不会后悔。周三、周日休息。'),
    dishes: T('Risotto (¡pruébalo, por favor!)', 'Risotto (please try it!)', 'Risotto (goûtez-le, s’il vous plaît !)', 'Risotto (unbedingt probieren!)', 'Risotto (assaggialo, per favore!)', '意式烩饭（一定要尝尝！）'),
  },
  criaito: {
    id: 'criaito', name: 'Arrocería Criaito Triana', lat: 37.3854195, lng: -6.0033249, placeId: 'ChIJmzveXhNsEg0RXok99gJ_eRo', priceLevel: 'low', phone: '+34 680 70 84 39', photoFrom: 'bendala',
    desc: T('Arrocería dentro del Mercado de Triana: ves cómo preparan los arroces tras el cristal. Solo a mediodía; domingo cerrado. Mejor reservar.',
      'A rice restaurant inside the Triana Market: watch the paellas being cooked behind the glass. Lunch only; closed Sunday. Best to book.',
      'Rizerie dans le marché de Triana : on voit cuire les riz derrière la vitre. Le midi seulement ; fermé le dimanche. Réservez.',
      'Reisrestaurant in der Markthalle von Triana: Man sieht hinter Glas, wie die Paellas entstehen. Nur mittags; sonntags zu. Besser reservieren.',
      'Risotteria dentro il Mercato di Triana: vedi preparare i risi dietro il vetro. Solo a pranzo; domenica chiuso. Meglio prenotare.',
      '位于 Triana 市场内的米饭餐厅，可隔着玻璃看厨师做饭。仅午餐营业，周日休息，最好预订。'),
    dishes: T('Arroces y paellas', 'Rice dishes and paellas', 'Riz et paellas', 'Reisgerichte und Paellas', 'Risi e paelle', '各式米饭与海鲜饭'),
  },
  // ───────── Alameda, Feria y Setas ─────────
  cantina: {
    id: 'cantina', name: 'Bar La Cantina', lat: 37.3993644, lng: -5.9913253, placeId: 'ChIJB3IYVQZsEg0RuXBpMgfA4TM', priceLevel: 'low', phone: '+34 666 19 05 95', photoFrom: 'becerrita',
    desc: T('Puesto del Mercado de la calle Feria con barra a la calle: pescaíto frito a mediodía, camareras muy alegres, económico y con ambiente. Merece la pena pasear por Feria. Hasta las 17:00; domingo cerrado.',
      'A stall in the Calle Feria market with a counter onto the street: fried fish at lunchtime, cheerful staff, cheap and lively. Worth a stroll along Feria. Until 17:00; closed Sunday.',
      'Stand du marché de la rue Feria avec comptoir sur la rue : friture de poisson le midi, serveuses joyeuses, pas cher et animé. La rue Feria vaut la balade. Jusqu’à 17 h ; fermé le dimanche.',
      'Marktstand in der Markthalle der Calle Feria mit Theke zur Straße: mittags frittierter Fisch, fröhliches Personal, günstig und lebhaft. Ein Bummel durch die Feria lohnt sich. Bis 17 Uhr; sonntags zu.',
      'Banco del mercato di calle Feria con bancone sulla strada: pesce fritto a pranzo, cameriere allegrissime, economico e vivace. Vale la pena passeggiare per Feria. Fino alle 17:00; domenica chiuso.',
      'Feria 街市场里朝街的摊位：午餐供应炸鱼，服务员热情，便宜又热闹。Feria 街值得一逛。营业至 17:00，周日休息。'),
    dishes: T('Pescaíto frito', 'Fried fish', 'Friture de poisson', 'Frittierter Fisch', 'Pesce fritto', '炸鱼'),
  },
  antojo: {
    id: 'antojo', name: 'Bar Antojo', lat: 37.4028773, lng: -5.9948165, placeId: 'ChIJAxd07PdrEg0REsCxK4I_wbk', priceLevel: 'medium', phone: '+34 640 02 73 95', photoFrom: 'eslava',
    desc: T('Al final de la Alameda de Hércules (calle Calatrava): tapas muy buenas y creativas, decoración particular y buen ambiente. Los fines de semana, a tope.',
      'At the far end of the Alameda de Hércules (Calle Calatrava): very good, creative tapas, quirky décor and a great atmosphere. Packed at weekends.',
      'Au bout de l’Alameda de Hércules (rue Calatrava) : tapas très bonnes et créatives, déco originale, bonne ambiance. Bondé le week-end.',
      'Am Ende der Alameda de Hércules (Calle Calatrava): sehr gute, kreative Tapas, eigenwillige Deko, tolle Stimmung. Am Wochenende voll.',
      'In fondo all’Alameda de Hércules (calle Calatrava): tapas buonissime e creative, arredamento particolare e bell’ambiente. Nel weekend pienissimo.',
      '林荫广场尽头（Calatrava 街）：创意 tapas 很棒，装修有特色，氛围好。周末人满。'),
  },
  azotea: {
    id: 'azotea', name: 'La Azotea · Restaurante y Arroces', lat: 37.396598, lng: -5.9953099, placeId: 'ChIJ2QMlyghsEg0R4dtqkBQ4Sz4', priceLevel: 'high', phone: '+34 955 11 67 48', photoFrom: 'alameda',
    desc: T('Cocina de autor, vinos y arroces cerca de la Alameda (calle Conde de Barajas). Pocas mesas y ambiente en la barra. Muy recomendable. Cenas solo viernes y sábado.',
      'Creative cooking, wines and rice dishes near the Alameda (Calle Conde de Barajas). Few tables and a lively bar. Highly recommended. Dinner Friday and Saturday only.',
      'Cuisine d’auteur, vins et riz près de l’Alameda (rue Conde de Barajas). Peu de tables, ambiance au comptoir. Très recommandé. Dîner vendredi et samedi seulement.',
      'Kreative Küche, Weine und Reisgerichte nahe der Alameda (Calle Conde de Barajas). Wenige Tische, Stimmung an der Bar. Sehr empfehlenswert. Abends nur Fr. und Sa.',
      'Cucina d’autore, vini e risi vicino all’Alameda (calle Conde de Barajas). Pochi tavoli e bell’ambiente al bancone. Consigliatissimo. Cena solo venerdì e sabato.',
      '林荫广场附近（Conde de Barajas 街）的创意料理、葡萄酒和米饭。桌位少，吧台氛围好，非常推荐。仅周五、周六供应晚餐。'),
    dishes: T('Arroces, paella de marisco, tarta de queso', 'Rice dishes, seafood paella, cheesecake', 'Riz, paella aux fruits de mer, cheesecake', 'Reisgerichte, Meeresfrüchte-Paella, Käsekuchen', 'Risi, paella di mare, cheesecake', '米饭、海鲜饭、芝士蛋糕'),
  },
  dosdemayo: {
    id: 'dosdemayo', name: 'Bar Dos de Mayo', lat: 37.3951446, lng: -5.997122, placeId: 'ChIJX_ou3Q5sEg0RA0PqtYDueDI', priceLevel: 'low', phone: '+34 954 90 86 47', photoFrom: 'ovejas',
    desc: T('Típica taberna andaluza muy animada en la Plaza de la Gavidia. Suele haber espera: te dan un número y puedes tomar algo cerca mientras tanto.',
      'A lively, typical Andalusian tavern on Plaza de la Gavidia. There’s usually a wait: they give you a number so you can have a drink nearby meanwhile.',
      'Taverne andalouse typique et très animée, place de la Gavidia. Souvent de l’attente : on vous donne un numéro, prenez un verre à côté en attendant.',
      'Typische, sehr lebhafte andalusische Taverne an der Plaza de la Gavidia. Meist Wartezeit: Man bekommt eine Nummer und kann nebenan etwas trinken.',
      'Tipica taverna andalusa molto animata in Plaza de la Gavidia. Di solito c’è attesa: ti danno un numero e intanto puoi bere qualcosa lì vicino.',
      'Gavidia 广场上热闹的传统安达卢西亚酒馆。通常要排队：领号后可以先在附近喝一杯。'),
    dishes: T('Revuelto de bacalao dorado, montadito de solomillo al whisky, tataki de atún', 'Golden cod scramble, pork sirloin in whisky sauce on bread, tuna tataki', 'Brouillade de morue dorée, montadito de filet au whisky, tataki de thon', 'Kabeljau-Rührei „dorado“, Montadito mit Filet in Whiskysauce, Thunfisch-Tataki', 'Strapazzato di baccalà dorato, montadito di filetto al whisky, tataki di tonno', '金黄鳕鱼炒蛋、威士忌里脊小面包、金枪鱼塔塔基'),
  },
  perroviejo: {
    id: 'perroviejo', name: 'Perro Viejo', lat: 37.3930107, lng: -5.9930396, placeId: 'ChIJk7VkZQVsEg0R63_U70r_c3k', priceLevel: 'medium', phone: '+34 640 03 20 10', photoFrom: 'azzait',
    desc: T('Casa reformada convertida en restaurante, con una decoración exquisita, junto a las Setas (calle Arguijo). Por la noche, mejor reservar.',
      'A renovated house turned restaurant with exquisite décor, next to the Setas (Calle Arguijo). Best to book for dinner.',
      'Maison rénovée transformée en restaurant, à la déco exquise, près des Setas (rue Arguijo). Réservez pour le soir.',
      'Umgebautes Stadthaus als Restaurant mit exquisiter Einrichtung, neben den Setas (Calle Arguijo). Abends besser reservieren.',
      'Casa ristrutturata trasformata in ristorante, con un arredamento squisito, accanto alle Setas (calle Arguijo). La sera meglio prenotare.',
      '由老宅改建的餐厅，装修考究，就在都市阳伞旁（Arguijo 街）。晚餐建议预订。'),
    dishes: T('Pollo yakitori, tostas de aliño de pulpo, minihamburguesa de buey', 'Yakitori chicken, octopus salad on toast, mini beef burger', 'Poulet yakitori, tartines de poulpe en salade, mini-burger de bœuf', 'Yakitori-Hähnchen, Toast mit Oktopussalat, Mini-Rinderburger', 'Pollo yakitori, crostini con polpo condito, mini hamburger di manzo', '日式烤鸡串、章鱼沙拉吐司、迷你牛肉汉堡'),
  },
  gorda: {
    id: 'gorda', name: 'La Gorda de las Setas', lat: 37.3935229, lng: -5.99144, placeId: 'ChIJJ_lzSuhtEg0RDNDfgwsw_a0', priceLevel: 'low', phone: '+34 661 24 13 16', photoFrom: 'santelmo',
    desc: T('Bar de tapas bajo las Setas, con precios económicos. Abre todos los días de 12:00 a 0:00 y no cierra la cocina: perfecto si comes a deshoras.',
      'A tapas bar under the Setas with budget prices. Open daily 12:00–24:00 and the kitchen never closes – perfect if you eat at odd hours.',
      'Bar à tapas sous les Setas, prix doux. Ouvert tous les jours de 12 h à minuit, cuisine non-stop : parfait pour manger à toute heure.',
      'Tapas-Bar unter den Setas, günstig. Täglich 12–24 Uhr, die Küche schließt nie – ideal, wenn du zu ungewöhnlichen Zeiten isst.',
      'Bar di tapas sotto le Setas, prezzi economici. Aperto tutti i giorni 12:00–24:00 e la cucina non chiude mai: perfetto se mangi a orari strani.',
      '都市阳伞下的平价 tapas 酒吧。每天 12:00–24:00 营业，厨房不打烊，非饭点也能吃。'),
  },
  // ───────── Centro y Alfalfa ─────────
  alambique: {
    id: 'alambique', name: 'Taberna Alambique Alfalfa', lat: 37.3906026, lng: -5.9906668, placeId: 'ChIJQWfsJBtsEg0RLvEpuNlPAcU', priceLevel: 'medium', phone: '+34 698 95 69 22', photoFrom: 'malquerer',
    desc: T('Buena taberna en plena Plaza de la Alfalfa, con tapas muy ricas a buen precio. La plaza tiene mucho ambiente a mediodía y por la tarde. Abre todos los días de 12:00 a 0:00.',
      'A good tavern right on Plaza de la Alfalfa, with tasty, well-priced tapas. The square is lively at lunchtime and in the evening. Open daily 12:00–24:00.',
      'Bonne taverne en pleine place de la Alfalfa, tapas savoureuses à bon prix. La place est très animée le midi et le soir. Tous les jours 12 h–minuit.',
      'Gute Taverne direkt an der Plaza de la Alfalfa, leckere Tapas zu fairen Preisen. Mittags und abends viel los auf dem Platz. Täglich 12–24 Uhr.',
      'Ottima taverna in piena Plaza de la Alfalfa, tapas buonissime a buon prezzo. La piazza è animata a pranzo e la sera. Tutti i giorni 12:00–24:00.',
      '阿尔法尔法广场上的好酒馆，tapas 美味实惠。广场中午和傍晚都很热闹。每天 12:00–24:00 营业。'),
  },
  favorito: {
    id: 'favorito', name: 'El Favorito', lat: 37.3877936, lng: -5.9951825, placeId: 'ChIJRXyiUf5tEg0RFglUzW9GYd4', priceLevel: 'low', phone: '+34 955 09 56 29', photoFrom: 'casamoreno',
    desc: T('Bar de tapas a dos calles de la Plaza Nueva. Altamente recomendable: local muy cuidado, servicio profesional y buena materia prima. Un acierto si quieres ir a lo seguro.',
      'A tapas bar two streets from Plaza Nueva. Highly recommended: lovely room, professional service and good ingredients. A safe bet.',
      'Bar à tapas à deux rues de la Plaza Nueva. Très recommandé : salle soignée, service professionnel, bons produits. Une valeur sûre.',
      'Tapas-Bar zwei Straßen von der Plaza Nueva. Sehr empfehlenswert: schönes Lokal, professioneller Service, gute Produkte. Eine sichere Wahl.',
      'Bar di tapas a due strade da Plaza Nueva. Consigliatissimo: locale curato, servizio professionale e ottima materia prima. Un acquisto sicuro.',
      '距新广场两条街的 tapas 酒吧，强烈推荐：环境讲究、服务专业、食材好，稳妥之选。'),
    dishes: T('Montadito de gambas con alioli, tarta de queso', 'Prawn and aioli montadito, cheesecake', 'Montadito crevettes-aïoli, cheesecake', 'Montadito mit Garnelen und Aioli, Käsekuchen', 'Montadito di gamberi con alioli, cheesecake', '蒜泥蛋黄酱大虾小面包、芝士蛋糕'),
  },
  // ───────── Arenal y Plaza Nueva ─────────
  coloniales: {
    id: 'coloniales', name: 'Taberna Coloniales', lat: 37.3866638, lng: -5.9948448, placeId: 'ChIJ26hFuRBsEg0RER3tUjJykNI', priceLevel: 'low', phone: '+34 954 22 93 81', photoFrom: 'columnas',
    desc: T('Taberna de toda la vida junto a la Plaza Nueva: siempre a tope, con tapas muy buenas, grandes y baratas. Abre todos los días sin cerrar a mediodía.',
      'An old-school tavern near Plaza Nueva: always packed, with very good, large and cheap tapas. Open all day, every day.',
      'Taverne de toujours près de la Plaza Nueva : toujours pleine, tapas très bonnes, copieuses et pas chères. Ouvert toute la journée, tous les jours.',
      'Traditionstaverne nahe der Plaza Nueva: immer voll, sehr gute, große und günstige Tapas. Täglich durchgehend geöffnet.',
      'Taverna di sempre vicino a Plaza Nueva: sempre piena, tapas buonissime, abbondanti ed economiche. Aperto tutto il giorno, tutti i giorni.',
      '新广场附近的老牌酒馆：总是满座，tapas 好吃、份量大又便宜。每天全天营业。'),
  },
  petitcomite: {
    id: 'petitcomite', name: 'Petit Comité', lat: 37.3845776, lng: -5.9967345, placeId: 'ChIJd3Uf3xZsEg0RaoWrHQqV8ns', priceLevel: 'high', phone: '+34 954 22 95 95', photoFrom: 'canabota',
    desc: T('Restaurante con mucho encanto en el Arenal, junto a la plaza de toros: decoración preciosa con luz tenue, ideal para cenar. Atención muy profesional.',
      'A charming restaurant in the Arenal, by the bullring: beautiful, softly lit décor – ideal for dinner. Very professional service.',
      'Restaurant plein de charme dans l’Arenal, près des arènes : jolie déco à la lumière tamisée, idéal pour dîner. Service très professionnel.',
      'Restaurant mit viel Charme im Arenal, nahe der Stierkampfarena: schöne Einrichtung, gedämpftes Licht – ideal zum Abendessen. Sehr professioneller Service.',
      'Ristorante pieno di fascino nell’Arenal, vicino all’arena: arredamento bellissimo e luci soffuse, ideale per cena. Servizio molto professionale.',
      '阿雷纳尔区斗牛场旁极具魅力的餐厅：装修漂亮、灯光柔和，适合晚餐。服务非常专业。'),
    dishes: T('Croquetas, ensaladilla, albóndigas de retinto, leche frita', 'Croquettes, Russian salad, retinto beef meatballs, fried milk pudding', 'Croquettes, salade russe, boulettes de bœuf retinto, lait frit', 'Kroketten, Russischer Salat, Retinto-Rindfleischbällchen, „leche frita“', 'Crocchette, insalata russa, polpette di manzo retinto, latte fritto', '可乐饼、俄式土豆沙拉、雷蒂恩塔牛肉丸、炸牛奶'),
  },
  castizo: {
    id: 'castizo', name: 'Barra Castizo', lat: 37.3890326, lng: -5.9990424, placeId: 'ChIJj582iBFsEg0RBcjNZ0LNhco', priceLevel: 'medium', phone: '+34 955 18 05 62', photoFrom: 'contenedor',
    desc: T('Barra con la cocina a la vista en la calle Zaragoza: platos espectaculares, muy bien presentados y con productos de calidad. Mejor reservar.',
      'A bar with an open kitchen on Calle Zaragoza: spectacular, beautifully presented dishes with quality produce. Best to book.',
      'Comptoir avec cuisine ouverte rue Zaragoza : plats spectaculaires, très bien présentés, produits de qualité. Réservez.',
      'Theke mit offener Küche in der Calle Zaragoza: spektakuläre, schön angerichtete Gerichte mit hochwertigen Produkten. Besser reservieren.',
      'Bancone con cucina a vista in calle Zaragoza: piatti spettacolari, ben presentati e con prodotti di qualità. Meglio prenotare.',
      'Zaragoza 街的开放式厨房吧台：菜品惊艳、摆盘讲究、食材上乘。建议预订。'),
    dishes: T('Croquetas, carnes y, de postre, tarta de queso', 'Croquettes, meat dishes and cheesecake to finish', 'Croquettes, viandes et cheesecake pour finir', 'Kroketten, Fleischgerichte und zum Schluss Käsekuchen', 'Crocchette, carni e, per finire, cheesecake', '可乐饼、肉类，最后来块芝士蛋糕'),
  },
  chunga: {
    id: 'chunga', name: 'La Chunga · Tapas y Platillos', lat: 37.3886863, lng: -6.0019751, placeId: 'ChIJjcJX-BJsEg0R0UheWDwcr9A', priceLevel: 'low', phone: '+34 955 18 08 44', photoFrom: 'templo',
    desc: T('Tapas de fusión con toque asiático en la calle Arjona, junto a la estación de autobuses de Plaza de Armas. Buen servicio y postres generosos.',
      'Fusion tapas with an Asian twist on Calle Arjona, by the Plaza de Armas bus station. Good service and generous desserts.',
      'Tapas fusion aux accents asiatiques rue Arjona, près de la gare routière Plaza de Armas. Bon service, desserts généreux.',
      'Fusion-Tapas mit asiatischem Touch in der Calle Arjona, beim Busbahnhof Plaza de Armas. Guter Service, großzügige Desserts.',
      'Tapas fusion con tocco asiatico in calle Arjona, vicino alla stazione degli autobus di Plaza de Armas. Buon servizio e dolci abbondanti.',
      'Arjona 街的亚洲风味融合 tapas，靠近 Plaza de Armas 汽车站。服务好，甜点份量足。'),
    dishes: T('Carrillera, alioli de albahaca, queso de cabra', 'Pork cheek, basil aioli, goat’s cheese', 'Joue de porc, aïoli au basilic, fromage de chèvre', 'Schweinebäckchen, Basilikum-Aioli, Ziegenkäse', 'Guancia, alioli al basilico, formaggio di capra', '猪脸肉、罗勒蒜泥蛋黄酱、山羊奶酪'),
  },
  // ───────── Santa Cruz y Catedral ─────────
  librero: {
    id: 'librero', name: 'El Librero · Tapas y Quesos', lat: 37.3856973, lng: -5.9902799, placeId: 'ChIJtRl1ZBlsEg0RveSU0wXRQU4', priceLevel: 'medium', phone: '+34 954 83 91 62', photoFrom: 'duo',
    desc: T('Local pequeño y con mucho encanto junto a la Catedral (Pasaje Andreu): quesos, buenos vinos y tapas caseras. Mejor reservar; domingo cerrado.',
      'A small, charming spot by the Cathedral (Pasaje Andreu): cheeses, good wines and home-style tapas. Best to book; closed Sunday.',
      'Petite adresse pleine de charme près de la cathédrale (Pasaje Andreu) : fromages, bons vins et tapas maison. Réservez ; fermé le dimanche.',
      'Kleines, charmantes Lokal bei der Kathedrale (Pasaje Andreu): Käse, gute Weine und hausgemachte Tapas. Besser reservieren; sonntags zu.',
      'Localino pieno di fascino vicino alla Cattedrale (Pasaje Andreu): formaggi, buoni vini e tapas casalinghe. Meglio prenotare; domenica chiuso.',
      '大教堂旁（Andreu 小巷）很有情调的小店：奶酪、好酒和家常 tapas。建议预订，周日休息。'),
    dishes: T('Tabla de quesos, espinacas con garbanzos', 'Cheese board, spinach with chickpeas', 'Plateau de fromages, épinards aux pois chiches', 'Käseplatte, Spinat mit Kichererbsen', 'Tagliere di formaggi, spinaci con ceci', '奶酪拼盘、鹰嘴豆菠菜'),
  },
  // ───────── Desayunos y meriendas ─────────
  jester: {
    id: 'jester', name: 'Jester Specialty Coffee', lat: 37.3858428, lng: -5.9863469, placeId: 'ChIJfUhbgx5sEg0R04Vsf2ucfD0', priceLevel: 'low', phone: '+34 854 74 27 37', photoFrom: 'syra',
    desc: T('Café de especialidad y zumos junto a los Jardines de Murillo, con terraza al sol. Recomendado para desayunos y meriendas.',
      'Specialty coffee and juices by the Murillo Gardens, with a sunny terrace. Recommended for breakfast and afternoon snacks.',
      'Café de spécialité et jus près des jardins de Murillo, terrasse au soleil. Recommandé pour le petit-déjeuner et le goûter.',
      'Spezialitätenkaffee und Säfte an den Murillo-Gärten, mit sonniger Terrasse. Empfohlen für Frühstück und Nachmittag.',
      'Caffè specialty e spremute vicino ai Giardini di Murillo, con terrazza al sole. Consigliato per colazioni e merende.',
      '穆里略花园旁的精品咖啡和果汁店，有阳光露台。推荐早餐和下午茶。'),
    dishes: T('Café de especialidad, zumos, brownie', 'Specialty coffee, juices, brownie', 'Café de spécialité, jus, brownie', 'Spezialitätenkaffee, Säfte, Brownie', 'Caffè specialty, spremute, brownie', '精品咖啡、果汁、布朗尼'),
  },
  dodici: {
    id: 'dodici', name: 'Dodici + Brunch', lat: 37.3928795, lng: -6.0019713, placeId: 'ChIJ0Qi7RmptEg0R_O9IaP3u2r4', priceLevel: 'medium', phone: '+34 655 90 03 95', photoFrom: 'otto',
    desc: T('Ideal para desayunos y meriendas, en la calle Marqués de Paradas. Raciones muy generosas. Todos los días de 8:00 a 15:30.',
      'Ideal for breakfast and brunch, on Calle Marqués de Paradas. Very generous portions. Daily 8:00–15:30.',
      'Idéal pour petit-déjeuner et brunch, rue Marqués de Paradas. Portions très généreuses. Tous les jours 8 h–15 h 30.',
      'Ideal zum Frühstück und Brunch, in der Calle Marqués de Paradas. Sehr großzügige Portionen. Täglich 8–15:30 Uhr.',
      'Ideale per colazioni e brunch, in calle Marqués de Paradas. Porzioni molto abbondanti. Tutti i giorni 8:00–15:30.',
      'Marqués de Paradas 街上的早午餐店，份量很足。每天 8:00–15:30。'),
    dishes: T('Bagels, tostadas y bowls', 'Bagels, toasts and bowls', 'Bagels, tartines et bowls', 'Bagels, Toasts und Bowls', 'Bagel, toast e bowl', '贝果、吐司和碗餐'),
  },
  panypiu: {
    id: 'panypiu', name: 'Panypiu', lat: 37.3899245, lng: -5.9896867, placeId: 'ChIJT7VeahtsEg0RJvkal6y3jAM', priceLevel: 'low', phone: '+34 954 21 93 48', photoFrom: 'nini',
    desc: T('Panadería-cafetería junto a la Alfalfa: desayunos geniales y muy buen pan. Domingo cerrado.',
      'A bakery-café by the Alfalfa: great breakfasts and excellent bread. Closed Sunday.',
      'Boulangerie-café près de l’Alfalfa : petits-déjeuners géniaux et très bon pain. Fermé le dimanche.',
      'Bäckerei-Café an der Alfalfa: tolles Frühstück und sehr gutes Brot. Sonntags geschlossen.',
      'Panetteria-caffetteria vicino all’Alfalfa: colazioni fantastiche e ottimo pane. Domenica chiuso.',
      '阿尔法尔法广场旁的面包咖啡店：早餐很棒，面包特别好。周日休息。'),
    dishes: T('Pan del día, palmera, quiche', 'Fresh bread, palmier pastry, quiche', 'Pain du jour, palmier, quiche', 'Frisches Brot, Schweineohr, Quiche', 'Pane del giorno, ventaglio, quiche', '当日面包、蝴蝶酥、法式咸派'),
  },
  comercio: {
    id: 'comercio', name: 'Bar El Comercio', lat: 37.3907796, lng: -5.992376, placeId: 'ChIJn7ebyRpsEg0R4mdfa4uHpsw', priceLevel: 'low', phone: '+34 665 90 59 85', photoFrom: 'virgen',
    desc: T('Bar centenario en la calle Lineros, famoso por su desayuno de chocolate con churros hechos al momento. Domingo cerrado.',
      'A century-old bar on Calle Lineros, famous for its breakfast of hot chocolate with freshly made churros. Closed Sunday.',
      'Bar centenaire rue Lineros, célèbre pour son petit-déjeuner chocolat-churros faits minute. Fermé le dimanche.',
      'Über hundert Jahre alte Bar in der Calle Lineros, berühmt für Frühstück mit heißer Schokolade und frischen Churros. Sonntags zu.',
      'Bar centenario in calle Lineros, famoso per la colazione con cioccolata e churros fatti al momento. Domenica chiuso.',
      'Lineros 街的百年老店，以现炸吉事果配热巧克力早餐闻名。周日休息。'),
    dishes: T('Chocolate con churros', 'Hot chocolate with churros', 'Chocolat chaud et churros', 'Heiße Schokolade mit Churros', 'Cioccolata con churros', '热巧克力配吉事果'),
  },
  donacarmen: {
    id: 'donacarmen', name: 'Doña Carmen', lat: 37.3920278, lng: -5.9966361, placeId: 'ChIJ____PxFsEg0RwONFNIWAt4I', priceLevel: 'low', phone: '+34 955 67 31 29', photoFrom: 'chia',
    desc: T('Cafetería de barrio en la calle San Eloy, con clientela local: churros y chocolate muy buenos para desayunar. Domingo cerrado.',
      'A neighbourhood café on Calle San Eloy with local regulars: very good churros and chocolate for breakfast. Closed Sunday.',
      'Café de quartier rue San Eloy, clientèle locale : très bons churros et chocolat au petit-déjeuner. Fermé le dimanche.',
      'Nachbarschaftscafé in der Calle San Eloy mit Stammgästen: sehr gute Churros mit Schokolade zum Frühstück. Sonntags zu.',
      'Caffetteria di quartiere in calle San Eloy, clientela locale: ottimi churros e cioccolata a colazione. Domenica chiuso.',
      'San Eloy 街的街坊咖啡馆，本地客多：早餐的吉事果和巧克力很棒。周日休息。'),
    dishes: T('Churros con chocolate, tostada de jamón', 'Churros with chocolate, ham toast', 'Churros au chocolat, tartine au jambon', 'Churros mit Schokolade, Schinkentoast', 'Churros con cioccolata, toast al prosciutto', '吉事果配巧克力、火腿吐司'),
  },
  cafevalle: {
    id: 'cafevalle', name: 'Café del Valle', lat: 37.3775254, lng: -5.9983889, placeId: 'ChIJwW5gMjxsEg0RJU1FxRQPsco', priceLevel: 'low', phone: '+34 854 64 31 98', photoFrom: 'comissura',
    desc: T('Cafetería tranquila para desayunar sin prisas, con buenos zumos y buen café.',
      'A quiet café for an unhurried breakfast, with good juices and good coffee.',
      'Café tranquille pour un petit-déjeuner sans hâte, bons jus et bon café.',
      'Ruhiges Café für ein entspanntes Frühstück, mit guten Säften und gutem Kaffee.',
      'Caffetteria tranquilla per una colazione senza fretta, con buone spremute e buon caffè.',
      '安静的咖啡馆，适合悠闲吃早餐，果汁和咖啡都不错。'),
  },
  alfonsito: {
    id: 'alfonsito', name: 'Alfonsito', lat: 37.3894579, lng: -5.9845948, placeId: 'ChIJHQ0yLA5tEg0RnBOl-BKa1Yc', priceLevel: 'low', phone: '+34 637 12 52 30', photoFrom: 'lamala',
    desc: T('Brunch y meriendas en la Plaza de San Agustín, a pocos minutos de Ibarra: tostadas, bagels y zumos naturales.',
      'Brunch and afternoon snacks on Plaza de San Agustín, a few minutes from Ibarra: toasts, bagels and fresh juices.',
      'Brunch et goûters place San Agustín, à quelques minutes d’Ibarra : tartines, bagels et jus frais.',
      'Brunch und Nachmittagssnacks an der Plaza de San Agustín, wenige Minuten von Ibarra: Toasts, Bagels, frische Säfte.',
      'Brunch e merende in Plaza de San Agustín, a pochi minuti da Ibarra: toast, bagel e spremute.',
      '圣阿古斯丁广场上的早午餐和下午茶，离 Ibarra 公寓几分钟：吐司、贝果和鲜榨果汁。'),
  },
};

/** Orden de «Toda Sevilla». Los id que no están en NEW_PLACES vienen de restaurantData.ts. */
export const SEVILLA_LISTS: Record<SevillaZone, string[]> = {
  breakfast: ['comercio', 'donacarmen', 'panypiu', 'cacharreria', 'creme', 'dodici', 'jester', 'alfonsito', 'cafevalle'],
  triana: ['tipico', 'golondrinas', 'puratasca', 'alfareria21', 'abaceriatriana', 'vargas', 'criaito', 'solysombra'],
  alameda: ['duo', 'antojo', 'dosdemayo', 'azotea', 'cantina', 'rinconcillo', 'perroviejo', 'gorda'],
  centro: ['baralfalfa', 'alambique', 'favorito'],
  arenal: ['petitcomite', 'castizo', 'coloniales', 'chunga'],
  santacruz: ['santelmo', 'labartola', 'ovejas', 'librero'],
};
