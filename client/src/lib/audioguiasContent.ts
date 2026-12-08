// «Descubre Sevilla con Rocío»: textos, fotos y créditos de las 14 audioguías culturales.
// Los audios, títulos oficiales, duraciones y capítulos salen de audioguias.generated.json
// (generado por scripts/audioguias/build.py a partir de manifest.json y del inventario).
import type { Apartment, Language } from '@/lib/i18n';
import catalogJson from '@/lib/audioguias.generated.json';

import foto01 from '@assets/audioguias/guia-01.webp';
import foto02 from '@assets/audioguias/guia-02.webp';
import foto03 from '@assets/audioguias/guia-03.webp';
import foto04 from '@assets/audioguias/guia-04.webp';
import foto05 from '@assets/audioguias/guia-05.webp';
import foto06 from '@assets/audioguias/guia-06.webp';
import foto07 from '@assets/audioguias/guia-07.webp';
import foto08 from '@assets/audioguias/guia-08.webp';
import foto09 from '@assets/audioguias/guia-09.webp';
import foto10 from '@assets/audioguias/guia-10.webp';
import foto11 from '@assets/audioguias/guia-11.webp';
import foto12 from '@assets/audioguias/guia-12.webp';
import foto13 from '@assets/audioguias/guia-13.webp';
import foto14 from '@assets/audioguias/guia-14.webp';
import foto01s from '@assets/audioguias/guia-01-480.webp';
import foto02s from '@assets/audioguias/guia-02-480.webp';
import foto03s from '@assets/audioguias/guia-03-480.webp';
import foto04s from '@assets/audioguias/guia-04-480.webp';
import foto05s from '@assets/audioguias/guia-05-480.webp';
import foto06s from '@assets/audioguias/guia-06-480.webp';
import foto07s from '@assets/audioguias/guia-07-480.webp';
import foto08s from '@assets/audioguias/guia-08-480.webp';
import foto09s from '@assets/audioguias/guia-09-480.webp';
import foto10s from '@assets/audioguias/guia-10-480.webp';
import foto11s from '@assets/audioguias/guia-11-480.webp';
import foto12s from '@assets/audioguias/guia-12-480.webp';
import foto13s from '@assets/audioguias/guia-13-480.webp';
import foto14s from '@assets/audioguias/guia-14-480.webp';

export const AUDIO_LANGS: Language[] = ['es', 'en', 'fr', 'de', 'it', 'zh'];

// Dónde están publicados los MP3. Por defecto, en la propia web (client/public/audio/audioguias).
// Si algún día se mueven a otro almacenamiento (p. ej. Cloudflare R2), basta con VITE_AUDIOGUIAS_BASE_URL.
const BASE = ((import.meta.env.VITE_AUDIOGUIAS_BASE_URL as string | undefined) || '/audio/audioguias').replace(/\/$/, '');
export const audioUrl = (file: string) => `${BASE}/${file}`;
export const scriptUrl = (file: string) => `/audio/audioguias/guiones/${file.replace(/\.mp3$/, '.json')}`;

export interface Chapter { title: string; start: number }
export interface AudioVersion { title: string; file: string; duration: number; chapters: Chapter[]; sha256: string }
interface CatalogGuide { id: string; slug: string; titles: Record<Language, string>; audio: Partial<Record<Language, AudioVersion>> }
const catalog = catalogJson as unknown as { guides: Record<string, CatalogGuide> };

type L6 = Record<Language, string>;

interface PhotoCredit { file: string; author: string; license: string; licenseUrl: string }

interface GuideExtra {
  photo: string;
  photoSmall: string;
  credit: PhotoCredit;
  description: L6;
  alt: L6;
}

