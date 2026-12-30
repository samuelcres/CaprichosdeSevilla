import '@fontsource/fraunces/latin-700.css';
import heroPhoto from '@assets/menu/portada-triana.webp';
import type { Chapter } from '@/components/ScrollMenu';
import { VISITOR } from '@/components/VisitorNotice';
import { isGuest } from '@/lib/guestAccess';
import { GUEST_FOOD, GUEST_WALKS, guestAudience } from '@/lib/guests';
import { GUIDE_TITLE } from '@/lib/guideTitle';
import type { Apartment, Language } from '@/lib/i18n';

type Subtitles = Record<string, string> & { welcome: string; wifiIbarra: string };

const TEXT: Record<Language, Subtitles> = {
  es: { welcome: 'Bienvenidos', transport: 'Aeropuerto y rutas con niños', checkin: 'Llegada paso a paso', wifi: 'Clave wifi, cocina y lavadora', wifiIbarra: 'Clave wifi, aire ac. y lavadora', tourism: 'Tapas, café y monumentos', events: 'Eventos durante su estancia', contact: 'Te ayudamos' },
  en: { welcome: 'Welcome', transport: 'Airport and family walks', checkin: 'Arrival step by step', wifi: 'Wi-Fi code, kitchen, washer', wifiIbarra: 'Wi-Fi code, A/C and washer', tourism: 'Tapas, coffee and sights', events: 'Events during your stay', contact: 'We’re here to help' },
  fr: { welcome: 'Bienvenue', transport: 'Aéroport et balades en famille', checkin: 'L’arrivée pas à pas', wifi: 'Code wifi, cuisine, lave-linge', wifiIbarra: 'Code wifi, clim, lave-linge', tourism: 'Tapas, café et monuments', events: 'Événements pendant votre séjour', contact: 'Nous vous aidons' },
  de: { welcome: 'Willkommen', transport: 'Flughafen, Wege mit Kindern', checkin: 'Ankunft Schritt für Schritt', wifi: 'WLAN-Code, Küche, Wäsche', wifiIbarra: 'WLAN-Code, Klima, Wäsche', tourism: 'Tapas, Kaffee und Sehenswertes', events: 'Events während Ihres Aufenthalts', contact: 'Wir helfen Ihnen' },
  it: { welcome: 'Benvenuti', transport: 'Aeroporto e giri con bambini', checkin: 'L’arrivo passo dopo passo', wifi: 'Codice wifi, cucina, lavatrice', wifiIbarra: 'Codice wifi, clima, lavatrice', tourism: 'Tapas, caffè e monumenti', events: 'Eventi durante il tuo soggiorno', contact: 'Siamo qui per aiutarvi' },
  zh: { welcome: '欢迎', transport: '机场交通与亲子步行路线', checkin: '抵达步骤说明', wifi: 'Wi-Fi 密码、厨房和洗衣机', wifiIbarra: 'Wi-Fi 密码、空调和洗衣机', tourism: '小吃、咖啡和景点', events: '入住期间的活动', contact: '我们随时帮助您' },
  pl: { welcome: 'Witamy', transport: 'Lotnisko i trasy z dziećmi', checkin: 'Przyjazd krok po kroku', wifi: 'Hasło Wi-Fi, kuchnia, pralka', wifiIbarra: 'Hasło Wi-Fi, klima, pralka', tourism: 'Tapas, kawa i zabytki', events: 'Wydarzenia podczas pobytu', contact: 'Chętnie pomożemy' },
  pt: { welcome: 'Bem-vindos', transport: 'Aeroporto e rotas com crianças', checkin: 'Chegada passo a passo', wifi: 'Senha wifi, cozinha e lavadora', wifiIbarra: 'Senha wifi, ar e lavadora', tourism: 'Tapas, café e monumentos', events: 'Eventos durante a sua estadia', contact: 'Estamos aqui para ajudar' },
};

// La foto se ve clara y sin velo; solo se oscurece la zona del texto, para que se lea.
const FADE_IN = 'linear-gradient(to bottom, transparent, #000 1.75rem)';
const TEXT_SHADE: React.CSSProperties = {
  background: 'linear-gradient(to right, rgba(8,24,40,0.82), rgba(8,24,40,0.7) 45%, transparent 85%)',
  maskImage: FADE_IN,
  WebkitMaskImage: FADE_IN,
};

/** Título de Transporte en el menú: anuncia también los paseos. */
export const TRANSPORT_TITLE: Record<Language, string> = {
  es: 'Transporte y paseos', en: 'Transport and walks', fr: 'Transport et balades', de: 'Transport und Touren',
  it: 'Trasporti e passeggiate', zh: '交通与漫步', pl: 'Transport i spacery', pt: 'Transporte e passeios',
};

