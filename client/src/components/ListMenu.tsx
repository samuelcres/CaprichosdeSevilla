import '@fontsource/fraunces/latin-700.css';
import heroPhoto from '@assets/stock_images/seville_spain_citysc_d2607192.webp';
import type { Chapter } from '@/components/ScrollMenu';
import type { Apartment, Language } from '@/lib/i18n';

type Subtitles = Record<string, string> & { welcome: string; wifiIbarra: string };

const TEXT: Record<Language, Subtitles> = {
  es: { welcome: 'Bienvenidos', transport: 'Aeropuerto, tren y taxi', checkin: 'Llegada paso a paso', wifi: 'Clave, cocina y lavadora', wifiIbarra: 'Clave, aire y lavadora', tourism: 'Tapas, café y monumentos', events: 'Qué hay hoy en Sevilla', contact: 'Te ayudamos' },
  en: { welcome: 'Welcome', transport: 'Airport, train and taxi', checkin: 'Arrival step by step', wifi: 'Password, kitchen and washer', wifiIbarra: 'Password, A/C and washer', tourism: 'Tapas, coffee and sights', events: 'What’s on in Seville today', contact: 'We’re here to help' },
  fr: { welcome: 'Bienvenue', transport: 'Aéroport, train et taxi', checkin: 'L’arrivée pas à pas', wifi: 'Code, cuisine et lave-linge', wifiIbarra: 'Code, clim et lave-linge', tourism: 'Tapas, café et monuments', events: 'Que faire à Séville aujourd’hui', contact: 'Nous vous aidons' },
  de: { welcome: 'Willkommen', transport: 'Flughafen, Bahn und Taxi', checkin: 'Ankunft Schritt für Schritt', wifi: 'Passwort, Küche, Waschmaschine', wifiIbarra: 'Passwort, Klima, Waschmaschine', tourism: 'Tapas, Kaffee und Sehenswertes', events: 'Heute in Sevilla', contact: 'Wir helfen Ihnen' },
  it: { welcome: 'Benvenuti', transport: 'Aeroporto, treno e taxi', checkin: 'L’arrivo passo dopo passo', wifi: 'Password, cucina e lavatrice', wifiIbarra: 'Password, clima e lavatrice', tourism: 'Tapas, caffè e monumenti', events: 'Cosa c’è oggi a Siviglia', contact: 'Siamo qui per aiutarvi' },
  zh: { welcome: '欢迎', transport: '机场、火车和出租车', checkin: '抵达步骤说明', wifi: '密码、厨房和洗衣机', wifiIbarra: '密码、空调和洗衣机', tourism: '小吃、咖啡和景点', events: '塞维利亚今日活动', contact: '我们随时帮助您' },
  pl: { welcome: 'Witamy', transport: 'Lotnisko, pociąg i taksówka', checkin: 'Przyjazd krok po kroku', wifi: 'Hasło, kuchnia i pralka', wifiIbarra: 'Hasło, klimatyzacja i pralka', tourism: 'Tapas, kawa i zabytki', events: 'Co dziś w Sewilli', contact: 'Chętnie pomożemy' },
  pt: { welcome: 'Bem-vindos', transport: 'Aeroporto, trem e táxi', checkin: 'Chegada passo a passo', wifi: 'Senha, cozinha e lavadora', wifiIbarra: 'Senha, ar e lavadora', tourism: 'Tapas, café e monumentos', events: 'O que há hoje em Sevilha', contact: 'Estamos aqui para ajudar' },
};

interface ListMenuProps {
  options: Chapter[];
  apartment: Apartment;
  apartmentName: string;
  lang: Language;
  onSelect: (id: string) => void;
  /** Tiempo, mapa y llegada, sobre la foto. */
  chips: React.ReactNode;
  /** Aviso del día de la estancia, entre la foto y la lista. */
  today: React.ReactNode;
}

/** Portada con lista: foto de Sevilla con el nombre del apartamento y las secciones en filas. */
export default function ListMenu({ options, apartment, apartmentName, lang, onSelect, chips, today }: ListMenuProps) {
  const T = TEXT[lang] || TEXT.en;
  const subtitle = (id: string) => (id === 'wifi' && apartment === 'ibarra' ? T.wifiIbarra : T[id]);

  return (
    <div className="space-y-3 sm:space-y-5" data-testid="menu-list">
      <div className="relative -mx-3 -mt-3 sm:mx-0 sm:mt-0 sm:rounded-3xl overflow-hidden h-52 sm:h-80 flex flex-col justify-end">
        <img src={heroPhoto} alt="" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: 'center 40%' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 via-55% to-transparent" />
        <div className="relative p-4 sm:p-6 text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-widest">{T.welcome}</p>
          <h1 className="text-[1.75rem] sm:text-5xl font-bold leading-tight" style={{ fontFamily: "'Fraunces', Georgia, serif" }}>{apartmentName}</h1>
          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 [text-shadow:none]">{chips}</div>
        </div>
      </div>

      {today}

      <ul className="space-y-2 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4">
        {options.map((o) => (
          <li key={o.id}>
            <button
              type="button"
              onClick={() => onSelect(o.id)}
              className="w-full flex items-center gap-3 rounded-2xl bg-white dark:bg-card shadow-sm p-2 pr-3 text-left hover:shadow-md transition-shadow focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
              data-testid={`card-menu-${o.id}`}
            >
              <img src={o.photo} alt="" className="shrink-0 w-14 h-14 sm:w-20 sm:h-20 rounded-xl object-cover" style={{ objectPosition: o.photoPosition }} />
              <span className="flex-1 min-w-0">
                <span className="block text-[17px] sm:text-xl font-bold text-foreground leading-tight">{o.title}</span>
                <span className="block text-sm sm:text-base text-muted-foreground leading-snug">{subtitle(o.id)}</span>
              </span>
              <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center [&_svg]:w-5 [&_svg]:h-5" aria-hidden="true">{o.icon}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