const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`;
const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const BY_SA_3 = 'https://creativecommons.org/licenses/by-sa/3.0/';
const BY_SA_3_ES = 'https://creativecommons.org/licenses/by-sa/3.0/es/';
const BY_3 = 'https://creativecommons.org/licenses/by/3.0/';

const EXTRA: Record<string, GuideExtra> = {
  '01': {
    photo: foto01, photoSmall: foto01s,
    credit: { file: 'Catedral y Giralda de Sevilla.jpg', author: 'Jnov', license: 'CC BY-SA 3.0', licenseUrl: BY_SA_3 },
    description: {
      es: 'Una torre con muchas etapas, un patio que recuerda la mezquita y un retablo que se aprende a mirar. Rocío te enseña a leer la Catedral por dentro y por fuera.',
      en: 'A tower with many lives, a courtyard that remembers the mosque and an altarpiece you learn to read. Rocío shows you the Cathedral inside and out.',
      fr: 'Une tour aux multiples époques, une cour qui rappelle la mosquée et un retable qu’on apprend à regarder. Rocío vous fait lire la Cathédrale, dedans comme dehors.',
      de: 'Ein Turm mit vielen Epochen, ein Hof, der an die Moschee erinnert, und ein Altar, den man lesen lernt. Rocío zeigt dir die Kathedrale von innen und außen.',
      it: 'Una torre dalle molte epoche, un cortile che ricorda la moschea e una pala d’altare da imparare a guardare. Rocío ti racconta la Cattedrale dentro e fuori.',
      zh: '一座历经多个时代的塔、一处让人想起清真寺的庭院、一座需要学着去看的祭坛画。Rocío 带你从里到外读懂大教堂。',
      pl: 'Wieża o wielu życiach, dziedziniec pamiętający meczet i ołtarz, który uczysz się czytać. Rocío pokazuje ci katedrę od środka i z zewnątrz.',
      pt: 'Uma torre com muitas vidas, um pátio que lembra a mesquita e um retábulo que se aprende a ler. A Rocío mostra-lhe a Catedral por dentro e por fora.',
    },
    alt: {
      es: 'La Giralda y la fachada gótica de la Catedral de Sevilla entre naranjos',
      en: 'The Giralda and the Gothic façade of Seville Cathedral framed by orange trees',
      fr: 'La Giralda et la façade gothique de la cathédrale de Séville entre les orangers',
      de: 'Die Giralda und die gotische Fassade der Kathedrale von Sevilla zwischen Orangenbäumen',
      it: 'La Giralda e la facciata gotica della Cattedrale di Siviglia tra gli aranci',
      zh: '橙树之间的 Giralda 塔与塞维利亚大教堂哥特式立面',
      pl: 'Giralda i gotycka fasada katedry w Sewilli w otoczeniu drzew pomarańczowych',
      pt: 'A Giralda e a fachada gótica da Catedral de Sevilha emolduradas por laranjeiras',
    },
  },
  '02': {
    photo: foto02, photoSmall: foto02s,
    credit: { file: 'Sevilla - Real Alcázar - Patio de las Doncellas.jpg', author: 'Benjamin Smith', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'Un palacio que nunca dejó de cambiar: de las huellas islámicas al palacio de Pedro I, el Patio de las Doncellas y unos jardines que invitan a seguir mirando.',
      en: 'A palace that never stopped changing: from its Islamic traces to Peter I’s palace, the Courtyard of the Maidens and gardens that invite you to keep looking.',
      fr: 'Un palais qui n’a jamais cessé de changer : des traces islamiques au palais de Pierre Ier, le patio des Demoiselles et des jardins qui invitent à prolonger le regard.',
      de: 'Ein Palast, der sich ständig verändert hat: von islamischen Spuren über den Palast Peters I. und den Patio de las Doncellas bis zu den Gärten.',
      it: 'Un palazzo che non ha mai smesso di cambiare: dalle tracce islamiche al palazzo di Pietro I, il Patio de las Doncellas e giardini che invitano a guardare ancora.',
      zh: '一座从未停止变化的宫殿：从伊斯兰时期的痕迹到佩德罗一世的宫殿，再到少女庭院和令人流连的花园。',
      pl: 'Pałac, który nigdy nie przestał się zmieniać: od śladów islamskich po pałac Piotra I, Dziedziniec Panien i ogrody, które zachęcają, by patrzeć dalej.',
      pt: 'Um palácio que nunca parou de mudar: dos vestígios islâmicos ao palácio de Pedro I, o Pátio das Donzelas e jardins que convidam a continuar olhando.',
    },
    alt: {
      es: 'Patio de las Doncellas del Real Alcázar de Sevilla, con su estanque y arcos de yesería',
      en: 'The Courtyard of the Maidens in the Royal Alcázar of Seville, with its pool and stucco arches',
      fr: 'Le patio des Demoiselles du Real Alcázar de Séville, avec son bassin et ses arcs en stuc',
      de: 'Der Patio de las Doncellas im Real Alcázar von Sevilla mit Wasserbecken und Stuckbögen',
      it: 'Il Patio de las Doncellas del Real Alcázar di Siviglia, con la vasca e gli archi in stucco',
      zh: '塞维利亚王宫的少女庭院，水池与灰泥雕饰拱廊',
      pl: 'Dziedziniec Panien w Królewskim Alcázarze w Sewilli, z basenem i arkadami ze stiukami',
      pt: 'O Pátio das Donzelas do Real Alcázar de Sevilha, com o seu tanque e arcos de estuque',
    },
  },
  '03': {
    photo: foto03, photoSmall: foto03s,
    credit: { file: 'Plaza de España (Sevilla) - 01.jpg', author: 'Carlos Delgado', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'La exposición de 1929 quiso mostrar una nueva Sevilla. Descubre cómo leer la Plaza de España, su cerámica y la sombra ordenada del Parque de María Luisa.',
      en: 'The 1929 exhibition set out to show a new Seville. Learn to read the Plaza de España, its ceramics and the shaded design of María Luisa Park.',
      fr: 'L’exposition de 1929 voulait montrer une nouvelle Séville. Apprenez à lire la Plaza de España, ses céramiques et l’ombre savamment ordonnée du parc de María Luisa.',
      de: 'Die Ausstellung von 1929 wollte ein neues Sevilla zeigen. Lerne die Plaza de España, ihre Keramik und den schattigen Parque de María Luisa zu lesen.',
      it: 'L’esposizione del 1929 voleva mostrare una nuova Siviglia. Impara a leggere la Plaza de España, le sue ceramiche e l’ombra ordinata del Parco di María Luisa.',
      zh: '1929 年博览会想展示一个全新的塞维利亚。学着读懂西班牙广场、它的瓷砖，以及 María Luisa 公园精心安排的树荫。',
      pl: 'Wystawa z 1929 roku miała pokazać nową Sewillę. Naucz się czytać Plaza de España, jej ceramikę i zacieniony układ Parku Marii Luizy.',
      pt: 'A exposição de 1929 quis mostrar uma nova Sevilha. Aprenda a ler a Plaza de España, a sua cerâmica e o desenho sombreado do Parque de María Luisa.',
    },
    alt: {
      es: 'Vista de la Plaza de España de Sevilla con sus torres, el canal y la fuente central',
      en: 'View of Seville’s Plaza de España with its towers, canal and central fountain',
      fr: 'Vue de la Plaza de España de Séville avec ses tours, son canal et sa fontaine centrale',
      de: 'Blick auf die Plaza de España in Sevilla mit Türmen, Kanal und Brunnen',
      it: 'Veduta della Plaza de España di Siviglia con le torri, il canale e la fontana centrale',
      zh: '塞维利亚西班牙广场全景：塔楼、运河与中央喷泉',
      pl: 'Widok na Plaza de España w Sewilli z wieżami, kanałem i centralną fontanną',
      pt: 'Vista da Plaza de España de Sevilha com as suas torres, o canal e a fonte central',
    },
  },
  '04': {
    photo: foto04, photoSmall: foto04s,
    credit: { file: 'Casa de Pilatos - patio.jpg', author: 'o_andras', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'Una casa que aprendió nuevas formas tras el viaje de Fadrique: el patio, los azulejos, la escalera y las esculturas que conversan con la Antigüedad.',
      en: 'A house that learned new forms after Fadrique’s journey: the courtyard, the tiles, the staircase and sculptures in dialogue with Antiquity.',
      fr: 'Une maison qui a adopté de nouvelles formes après le voyage de Fadrique : le patio, les azulejos, l’escalier et des sculptures qui dialoguent avec l’Antiquité.',
      de: 'Ein Haus, das nach Fadriques Reise neue Formen annahm: der Patio, die Azulejos, die Treppe und Skulpturen im Gespräch mit der Antike.',
      it: 'Una casa che ha imparato nuove forme dopo il viaggio di Fadrique: il patio, gli azulejos, lo scalone e le sculture in dialogo con l’Antichità.',
      zh: 'Fadrique 的旅行让这座宅邸学会了新的样貌：庭院、瓷砖、楼梯，以及与古典时代对话的雕塑。',
      pl: 'Dom, który nauczył się nowych form po podróży Fadrique: dziedziniec, kafle, schody i rzeźby w dialogu z antykiem.',
      pt: 'Uma casa que aprendeu novas formas depois da viagem de Fadrique: o pátio, os azulejos, a escadaria e esculturas em diálogo com a Antiguidade.',
    },
    alt: {
      es: 'Patio principal de la Casa de Pilatos con su fuente central y arcos de yesería',
      en: 'Main courtyard of the Casa de Pilatos with its central fountain and stucco arches',
      fr: 'Patio principal de la Casa de Pilatos avec sa fontaine centrale et ses arcs en stuc',
      de: 'Hauptpatio der Casa de Pilatos mit Brunnen und Stuckbögen',
      it: 'Patio principale della Casa de Pilatos con la fontana centrale e gli archi in stucco',
      zh: '彼拉多宫主庭院，中央喷泉与灰泥雕饰拱廊',
      pl: 'Główny dziedziniec Casa de Pilatos z centralną fontanną i arkadami ze stiukami',
      pt: 'Pátio principal da Casa de Pilatos, com a fonte central e arcos de estuque',
    },
  },
  '05': {
    photo: foto05, photoSmall: foto05s,
    credit: { file: 'Patio principal del Palacio de las Dueñas (Sevilla).jpg', author: 'Jl FilpoC', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'Una casa con muchas vidas: el monasterio que le dio nombre, un patio para aprender a mirar, su jardín y el recuerdo de Antonio Machado.',
      en: 'A house with many lives: the convent that gave it its name, a courtyard to learn from, its garden and the memory of Antonio Machado.',
      fr: 'Une maison aux nombreuses vies : le monastère qui lui a donné son nom, un patio à apprendre à regarder, son jardin et le souvenir d’Antonio Machado.',
      de: 'Ein Haus mit vielen Leben: das Kloster, das ihm den Namen gab, ein Patio zum Schauenlernen, sein Garten und die Erinnerung an Antonio Machado.',
      it: 'Una casa dalle molte vite: il monastero che le ha dato il nome, un patio da imparare a guardare, il giardino e il ricordo di Antonio Machado.',
      zh: '一座有过许多人生的宅邸：赋予它名字的修道院、值得细看的庭院、花园，以及诗人 Antonio Machado 的记忆。',
      pl: 'Dom o wielu życiach: klasztor, od którego wziął nazwę, dziedziniec, z którego można się uczyć, ogród i pamięć o Antonio Machado.',
      pt: 'Uma casa com muitas vidas: o convento que lhe deu o nome, um pátio com que aprender, o seu jardim e a memória de Antonio Machado.',
    },
    alt: {
      es: 'Patio principal del Palacio de las Dueñas, con arcos amarillos, fuente y jardín',
      en: 'Main courtyard of the Palacio de las Dueñas, with yellow arches, fountain and garden',
      fr: 'Patio principal du palais de las Dueñas, avec arcs jaunes, fontaine et jardin',
      de: 'Hauptpatio des Palacio de las Dueñas mit gelben Bögen, Brunnen und Garten',
      it: 'Patio principale del Palazzo di Las Dueñas, con archi gialli, fontana e giardino',
      zh: '杜埃尼亚斯宫主庭院：黄色拱廊、喷泉与花园',
      pl: 'Główny dziedziniec Pałacu Dueñas z żółtymi arkadami, fontanną i ogrodem',
      pt: 'Pátio principal do Palacio de las Dueñas, com arcos amarelos, fonte e jardim',
    },
  },
  '06': {
    photo: foto06, photoSmall: foto06s,
    credit: { file: 'Fachada de la Iglesia del Salvador.jpg', author: 'anarey', license: 'CC BY-SA 3.0 ES', licenseUrl: BY_SA_3_ES },
    description: {
      es: 'Una plaza con muchas historias y un templo que tuvo que empezar de nuevo. Rocío te ayuda a entender su estructura, su luz y el gran retablo mayor.',
      en: 'A square full of stories and a church that had to begin again. Rocío helps you understand its structure, its light and the great high altarpiece.',
      fr: 'Une place pleine d’histoires et une église qui a dû tout recommencer. Rocío vous aide à comprendre sa structure, sa lumière et le grand retable.',
      de: 'Ein Platz voller Geschichten und eine Kirche, die neu beginnen musste. Rocío erklärt dir Bauweise, Licht und den großen Hochaltar.',
      it: 'Una piazza piena di storie e una chiesa che ha dovuto ricominciare da capo. Rocío ti aiuta a capirne struttura, luce e il grande retablo maggiore.',
      zh: '一座充满故事的广场，一座不得不重新开始的教堂。Rocío 带你理解它的结构、光线和宏伟的主祭坛画。',
      pl: 'Plac pełen historii i kościół, który musiał zaczynać od nowa. Rocío pomaga zrozumieć jego konstrukcję, światło i wielki ołtarz główny.',
      pt: 'Uma praça cheia de histórias e uma igreja que teve de recomeçar. A Rocío ajuda-o a entender a sua estrutura, a sua luz e o grande retábulo-mor.',
    },
    alt: {
      es: 'Fachada de ladrillo rojo y piedra de la Iglesia del Salvador de Sevilla',
      en: 'Red brick and stone façade of the Church of El Salvador in Seville',
      fr: 'Façade de brique rouge et de pierre de l’église du Salvador à Séville',
      de: 'Fassade aus rotem Backstein und Naturstein der Kirche El Salvador in Sevilla',
      it: 'Facciata in mattoni rossi e pietra della Chiesa del Salvador a Siviglia',
      zh: '塞维利亚萨尔瓦多教堂的红砖石材立面',
      pl: 'Fasada z czerwonej cegły i kamienia kościoła El Salvador w Sewilli',
      pt: 'Fachada de tijolo vermelho e pedra da Igreja do Salvador, em Sevilha',
    },
  },
  '07': {
    photo: foto07, photoSmall: foto07s,
    credit: { file: 'Museo de Bellas Artes, Sevilla. Patio.jpg', author: 'José Luis Filpo Cabana', license: 'CC BY 3.0', licenseUrl: BY_3 },
    description: {
      es: 'Un convento que aprendió a ser museo: sus patios, la iglesia barroca y las miradas de Zurbarán, Murillo y las cigarreras.',
      en: 'A convent that learned to be a museum: its courtyards, the Baroque church and the eyes of Zurbarán, Murillo and the cigar makers.',
      fr: 'Un couvent devenu musée : ses patios, l’église baroque et les regards de Zurbarán, de Murillo et des cigarières.',
      de: 'Ein Kloster, das zum Museum wurde: seine Patios, die Barockkirche und die Blicke von Zurbarán, Murillo und den Zigarrenarbeiterinnen.',
      it: 'Un convento che ha imparato a essere museo: i patii, la chiesa barocca e gli sguardi di Zurbarán, Murillo e delle sigaraie.',
      zh: '一座学会成为博物馆的修道院：庭院、巴洛克教堂，以及 Zurbarán、Murillo 和卷烟女工的目光。',
      pl: 'Klasztor, który nauczył się być muzeum: dziedzińce, barokowy kościół i spojrzenia Zurbarána, Murilla i robotnic z fabryki cygar.',
      pt: 'Um convento que aprendeu a ser museu: os seus pátios, a igreja barroca e o olhar de Zurbarán, Murillo e das cigarreiras.',
    },
    alt: {
      es: 'Claustro del Aljibe del Museo de Bellas Artes de Sevilla, con pozo y columnas',
      en: 'The Cistern Cloister of the Seville Museum of Fine Arts, with its well and columns',
      fr: 'Le cloître de l’Aljibe du musée des Beaux-Arts de Séville, avec son puits et ses colonnes',
      de: 'Der Kreuzgang des Aljibe im Museum der Schönen Künste von Sevilla mit Brunnen und Säulen',
      it: 'Il chiostro dell’Aljibe del Museo di Belle Arti di Siviglia, con pozzo e colonne',
      zh: '塞维利亚美术博物馆的蓄水池回廊，水井与石柱',
      pl: 'Krużganek Cysterny w Muzeum Sztuk Pięknych w Sewilli, ze studnią i kolumnami',
      pt: 'O Claustro do Aljibe do Museu de Belas Artes de Sevilha, com o poço e as colunas',
    },
  },
  '08': {
    photo: foto08, photoSmall: foto08s,
    credit: { file: 'Plaza de Doña Elvira (Sevilla).jpg', author: 'CarlosVdeHabsburgo', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'Un barrio que se aprende mirando: la historia de la judería, la imagen que se construyó en Doña Elvira, la plaza de Santa Cruz, Murillo y los Venerables.',
      en: 'A quarter you learn by looking: the history of the Jewish quarter, the image built around Doña Elvira, Santa Cruz square, Murillo and the Venerables.',
      fr: 'Un quartier qui s’apprend en regardant : l’histoire de la juiverie, l’image construite autour de Doña Elvira, la place de Santa Cruz, Murillo et les Venerables.',
      de: 'Ein Viertel, das man beim Schauen versteht: die Geschichte der Judería, das Bild der Plaza de Doña Elvira, die Plaza de Santa Cruz, Murillo und die Venerables.',
      it: 'Un quartiere che si impara guardando: la storia della judería, l’immagine costruita intorno a Doña Elvira, la piazza di Santa Cruz, Murillo e i Venerables.',
      zh: '一个需要用眼睛去学习的街区：犹太区的历史、Doña Elvira 广场的形象塑造、圣十字广场、Murillo 与 Venerables 医院。',
      pl: 'Dzielnica, którą poznaje się patrząc: historia dzielnicy żydowskiej, wizerunek zbudowany wokół Doña Elvira, plac Santa Cruz, Murillo i Venerables.',
      pt: 'Um bairro que se aprende olhando: a história da judiaria, a imagem construída em torno de Doña Elvira, a praça de Santa Cruz, Murillo e os Venerables.',
    },
    alt: {
      es: 'Plaza de Doña Elvira, en el barrio de Santa Cruz, con fuente y naranjos',
      en: 'Plaza de Doña Elvira in the Santa Cruz quarter, with fountain and orange trees',
      fr: 'La place Doña Elvira, dans le quartier de Santa Cruz, avec fontaine et orangers',
      de: 'Plaza de Doña Elvira im Viertel Santa Cruz mit Brunnen und Orangenbäumen',
      it: 'Plaza de Doña Elvira, nel quartiere di Santa Cruz, con fontana e aranci',
      zh: '圣十字街区的 Doña Elvira 广场，喷泉与橙树',
      pl: 'Plaza de Doña Elvira w dzielnicy Santa Cruz, z fontanną i drzewami pomarańczowymi',
      pt: 'Plaza de Doña Elvira, no bairro de Santa Cruz, com fonte e laranjeiras',
    },
  },
  '09': {
    photo: foto09, photoSmall: foto09s,
    credit: { file: 'Puente de Isabel II o de Triana, Sevilla.jpg', author: 'Noelia Campillo', license: 'CC BY-SA 3.0 ES', licenseUrl: BY_SA_3_ES },
    description: {
      es: 'La otra orilla: el puente que cambió sin perder su imagen, el Altozano, el barro de los alfareros, Santa Ana y un flamenco que no cabe en una postal.',
      en: 'The other bank: the bridge that changed without losing its image, the Altozano, the potters’ clay, Santa Ana and a flamenco that won’t fit on a postcard.',
      fr: 'L’autre rive : le pont qui a changé sans perdre son image, l’Altozano, l’argile des potiers, Santa Ana et un flamenco qui ne tient pas dans une carte postale.',
      de: 'Das andere Ufer: die Brücke, die sich wandelte, ohne ihr Bild zu verlieren, der Altozano, der Ton der Töpfer, Santa Ana und ein Flamenco jenseits der Postkarte.',
      it: 'L’altra sponda: il ponte che è cambiato senza perdere la sua immagine, l’Altozano, l’argilla dei vasai, Santa Ana e un flamenco che non sta in una cartolina.',
      zh: '河的另一岸：一座改变却未失原貌的桥、Altozano 广场、陶工的黏土、圣安娜教堂，以及明信片装不下的弗拉门戈。',
      pl: 'Drugi brzeg: most, który się zmienił, nie tracąc swojego wizerunku, Altozano, glina garncarzy, Santa Ana i flamenco, które nie mieści się na pocztówce.',
      pt: 'A outra margem: a ponte que mudou sem perder a sua imagem, o Altozano, o barro dos oleiros, Santa Ana e um flamenco que não cabe num postal.',
    },
    alt: {
      es: 'Puente de Isabel II (puente de Triana) iluminado de noche sobre el Guadalquivir',
      en: 'The Isabel II (Triana) Bridge lit up at night over the Guadalquivir',
      fr: 'Le pont d’Isabelle II (pont de Triana) illuminé la nuit sur le Guadalquivir',
      de: 'Die Isabel-II.-Brücke (Triana-Brücke) nachts beleuchtet über dem Guadalquivir',
      it: 'Il ponte di Isabel II (ponte di Triana) illuminato di notte sul Guadalquivir',
      zh: '夜色中横跨瓜达尔基维尔河的伊莎贝尔二世桥（Triana 桥）',
      pl: 'Most Izabeli II (Triana) oświetlony nocą nad Gwadalkiwirem',
      pt: 'A Ponte de Isabel II (Triana) iluminada à noite sobre o Guadalquivir',
    },
  },
  '10': {
    photo: foto10, photoSmall: foto10s,
    credit: { file: 'Sevilla - Torre del Oro and river Guadalquivir - 1.jpg', author: 'Benjamin Smith', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'Una ciudad que miraba al agua: la Torre del Oro y su nombre, el puerto atlántico del Arenal, las Atarazanas, la Caridad y la Maestranza.',
      en: 'A city that looked to the water: the Torre del Oro and its name, El Arenal’s Atlantic port, the Atarazanas shipyards, La Caridad and the Maestranza.',
      fr: 'Une ville tournée vers l’eau : la Torre del Oro et son nom, le port atlantique de l’Arenal, les Atarazanas, la Caridad et la Maestranza.',
      de: 'Eine Stadt mit Blick aufs Wasser: die Torre del Oro und ihr Name, der Atlantikhafen El Arenal, die Atarazanas, La Caridad und die Maestranza.',
      it: 'Una città che guardava all’acqua: la Torre del Oro e il suo nome, il porto atlantico dell’Arenal, le Atarazanas, la Caridad e la Maestranza.',
      zh: '一座面向河水的城市：黄金塔与它的名字、El Arenal 的大西洋港口、造船厂、慈善医院与斗牛场。',
      pl: 'Miasto zwrócone ku wodzie: Torre del Oro i jej nazwa, atlantycki port El Arenal, stocznie Atarazanas, La Caridad i Maestranza.',
      pt: 'Uma cidade virada para a água: a Torre del Oro e o seu nome, o porto atlântico do Arenal, os estaleiros das Atarazanas, a Caridad e a Maestranza.',
    },
    alt: {
      es: 'La Torre del Oro a orillas del Guadalquivir, con barcos en el río',
      en: 'The Torre del Oro on the banks of the Guadalquivir, with boats on the river',
      fr: 'La Torre del Oro au bord du Guadalquivir, avec des bateaux sur le fleuve',
      de: 'Die Torre del Oro am Ufer des Guadalquivir mit Booten auf dem Fluss',
      it: 'La Torre del Oro sulle rive del Guadalquivir, con barche sul fiume',
      zh: '瓜达尔基维尔河畔的黄金塔，河上停泊着船只',
      pl: 'Torre del Oro nad brzegiem Gwadalkiwiru, z łodziami na rzece',
      pt: 'A Torre del Oro na margem do Guadalquivir, com barcos no rio',
    },
  },
  '11': {
    photo: foto11, photoSmall: foto11s,
    credit: { file: 'Murallas macarena 2010001.jpg', author: 'Anual', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'Un barrio junto a una antigua frontera: cómo se levantó la muralla de tapial, sus puertas, lo que la ciudad decidió conservar y la basílica de la Esperanza.',
      en: 'A neighbourhood beside an old frontier: how the rammed-earth wall was built, its gates, what the city chose to keep and the Basilica of La Esperanza.',
      fr: 'Un quartier au bord d’une ancienne frontière : la construction du rempart en pisé, ses portes, ce que la ville a choisi de garder et la basilique de l’Esperanza.',
      de: 'Ein Viertel an einer alten Grenze: wie die Stampflehmmauer entstand, ihre Tore, was die Stadt bewahrte, und die Basilika der Esperanza.',
      it: 'Un quartiere lungo un’antica frontiera: come fu costruita la cinta in terra battuta, le sue porte, ciò che la città ha deciso di conservare e la basilica della Esperanza.',
      zh: '紧邻古老边界的街区：夯土城墙如何筑起、城门、城市选择保留的部分，以及 Esperanza 圣殿。',
      pl: 'Dzielnica przy dawnej granicy: jak zbudowano mur z ubitej ziemi, jego bramy, co miasto postanowiło zachować i bazylika La Esperanza.',
      pt: 'Um bairro junto a uma antiga fronteira: como se ergueu a muralha de taipa, as suas portas, o que a cidade decidiu conservar e a Basílica da Esperanza.',
    },
    alt: {
      es: 'Tramo de las murallas de la Macarena, con torre almenada, visto desde intramuros',
      en: 'Section of the Macarena walls with a crenellated tower, seen from inside the city',
      fr: 'Tronçon des remparts de la Macarena avec une tour crénelée, vu de l’intérieur',
      de: 'Abschnitt der Macarena-Stadtmauer mit Zinnenturm, von innen gesehen',
      it: 'Tratto delle mura della Macarena con torre merlata, visto dall’interno',
      zh: '从城内望去的 Macarena 城墙与带垛口的塔楼',
      pl: 'Fragment murów Macareny z blankowaną wieżą, widziany od strony miasta',
      pt: 'Troço das muralhas da Macarena com uma torre ameada, visto de dentro da cidade',
    },
  },
  '12': {
    photo: foto12, photoSmall: foto12s,
    credit: { file: 'Columnas Hércules Julio César.jpg', author: 'CarlosVdeHabsburgo', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'Dos formas de encontrarse: columnas romanas con mensaje renacentista en la Alameda y, en San Lorenzo, una iglesia hecha por etapas y la devoción del Gran Poder.',
      en: 'Two ways of meeting: Roman columns with a Renaissance message on the Alameda and, in San Lorenzo, a church built in stages and the devotion to Gran Poder.',
      fr: 'Deux façons de se retrouver : des colonnes romaines au message Renaissance sur l’Alameda et, à San Lorenzo, une église bâtie par étapes et la dévotion au Gran Poder.',
      de: 'Zwei Arten, sich zu begegnen: römische Säulen mit Renaissance-Botschaft auf der Alameda und in San Lorenzo eine Kirche aus vielen Epochen und die Verehrung des Gran Poder.',
      it: 'Due modi di incontrarsi: colonne romane con un messaggio rinascimentale sull’Alameda e, a San Lorenzo, una chiesa costruita per tappe e la devozione al Gran Poder.',
      zh: '两种相聚的方式：林荫广场上带着文艺复兴寓意的罗马石柱，以及圣洛伦索分阶段建成的教堂和对 Gran Poder 的信仰。',
      pl: 'Dwa sposoby spotkania: rzymskie kolumny z renesansowym przesłaniem na Alamedzie oraz, w San Lorenzo, kościół budowany etapami i kult Gran Poder.',
      pt: 'Duas formas de encontro: colunas romanas com mensagem renascentista na Alameda e, em San Lorenzo, uma igreja construída por etapas e a devoção ao Gran Poder.',
    },
    alt: {
      es: 'Columnas romanas de la Alameda de Hércules coronadas por Hércules y Julio César',
      en: 'Roman columns on the Alameda de Hércules topped by Hercules and Julius Caesar',
      fr: 'Colonnes romaines de l’Alameda de Hércules surmontées d’Hercule et de Jules César',
      de: 'Römische Säulen der Alameda de Hércules mit Herkules und Julius Cäsar',
      it: 'Colonne romane dell’Alameda de Hércules sormontate da Ercole e Giulio Cesare',
      zh: '赫拉克勒斯林荫广场上的罗马石柱，顶端是赫拉克勒斯与凯撒像',
      pl: 'Rzymskie kolumny na Alameda de Hércules zwieńczone posągami Herkulesa i Juliusza Cezara',
      pt: 'Colunas romanas da Alameda de Hércules coroadas por Hércules e Júlio César',
    },
  },
  '13': {
    photo: foto13, photoSmall: foto13s,
    credit: { file: 'Metropol Parasol Plaza de la Encarnación 1.jpg', author: 'kallerna', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'De la calle Quevedo a la plaza de la Encarnación: un convento desaparecido, un mercado que esperó 37 años, Las Setas, el Antiquarium y la calle Regina.',
      en: 'From Calle Quevedo to Plaza de la Encarnación: a vanished convent, a market that waited 37 years, Las Setas, the Antiquarium and Calle Regina.',
      fr: 'De la calle Quevedo à la place de la Encarnación : un couvent disparu, un marché qui a attendu 37 ans, Las Setas, l’Antiquarium et la calle Regina.',
      de: 'Von der Calle Quevedo zur Plaza de la Encarnación: ein verschwundenes Kloster, ein Markt, der 37 Jahre wartete, Las Setas, das Antiquarium und die Calle Regina.',
      it: 'Da calle Quevedo a plaza de la Encarnación: un convento scomparso, un mercato che ha atteso 37 anni, Las Setas, l’Antiquarium e calle Regina.',
      zh: '从 Quevedo 街到 Encarnación 广场：消失的修道院、等待了 37 年的市场、Las Setas、Antiquarium 与 Regina 街。',
      pl: 'Od ulicy Quevedo do Plaza de la Encarnación: zniknięty klasztor, targ, który czekał 37 lat, Las Setas, Antiquarium i ulica Regina.',
      pt: 'Da rua Quevedo à Plaza de la Encarnación: um convento desaparecido, um mercado que esperou 37 anos, as Setas, o Antiquarium e a rua Regina.',
    },
    alt: {
      es: 'Estructura de madera de Las Setas (Metropol Parasol) en la plaza de la Encarnación',
      en: 'The timber structure of Las Setas (Metropol Parasol) in Plaza de la Encarnación',
      fr: 'La structure en bois de Las Setas (Metropol Parasol) sur la place de la Encarnación',
      de: 'Die Holzkonstruktion von Las Setas (Metropol Parasol) auf der Plaza de la Encarnación',
      it: 'La struttura in legno di Las Setas (Metropol Parasol) in plaza de la Encarnación',
      zh: 'Encarnación 广场上 Las Setas（都市阳伞）的木结构',
      pl: 'Drewniana konstrukcja Las Setas (Metropol Parasol) na Plaza de la Encarnación',
      pt: 'A estrutura de madeira das Setas (Metropol Parasol) na Plaza de la Encarnación',
    },
  },
  '14': {
    photo: foto14, photoSmall: foto14s,
    credit: { file: 'Calle San Bartolomé 2024An001.jpg', author: 'Anual', license: 'CC BY-SA 4.0', licenseUrl: BY_SA_4 },
    description: {
      es: 'Desde la calle Conde de Ibarra: la iglesia de San Bartolomé, construida por etapas, la memoria de la judería y de 1391, Mercedarias, Levíes y el palacio de Mañara.',
      en: 'From Calle Conde de Ibarra: the church of San Bartolomé, built in stages, the memory of the Jewish quarter and of 1391, Mercedarias, Levíes and the Mañara palace.',
      fr: 'Depuis la calle Conde de Ibarra : l’église San Bartolomé, bâtie par étapes, la mémoire de la juiverie et de 1391, Mercedarias, Levíes et le palais de Mañara.',
      de: 'Von der Calle Conde de Ibarra aus: die Kirche San Bartolomé, in Etappen erbaut, die Erinnerung an die Judería und an 1391, Mercedarias, Levíes und der Mañara-Palast.',
      it: 'Da calle Conde de Ibarra: la chiesa di San Bartolomé, costruita per tappe, la memoria della judería e del 1391, Mercedarias, Levíes e il palazzo di Mañara.',
      zh: '从 Conde de Ibarra 街出发：分阶段建成的圣巴托洛梅教堂、犹太区与 1391 年的记忆、Mercedarias、Levíes 与 Mañara 宫。',
      pl: 'Od ulicy Conde de Ibarra: kościół San Bartolomé budowany etapami, pamięć o dzielnicy żydowskiej i roku 1391, Mercedarias, Levíes i pałac Mañara.',
      pt: 'Da rua Conde de Ibarra: a igreja de San Bartolomé, construída por etapas, a memória da judiaria e de 1391, as Mercedarias, Levíes e o palácio de Mañara.',
    },
    alt: {
      es: 'Portada y torre de la iglesia de San Bartolomé vistas desde la calle San Bartolomé',
      en: 'Doorway and bell tower of the church of San Bartolomé seen from Calle San Bartolomé',
      fr: 'Portail et clocher de l’église San Bartolomé vus depuis la calle San Bartolomé',
      de: 'Portal und Glockenturm der Kirche San Bartolomé von der Calle San Bartolomé aus',
      it: 'Portale e campanile della chiesa di San Bartolomé visti da calle San Bartolomé',
      zh: '从 San Bartolomé 街望去的圣巴托洛梅教堂大门与钟楼',
      pl: 'Portal i dzwonnica kościoła San Bartolomé widziane z ulicy San Bartolomé',
      pt: 'Portal e campanário da igreja de San Bartolomé vistos da rua San Bartolomé',
    },
  },
};

export interface Guide extends GuideExtra {
  id: string;
  slug: string;
  titles: L6;
  audio: Partial<Record<Language, AudioVersion>>;
  sourceUrl: string;
}

// Rocío grabó las audioguías en 6 idiomas (AUDIO_LANGS). En el resto de idiomas de la app
// los textos sí están traducidos, y el audio se ofrece en el idioma más cercano.
const AUDIO_FALLBACK: Partial<Record<Language, Language[]>> = { pl: ['en', 'es'], pt: ['es', 'en'] };
export const hasRecordedAudio = (lang: Language) => AUDIO_LANGS.includes(lang);
export const preferredAudioLang = (appLang: Language): Language =>
  hasRecordedAudio(appLang) ? appLang : AUDIO_FALLBACK[appLang]?.[0] ?? 'en';

// Títulos en los idiomas sin grabación (el catálogo generado solo trae los 6 grabados).
const EXTRA_TITLES: Partial<Record<Language, Record<string, string>>> = {
  pl: {
    '01': 'Katedra i Giralda', '02': 'Królewski Alcázar', '03': 'Plaza de España i Park Marii Luizy',
    '04': 'Casa de Pilatos', '05': 'Pałac Dueñas: dom o wielu życiach', '06': 'Kościół El Salvador',
    '07': 'Muzeum Sztuk Pięknych', '08': 'Dzielnica Santa Cruz', '09': 'Triana',
    '10': 'El Arenal i Torre del Oro', '11': 'La Macarena i jej mury', '12': 'Alameda de Hércules i San Lorenzo',
    '13': 'Encarnación–Regina i Las Setas — Capricho de Quevedo', '14': 'San Bartolomé i dawna dzielnica żydowska — Capricho de Ibarra',
  },
  pt: {
    '01': 'A Catedral e a Giralda', '02': 'Real Alcázar', '03': 'Plaza de España e Parque de María Luisa',
    '04': 'Casa de Pilatos', '05': 'Palacio de las Dueñas: uma casa com muitas vidas', '06': 'Igreja do Salvador',
    '07': 'Museu de Belas Artes', '08': 'Bairro de Santa Cruz', '09': 'Triana',
    '10': 'O Arenal e a Torre del Oro', '11': 'A Macarena e as suas muralhas', '12': 'Alameda de Hércules e San Lorenzo',
    '13': 'Encarnación–Regina e as Setas — Capricho de Quevedo', '14': 'San Bartolomé e a antiga judiaria — Capricho de Ibarra',
  },
};

export const GUIDES: Guide[] = Object.values(catalog.guides).map((g) => ({
  ...g,
  titles: { ...g.titles, pl: EXTRA_TITLES.pl![g.id] ?? g.titles.en, pt: EXTRA_TITLES.pt![g.id] ?? g.titles.en },
  ...EXTRA[g.id],
  sourceUrl: commons(EXTRA[g.id].credit.file),
}));

export const guideById = (id: string) => GUIDES.find((g) => g.id === id)!;

// Situación de cada audioguía (punto de referencia del lugar, comprobado con OpenStreetMap/Nominatim).
export const GUIDE_COORDS: Record<string, [number, number]> = {
  '01': [37.38621, -5.99256], // La Giralda
  '02': [37.38321, -5.99018], // Real Alcázar (Patio de Banderas)
  '03': [37.37690, -5.98565], // Plaza de España
  '04': [37.39024, -5.98725], // Casa de Pilatos
  '05': [37.39538, -5.98941], // Palacio de las Dueñas
  '06': [37.39007, -5.99269], // Iglesia del Salvador
  '07': [37.39242, -6.00001], // Museo de Bellas Artes
  '08': [37.38484, -5.99059], // Plaza de Doña Elvira (Santa Cruz)
  '09': [37.38540, -6.00307], // Plaza del Altozano (Triana)
  '10': [37.38240, -5.99632], // Torre del Oro
  '11': [37.40277, -5.98923], // Puerta de la Macarena
  '12': [37.39888, -5.99374], // Alameda de Hércules
  '13': [37.39312, -5.99185], // Las Setas (plaza de la Encarnación)
  '14': [37.38758, -5.98654], // Parroquia de San Bartolomé
};

// Mismas coordenadas que usa el resto de la app para cada apartamento.
export const APARTMENT_COORDS: Record<Apartment, [number, number]> = {
  ibarra: [37.3889, -5.9885],
  quevedo: [37.3954, -5.9930],
};

// Guía de barrio de cada apartamento. No intercambiar: 13 = Quevedo, 14 = Ibarra.
export const NEIGHBOURHOOD_GUIDE: Record<Apartment, string> = { quevedo: '13', ibarra: '14' };

// Presentación de «Conoce tu barrio»: menciona expresamente la calle del apartamento.
export const NEIGHBOURHOOD_INTRO: Record<Apartment, L6> = {
  quevedo: {
    es: 'Capricho de Quevedo está en la calle Quevedo 11. Desde tu puerta, Rocío te acompaña a la plaza de la Encarnación, Las Setas y la calle Regina.',
    en: 'Capricho de Quevedo is at Calle Quevedo 11. From your door, Rocío takes you to Plaza de la Encarnación, Las Setas and Calle Regina.',
    fr: 'Capricho de Quevedo se trouve au 11, calle Quevedo. Depuis votre porte, Rocío vous emmène place de la Encarnación, à Las Setas et dans la calle Regina.',
    de: 'Capricho de Quevedo liegt in der Calle Quevedo 11. Von deiner Haustür aus begleitet dich Rocío zur Plaza de la Encarnación, zu Las Setas und in die Calle Regina.',
    it: 'Capricho de Quevedo si trova in calle Quevedo 11. Dalla tua porta, Rocío ti accompagna in plaza de la Encarnación, a Las Setas e in calle Regina.',
    zh: 'Capricho de Quevedo 位于 Quevedo 街 11 号。Rocío 从你家门口出发，带你前往 Encarnación 广场、Las Setas 和 Regina 街。',
    pl: 'Capricho de Quevedo mieści się przy ulicy Quevedo 11. Spod twoich drzwi Rocío zabiera cię na Plaza de la Encarnación, do Las Setas i na ulicę Regina.',
    pt: 'O Capricho de Quevedo fica na rua Quevedo, 11. A partir da sua porta, a Rocío leva-o à Plaza de la Encarnación, às Setas e à rua Regina.',
  },
  ibarra: {
    es: 'Capricho de Ibarra está en la calle Conde de Ibarra 11–13. Desde tu puerta, Rocío te descubre San Bartolomé y la antigua Judería.',
    en: 'Capricho de Ibarra is at Calle Conde de Ibarra 11–13. From your door, Rocío introduces you to San Bartolomé and the old Jewish quarter.',
    fr: 'Capricho de Ibarra se trouve aux 11–13, calle Conde de Ibarra. Depuis votre porte, Rocío vous fait découvrir San Bartolomé et l’ancienne Judería.',
    de: 'Capricho de Ibarra liegt in der Calle Conde de Ibarra 11–13. Von deiner Haustür aus zeigt dir Rocío San Bartolomé und das alte jüdische Viertel.',
    it: 'Capricho de Ibarra si trova in calle Conde de Ibarra 11–13. Dalla tua porta, Rocío ti fa scoprire San Bartolomé e l’antica Judería.',
    zh: 'Capricho de Ibarra 位于 Conde de Ibarra 街 11–13 号。Rocío 从你家门口出发，带你认识 San Bartolomé 与旧犹太街区。',
    pl: 'Capricho de Ibarra mieści się przy ulicy Conde de Ibarra 11–13. Spod twoich drzwi Rocío pokazuje ci San Bartolomé i dawną dzielnicę żydowską.',
    pt: 'O Capricho de Ibarra fica na rua Conde de Ibarra, 11–13. A partir da sua porta, a Rocío apresenta-lhe San Bartolomé e a antiga judiaria.',
  },
};

export interface AudioUI {
  sectionTitle: string;
  sectionIntro: string;
  menuTitle: string;
  menuDesc: string;
  neighbourhood: string;
  explore: string;
  exploreIntro: string;
  listen: string;
  pause: string;
  resume: string;
  play: string;
  read: string;
  audioLanguage: string;
  notYet: string;
  durationNote: string;
  elapsed: string;
  remaining: string;
  seek: string;
  chapters: string;
  close: string;
  back10: string;
  forward10: string;
  sources: string;
  loadingScript: string;
  scriptError: string;
  audioError: string;
  photo: string;
  photoChanges: string;
  featured: string;
  nowPlaying: string;
  aboutAudio: string;
  mapShow: string;
  mapHide: string;
  mapTitle: string;
  yourApartment: string;
  viewCard: string;
  locate: string;
  locating: string;
  youAreHere: string;
  locationDenied: string;
  locationError: string;
  walkFromYou: string; // {n} = minutos, {d} = distancia
  walkFromApartment: string;
  directions: string;
}

export const AUDIO_UI: Record<Language, AudioUI> = {
  es: {
    sectionTitle: 'Descubre Sevilla con Rocío',
    sectionIntro: '14 audioguías culturales narradas por Rocío. Escúchalas a tu ritmo y páralas cuando quieras mirar, caminar o descansar.',
    menuTitle: 'Descubre Sevilla con Rocío',
    menuDesc: 'Audioguías culturales en tu idioma',
    neighbourhood: 'Conoce tu barrio',
    explore: 'Explora Sevilla',
    exploreIntro: 'Las otras 13 audioguías de la colección.',
    listen: 'Escuchar audioguía',
    pause: 'Pausar',
    resume: 'Continuar',
    play: 'Reproducir',
    read: 'Leer la guía',
    audioLanguage: 'Idioma del audio',
    notYet: 'Próximamente',
    durationNote: 'Duración del audio. La visita o el paseo llevan más tiempo.',
    elapsed: 'Transcurrido',
    remaining: 'Restante',
    seek: 'Posición en la audioguía',
    chapters: 'Capítulos',
    close: 'Cerrar',
    back10: 'Retroceder 10 segundos',
    forward10: 'Avanzar 10 segundos',
    sources: 'Fuentes',
    loadingScript: 'Cargando la guía…',
    scriptError: 'No se ha podido cargar el texto. Inténtalo de nuevo.',
    audioError: 'No se ha podido cargar el audio. Comprueba la conexión e inténtalo de nuevo.',
    photo: 'Foto',
    photoChanges: 'recortada y redimensionada',
    featured: 'Tu barrio',
    nowPlaying: 'Sonando',
    aboutAudio: 'Narración con voz sintética y música original. Se distinguen los hechos de las leyendas.',
    mapShow: 'Ver mapa de las audioguías',
    mapHide: 'Ocultar mapa',
    mapTitle: 'Mapa de las audioguías',
    yourApartment: 'Tu apartamento',
    viewCard: 'Ver ficha',
    locate: 'Dónde estoy',
    locating: 'Buscando tu ubicación…',
    youAreHere: 'Estás aquí',
    locationDenied: 'No tenemos permiso para ver tu ubicación. Puedes activarlo en los ajustes del navegador.',
    locationError: 'No se ha podido obtener tu ubicación. Inténtalo de nuevo.',
    walkFromYou: '≈ {d} · {n} min a pie desde donde estás',
    walkFromApartment: '≈ {d} · {n} min a pie desde tu apartamento',
    directions: 'Cómo llegar',
  },
  en: {
    sectionTitle: 'Discover Seville with Rocío',
    sectionIntro: '14 cultural audio guides narrated by Rocío. Listen at your own pace and pause whenever you want to look, walk or rest.',
    menuTitle: 'Discover Seville with Rocío',
    menuDesc: 'Cultural audio guides in your language',
    neighbourhood: 'Get to know your neighbourhood',
    explore: 'Explore Seville',
    exploreIntro: 'The other 13 audio guides in the collection.',
    listen: 'Listen to the audio guide',
    pause: 'Pause',
    resume: 'Resume',
    play: 'Play',
    read: 'Read the guide',
    audioLanguage: 'Audio language',
    notYet: 'Coming soon',
    durationNote: 'Audio length. The visit or walk takes longer.',
    elapsed: 'Elapsed',
    remaining: 'Remaining',
    seek: 'Position in the audio guide',
    chapters: 'Chapters',
    close: 'Close',
    back10: 'Back 10 seconds',
    forward10: 'Forward 10 seconds',
    sources: 'Sources',
    loadingScript: 'Loading the guide…',
    scriptError: 'The text could not be loaded. Please try again.',
    audioError: 'The audio could not be loaded. Check your connection and try again.',
    photo: 'Photo',
    photoChanges: 'cropped and resized',
    featured: 'Your neighbourhood',
    nowPlaying: 'Now playing',
    aboutAudio: 'Synthetic voice narration with original music. Facts and legends are clearly told apart.',
    mapShow: 'Show the audio guide map',
    mapHide: 'Hide map',
    mapTitle: 'Audio guide map',
    yourApartment: 'Your apartment',
    viewCard: 'View card',
    locate: 'Where am I',
    locating: 'Finding your location…',
    youAreHere: 'You are here',
    locationDenied: 'We don’t have permission to see your location. You can allow it in your browser settings.',
    locationError: 'Your location could not be found. Please try again.',
    walkFromYou: '≈ {d} · {n} min walk from where you are',
    walkFromApartment: '≈ {d} · {n} min walk from your apartment',
    directions: 'Directions',
  },
  fr: {
    sectionTitle: 'Découvrez Séville avec Rocío',
    sectionIntro: '14 audioguides culturels racontés par Rocío. Écoutez-les à votre rythme et faites une pause pour regarder, marcher ou vous reposer.',
    menuTitle: 'Découvrez Séville avec Rocío',
    menuDesc: 'Audioguides culturels dans votre langue',
    neighbourhood: 'Découvrez votre quartier',
    explore: 'Explorez Séville',
    exploreIntro: 'Les 13 autres audioguides de la collection.',
    listen: 'Écouter l’audioguide',
    pause: 'Pause',
    resume: 'Reprendre',
    play: 'Lecture',
    read: 'Lire le guide',
    audioLanguage: 'Langue de l’audio',
    notYet: 'Bientôt disponible',
    durationNote: 'Durée de l’audio. La visite ou la promenade prend plus de temps.',
    elapsed: 'Écoulé',
    remaining: 'Restant',
    seek: 'Position dans l’audioguide',
    chapters: 'Chapitres',
    close: 'Fermer',
    back10: 'Reculer de 10 secondes',
    forward10: 'Avancer de 10 secondes',
    sources: 'Sources',
    loadingScript: 'Chargement du guide…',
    scriptError: 'Impossible de charger le texte. Réessayez.',
    audioError: 'Impossible de charger l’audio. Vérifiez votre connexion et réessayez.',
    photo: 'Photo',
    photoChanges: 'recadrée et redimensionnée',
    featured: 'Votre quartier',
    nowPlaying: 'En cours',
    aboutAudio: 'Narration en voix de synthèse et musique originale. Les faits et les légendes sont distingués.',
    mapShow: 'Voir la carte des audioguides',
    mapHide: 'Masquer la carte',
    mapTitle: 'Carte des audioguides',
    yourApartment: 'Votre appartement',
    viewCard: 'Voir la fiche',
    locate: 'Où suis-je',
    locating: 'Recherche de votre position…',
    youAreHere: 'Vous êtes ici',
    locationDenied: 'Nous n’avons pas l’autorisation de voir votre position. Vous pouvez l’activer dans les réglages du navigateur.',
    locationError: 'Impossible d’obtenir votre position. Réessayez.',
    walkFromYou: '≈ {d} · {n} min à pied d’où vous êtes',
    walkFromApartment: '≈ {d} · {n} min à pied de votre appartement',
    directions: 'Itinéraire',
  },
  de: {
    sectionTitle: 'Entdecke Sevilla mit Rocío',
    sectionIntro: '14 kulturelle Audioguides, erzählt von Rocío. Hör sie in deinem Tempo und halte an, wann immer du schauen, gehen oder ausruhen möchtest.',
    menuTitle: 'Entdecke Sevilla mit Rocío',
    menuDesc: 'Kulturelle Audioguides in deiner Sprache',
    neighbourhood: 'Lerne dein Viertel kennen',
    explore: 'Erkunde Sevilla',
    exploreIntro: 'Die anderen 13 Audioguides der Sammlung.',
    listen: 'Audioguide anhören',
    pause: 'Pause',
    resume: 'Weiter',
    play: 'Abspielen',
    read: 'Guide lesen',
    audioLanguage: 'Audiosprache',
    notYet: 'Demnächst',
    durationNote: 'Länge des Audios. Besuch oder Spaziergang dauern länger.',
    elapsed: 'Vergangen',
    remaining: 'Verbleibend',
    seek: 'Position im Audioguide',
    chapters: 'Kapitel',
    close: 'Schließen',
    back10: '10 Sekunden zurück',
    forward10: '10 Sekunden vor',
    sources: 'Quellen',
    loadingScript: 'Guide wird geladen…',
    scriptError: 'Der Text konnte nicht geladen werden. Bitte versuche es erneut.',
    audioError: 'Das Audio konnte nicht geladen werden. Prüfe die Verbindung und versuche es erneut.',
    photo: 'Foto',
    photoChanges: 'zugeschnitten und verkleinert',
    featured: 'Dein Viertel',
    nowPlaying: 'Läuft gerade',
    aboutAudio: 'Erzählung mit synthetischer Stimme und Originalmusik. Fakten und Legenden werden klar unterschieden.',
    mapShow: 'Karte der Audioguides anzeigen',
    mapHide: 'Karte ausblenden',
    mapTitle: 'Karte der Audioguides',
    yourApartment: 'Dein Apartment',
    viewCard: 'Details ansehen',
    locate: 'Wo bin ich',
    locating: 'Standort wird gesucht…',
    youAreHere: 'Du bist hier',
    locationDenied: 'Wir haben keine Berechtigung für deinen Standort. Du kannst sie in den Browser-Einstellungen erlauben.',
    locationError: 'Dein Standort konnte nicht ermittelt werden. Bitte versuche es erneut.',
    walkFromYou: '≈ {d} · {n} Min. zu Fuß von deinem Standort',
    walkFromApartment: '≈ {d} · {n} Min. zu Fuß von deinem Apartment',
    directions: 'Route',
  },
  it: {
    sectionTitle: 'Scopri Siviglia con Rocío',
    sectionIntro: '14 audioguide culturali narrate da Rocío. Ascoltale con calma e mettile in pausa quando vuoi guardare, camminare o riposare.',
    menuTitle: 'Scopri Siviglia con Rocío',
    menuDesc: 'Audioguide culturali nella tua lingua',
    neighbourhood: 'Conosci il tuo quartiere',
    explore: 'Esplora Siviglia',
    exploreIntro: 'Le altre 13 audioguide della collezione.',
    listen: 'Ascolta l’audioguida',
    pause: 'Pausa',
    resume: 'Riprendi',
    play: 'Riproduci',
    read: 'Leggi la guida',
    audioLanguage: 'Lingua dell’audio',
    notYet: 'Prossimamente',
    durationNote: 'Durata dell’audio. La visita o la passeggiata richiedono più tempo.',
    elapsed: 'Trascorso',
    remaining: 'Rimanente',
    seek: 'Posizione nell’audioguida',
    chapters: 'Capitoli',
    close: 'Chiudi',
    back10: 'Indietro di 10 secondi',
    forward10: 'Avanti di 10 secondi',
    sources: 'Fonti',
    loadingScript: 'Caricamento della guida…',
    scriptError: 'Impossibile caricare il testo. Riprova.',
    audioError: 'Impossibile caricare l’audio. Controlla la connessione e riprova.',
    photo: 'Foto',
    photoChanges: 'ritagliata e ridimensionata',
    featured: 'Il tuo quartiere',
    nowPlaying: 'In riproduzione',
    aboutAudio: 'Narrazione con voce sintetica e musica originale. Fatti e leggende sono ben distinti.',
    mapShow: 'Mostra la mappa delle audioguide',
    mapHide: 'Nascondi mappa',
    mapTitle: 'Mappa delle audioguide',
    yourApartment: 'Il tuo appartamento',
    viewCard: 'Vedi la scheda',
    locate: 'Dove sono',
    locating: 'Ricerca della tua posizione…',
    youAreHere: 'Sei qui',
    locationDenied: 'Non abbiamo il permesso di vedere la tua posizione. Puoi attivarlo nelle impostazioni del browser.',
    locationError: 'Impossibile ottenere la tua posizione. Riprova.',
    walkFromYou: '≈ {d} · {n} min a piedi da dove sei',
    walkFromApartment: '≈ {d} · {n} min a piedi dal tuo appartamento',
    directions: 'Indicazioni',
  },
  zh: {
    sectionTitle: '跟 Rocío 一起探索塞维利亚',
    sectionIntro: '由 Rocío 讲述的 14 段文化语音导览。按自己的节奏收听，想看看、走走或休息时随时暂停。',
    menuTitle: '跟 Rocío 探索塞维利亚',
    menuDesc: '用你的语言收听文化导览',
    neighbourhood: '认识你的街区',
    explore: '探索塞维利亚',
    exploreIntro: '合集中的其他 13 段语音导览。',
    listen: '收听语音导览',
    pause: '暂停',
    resume: '继续',
    play: '播放',
    read: '阅读导览文本',
    audioLanguage: '音频语言',
    notYet: '即将上线',
    durationNote: '音频时长。实际参观或漫步需要更多时间。',
    elapsed: '已播放',
    remaining: '剩余',
    seek: '导览播放进度',
    chapters: '章节',
    close: '关闭',
    back10: '后退 10 秒',
    forward10: '前进 10 秒',
    sources: '资料来源',
    loadingScript: '正在加载导览文本…',
    scriptError: '文本加载失败，请重试。',
    audioError: '音频加载失败，请检查网络后重试。',
    photo: '图片',
    photoChanges: '已裁剪并调整尺寸',
    featured: '你的街区',
    nowPlaying: '正在播放',
    aboutAudio: '合成语音讲述，配以原创音乐。史实与传说分开讲述。',
    mapShow: '查看语音导览地图',
    mapHide: '隐藏地图',
    mapTitle: '语音导览地图',
    yourApartment: '你的公寓',
    viewCard: '查看详情',
    locate: '我在哪里',
    locating: '正在获取你的位置…',
    youAreHere: '你在这里',
    locationDenied: '没有获得位置权限。你可以在浏览器设置中允许。',
    locationError: '无法获取你的位置，请重试。',
    walkFromYou: '距你约 {d} · 步行约 {n} 分钟',
    walkFromApartment: '距公寓约 {d} · 步行约 {n} 分钟',
    directions: '路线',
  },
  pl: {
    sectionTitle: 'Odkryj Sewillę z Rocío',
    sectionIntro: '14 audioprzewodników kulturalnych z narracją Rocío. Słuchaj we własnym tempie i zatrzymuj, kiedy chcesz popatrzeć, pospacerować lub odpocząć.',
    menuTitle: 'Odkryj Sewillę z Rocío',
    menuDesc: 'Audioprzewodniki kulturalne',
    neighbourhood: 'Poznaj swoją okolicę',
    explore: 'Odkrywaj Sewillę',
    exploreIntro: 'Pozostałe 13 audioprzewodników z kolekcji.',
    listen: 'Posłuchaj audioprzewodnika',
    pause: 'Pauza',
    resume: 'Wznów',
    play: 'Odtwórz',
    read: 'Przeczytaj przewodnik',
    audioLanguage: 'Język nagrania',
    notYet: 'Wkrótce',
    durationNote: 'Długość nagrania. Zwiedzanie lub spacer trwa dłużej.',
    elapsed: 'Upłynęło',
    remaining: 'Pozostało',
    seek: 'Pozycja w audioprzewodniku',
    chapters: 'Rozdziały',
    close: 'Zamknij',
    back10: 'Cofnij o 10 sekund',
    forward10: 'Do przodu o 10 sekund',
    sources: 'Źródła',
    loadingScript: 'Wczytywanie przewodnika…',
    scriptError: 'Nie udało się wczytać tekstu. Spróbuj ponownie.',
    audioError: 'Nie udało się wczytać nagrania. Sprawdź połączenie i spróbuj ponownie.',
    photo: 'Zdjęcie',
    photoChanges: 'przycięte i przeskalowane',
    featured: 'Twoja okolica',
    nowPlaying: 'Teraz odtwarzane',
    aboutAudio: 'Narracja głosem syntetycznym z oryginalną muzyką. Fakty i legendy są wyraźnie rozdzielone.',
    mapShow: 'Pokaż mapę audioprzewodników',
    mapHide: 'Ukryj mapę',
    mapTitle: 'Mapa audioprzewodników',
    yourApartment: 'Twój apartament',
    viewCard: 'Zobacz kartę',
    locate: 'Gdzie jestem',
    locating: 'Ustalanie twojej lokalizacji…',
    youAreHere: 'Jesteś tutaj',
    locationDenied: 'Nie mamy uprawnień do twojej lokalizacji. Możesz na nie zezwolić w ustawieniach przeglądarki.',
    locationError: 'Nie udało się ustalić twojej lokalizacji. Spróbuj ponownie.',
    walkFromYou: '≈ {d} · {n} min pieszo od miejsca, w którym jesteś',
    walkFromApartment: '≈ {d} · {n} min pieszo od twojego apartamentu',
    directions: 'Jak dojść',
  },
  pt: {
    sectionTitle: 'Descubra Sevilha com a Rocío',
    sectionIntro: '14 audioguias culturais narradas pela Rocío. Ouça ao seu ritmo e pause sempre que quiser olhar, caminhar ou descansar.',
    menuTitle: 'Descubra Sevilha com a Rocío',
    menuDesc: 'Audioguias culturais',
    neighbourhood: 'Conheça o seu bairro',
    explore: 'Explore Sevilha',
    exploreIntro: 'As outras 13 audioguias da coleção.',
    listen: 'Ouvir a audioguia',
    pause: 'Pausa',
    resume: 'Retomar',
    play: 'Reproduzir',
    read: 'Ler o guia',
    audioLanguage: 'Idioma do áudio',
    notYet: 'Em breve',
    durationNote: 'Duração do áudio. A visita ou o passeio levam mais tempo.',
    elapsed: 'Decorrido',
    remaining: 'Restante',
    seek: 'Posição na audioguia',
    chapters: 'Capítulos',
    close: 'Fechar',
    back10: 'Recuar 10 segundos',
    forward10: 'Avançar 10 segundos',
    sources: 'Fontes',
    loadingScript: 'Carregando o guia…',
    scriptError: 'Não foi possível carregar o texto. Tente de novo.',
    audioError: 'Não foi possível carregar o áudio. Verifique a ligação e tente de novo.',
    photo: 'Foto',
    photoChanges: 'recortada e redimensionada',
    featured: 'O seu bairro',
    nowPlaying: 'A tocar agora',
    aboutAudio: 'Narração com voz sintética e música original. Factos e lendas são contados claramente separados.',
    mapShow: 'Ver o mapa das audioguias',
    mapHide: 'Ocultar mapa',
    mapTitle: 'Mapa das audioguias',
    yourApartment: 'O seu apartamento',
    viewCard: 'Ver ficha',
    locate: 'Onde estou',
    locating: 'Localizando você…',
    youAreHere: 'Você está aqui',
    locationDenied: 'Não temos permissão para ver a sua localização. Pode permiti-la nas definições do navegador.',
    locationError: 'Não foi possível obter a sua localização. Tente de novo.',
    walkFromYou: '≈ {d} · {n} min a pé de onde você está',
    walkFromApartment: '≈ {d} · {n} min a pé do seu apartamento',
    directions: 'Como chegar',
  },
};

export const LANG_LABEL: Record<Language, string> = { es: 'Español', en: 'English', fr: 'Français', de: 'Deutsch', it: 'Italiano', zh: '中文', pl: 'Polski', pt: 'Português' };
export const LANG_SHORT: Record<Language, string> = { es: 'ES', en: 'EN', fr: 'FR', de: 'DE', it: 'IT', zh: '中文', pl: 'PL', pt: 'PT' };

// Idioma inicial del audio: el de la app si existe la versión; si no, el de respaldo (polaco → inglés, portugués → español) y después inglés/español.
export function defaultAudioLang(guide: Guide, appLang: Language): Language {
  for (const l of [appLang, ...(AUDIO_FALLBACK[appLang] ?? ['en', 'es'])] as Language[]) if (guide.audio[l]) return l;
  return AUDIO_LANGS.find((l) => guide.audio[l]) ?? 'es';
}

export function formatTime(seconds: number): string {
  if (!isFinite(seconds) || seconds < 0) seconds = 0;
  const s = Math.floor(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