/** Frase de «Eventos y flamenco», la misma en la lista y en el scroll. */
export const eventsPhrase = (lang: Language) => (TEXT[lang] || TEXT.en).events;

interface ListMenuProps {
  options: Chapter[];
  apartment: Apartment;
  apartmentName: string;
  lang: Language;
  onSelect: (id: string) => void;
  /** Tiempo, ubicación y llegada, bajo la foto. */
  shortcuts: React.ReactNode;
  /** Saludo con el nombre y las fechas; sin él, «Bienvenidos». */
  greeting: string | null;
}

/**
 * Portada con lista: foto de Sevilla con el nombre del apartamento y las secciones en filas.
 * En móvil la foto y las filas parten de su altura mínima y crecen hasta llenar la pantalla,
 * para que todo (también el buscador y el cambio de vista) se vea sin desplazarse.
 */
export default function ListMenu({ options, apartment, apartmentName, lang, onSelect, shortcuts, greeting }: ListMenuProps) {
  const T = TEXT[lang] || TEXT.en;
  const audience = guestAudience();
  const guest = isGuest();
  const V = VISITOR[lang] || VISITOR.en;
  const subtitle = (id: string) => (
    !guest && (id === 'wifi' || id === 'checkin') ? V.locked
    : !guest && id === 'events' ? V.events
    : !guest ? T[id]
    :     id === 'wifi' && apartment === 'ibarra' ? T.wifiIbarra
    : id === 'transport' && audience ? GUEST_WALKS[audience][lang].menu
    : id === 'tourism' && audience ? GUEST_FOOD[audience][lang]
    : T[id]
  );

  return (
    <div className="flex-1 flex flex-col gap-2 sm:block sm:space-y-5" data-testid="menu-list">
      <div className="relative -mx-3 -mt-3 sm:mx-0 sm:mt-0 sm:rounded-3xl overflow-hidden grow-[2] basis-[4.25rem] [@media(min-height:621px)_and_(max-height:700px)]:basis-11 [@media(max-height:620px)]:basis-10 min-h-fit max-h-36 sm:max-h-none sm:h-80 flex flex-col justify-end">
        <img src={heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: 'left 25%' }} />
        <div className="relative px-4 py-2.5 max-sm:[@media(max-height:780px)]:py-1 sm:p-6 text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.8)]">
          <div className="absolute inset-x-0 bottom-0 -top-4" style={TEXT_SHADE} />
          {guest && <p className="relative text-xs sm:text-sm font-semibold uppercase tracking-widest max-sm:[@media(max-height:780px)]:leading-tight max-sm:[@media(max-height:700px)]:hidden">{greeting || T.welcome}</p>}
          <h1 className="relative text-[1.6rem] max-sm:[@media(max-height:780px)]:text-[1.35rem] sm:text-5xl font-bold leading-tight" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>
            <span className="block text-[1.05rem] max-sm:[@media(max-height:780px)]:text-[15px] max-sm:[@media(max-height:780px)]:leading-tight sm:text-2xl">{GUIDE_TITLE[lang] || GUIDE_TITLE.en} </span>
            {apartmentName}
          </h1>
        </div>
      </div>

      {shortcuts}

      <ul className="grow-[6] flex flex-col gap-1.5 sm:grid sm:grid-cols-2 sm:gap-4">
        {options.map((o) => (
          <li key={o.id} className="flex-1 basis-11 [@media(min-height:621px)_and_(max-height:700px)]:basis-10 [@media(max-height:620px)]:basis-8 max-h-[4.5rem] sm:max-h-none flex">
            <button
              type="button"
              onClick={() => onSelect(o.id)}
              className="w-full min-h-0 flex items-center gap-3.5 max-[379px]:gap-2.5 overflow-hidden rounded-2xl bg-white dark:bg-card shadow-sm pr-2 sm:pr-3 text-left hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
              data-testid={`card-menu-${o.id}`}
            >
              {/* La foto llega hasta el borde y se adapta a la fila; no debe imponerle su altura. */}
              <span className="relative shrink-0 self-stretch w-[100px] max-[379px]:w-[84px] sm:w-32 sm:h-24">
                <img src={o.photo} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: o.photoPosition }} />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-base max-[379px]:text-[15px] sm:text-xl font-bold text-foreground leading-tight truncate sm:whitespace-normal">{o.title}</span>
                <span className="block text-[13px] max-[379px]:text-xs sm:text-base text-muted-foreground leading-tight truncate sm:whitespace-normal [@media(max-height:620px)]:hidden">{subtitle(o.id)}</span>
              </span>
              <span className="shrink-0 w-9 h-9 [@media(max-height:620px)]:h-7 sm:w-10 sm:h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center [&_svg]:w-5 [&_svg]:h-5" aria-hidden="true">{o.icon}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
