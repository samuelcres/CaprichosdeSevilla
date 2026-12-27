import { useEffect, useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bus, Key, Wifi, MapPin, Phone, ArrowLeft, PartyPopper, BookOpen, UtensilsCrossed, Moon, Sun, GalleryVertical, List } from 'lucide-react';
import { useNightMode, NIGHT_LABEL } from '@/lib/theme';
import { SiWhatsapp } from 'react-icons/si';
import GuideDialog from '@/components/GuideDialog';
import HostTour, { hostTourSeen } from '@/components/HostTour';
import InstallBanner from '@/components/InstallBanner';
import { WeatherStrip } from '@/components/Extras';
import { TodayCard, hasTodayCard, requestScrollTo, stayGreeting } from '@/components/StayHelp';
import { hostWhatsAppLink } from '@/lib/whatsapp';
import SearchBox from '@/components/SearchBox';
import ScrollMenu, { ViewSwitch } from '@/components/ScrollMenu';
import ListMenu from '@/components/ListMenu';
import { getMenuView, saveMenuView, VIEW_LABEL, type MenuView } from '@/lib/menuView';
import HostCharacter from '@/components/HostCharacter';
import { AUDIO_UI } from '@/lib/audioguiasContent';
import { Headphones, ClipboardCheck } from 'lucide-react';
import { ARRIVAL, arrivalPrepComplete } from '@/lib/arrivalContent';
import { stayPhase } from '@/components/Extras';

const APARTMENT_ADDRESS: Record<Apartment, string> = {
  ibarra: 'Calle Conde de Ibarra, 11-13, 41004 Sevilla',
  quevedo: 'Calle Quevedo, 11, 41003 Sevilla',
};
const LOCATION_LABEL: Record<Language, string> = { es: 'Ubicación del apartamento', en: 'Apartment location', fr: 'Où est l’appartement', de: 'Lage der Wohnung', it: 'Posizione dell’alloggio', zh: '公寓位置', pl: 'Lokalizacja apartamentu', pt: 'Localização do apartamento' };
import BrandLogo from '@/components/BrandLogo';
import { transportPhoto } from '@/components/TransportPhotos';
import checkinIbarraPhoto from '@assets/menu/checkin-ibarra.webp';
import checkinQuevedoPhoto from '@assets/menu/checkin-quevedo.webp';
import wifiIbarraPhoto from '@assets/menu/wifi-ibarra.webp';
import wifiQuevedoPhoto from '@assets/menu/wifi-quevedo.webp';
import foodPhoto from '@assets/menu/comer.webp';
import eventsPhoto from '@assets/menu/eventos.webp';
import contactPhoto from '@assets/menu/contacto.webp';
import { languages, Language, Apartment } from '@/lib/i18n';
import ibarraImageUrl from '@assets/FotoIbarra_1759702831594.webp';
import quevedoImageUrl from '@assets/FotoQuevedo_1759702831586.webp';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Globe } from 'lucide-react';

// Fotos del menú (estilo «Editorial»): a sangre, con el título encima.
function getMenuPhoto(id: string, apartment: Apartment): string | undefined {
  const photos: Record<string, string> = {
    transport: transportPhoto,
    checkin: apartment === 'ibarra' ? checkinIbarraPhoto : checkinQuevedoPhoto,
    wifi: apartment === 'ibarra' ? wifiIbarraPhoto : wifiQuevedoPhoto,
    tourism: foodPhoto,
    events: eventsPhoto,
    contact: contactPhoto,
  };
  return photos[id];
}
const MENU_PHOTO_POSITION: Record<string, string> = { transport: 'left bottom', checkin: 'center 35%', events: 'center 30%' };
const getMenuPhotoPosition = (id: string, apartment: Apartment) =>
  (id === 'checkin' && apartment === 'quevedo') ? '30% center' : (MENU_PHOTO_POSITION[id] || 'center');

interface MenuOption {
  id: string;
  icon: React.ReactNode;
  title: string;
}

interface MainMenuProps {
  options: MenuOption[];
  onSelect: (id: string) => void;
  onBack: () => void;
  apartment: Apartment;
  apartmentName: string;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  t: any;
  showBackButton?: boolean;
}

export default function MainMenu({ options, onSelect, onBack, apartment, apartmentName, currentLanguage, onLanguageChange, t, showBackButton = true }: MainMenuProps) {
  const whatsappLink = hostWhatsAppLink(apartment, currentLanguage);
  const [guideOpen, setGuideOpen] = useState(false);
  const [view, setView] = useState<MenuView>(getMenuView);
  const scrollView = view === 'scroll';
  const V = VIEW_LABEL[currentLanguage] || VIEW_LABEL.en;
  const changeView = (next: MenuView) => { saveMenuView(next); setView(next); window.scrollTo(0, 0); };
  const [hostOpen, setHostOpen] = useState(false);

  // La primera vez que se abre la web, Rocío presenta la app.
  useEffect(() => {
    if (hostTourSeen()) return;
    const id = window.setTimeout(() => setHostOpen(true), 700);
    return () => window.clearTimeout(id);
  }, []);

  const currentLang = languages.find(l => l.code === currentLanguage);
  const apartmentBgUrl = apartment === 'ibarra' ? ibarraImageUrl : quevedoImageUrl;
  const chapters = options.map((o) => ({
    ...o,
    photo: getMenuPhoto(o.id, apartment) || apartmentBgUrl,
    photoPosition: getMenuPhotoPosition(o.id, apartment),
  }));
  const goToday = (target: TodayTarget) => {
    if (target === 'checkout') { requestScrollTo('checkout'); onSelect('checkin'); }
    else if (target === 'review') { requestScrollTo('review'); onSelect('contact'); }
    else onSelect(target);
  };


  return (
    <div className={`min-h-[100dvh] flex flex-col relative ${scrollView ? 'bg-background' : 'bg-[#F6EFE8] dark:bg-background'}`}>
      {/* La lista va sobre fondo liso; el scroll conserva la foto del apartamento. */}
      {scrollView && (
        <>
          <div 
            className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-30 pointer-events-none"
            style={{ backgroundImage: `url(${apartmentBgUrl})` }}
          />
          <div className="fixed inset-0 flex items-center justify-center pointer-events-none opacity-5">
            <p className="text-9xl font-bold text-foreground transform -rotate-45">
              {apartmentName}
            </p>
          </div>
        </>
      )}

      <header className="sticky top-0 z-40 shrink-0 px-1.5 py-2 sm:p-4 border-b border-border flex items-center justify-between gap-1 sm:gap-2 bg-white dark:bg-card">
        {showBackButton ? (
          <Button
            variant="ghost"
            size="icon"
            onClick={onBack}
            data-testid="button-back"
            aria-label={t.common.back}
            title={t.common.back}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        ) : (
          <div className="w-10" />
        )}
        
        <BrandLogo variant="horizontal" className="h-12 sm:h-16 md:h-24 lg:h-28 w-auto min-w-0 shrink object-contain" />
        
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <Button
            variant="outline"
            size="default"
            className="gap-2 px-2 sm:px-4 h-11 min-w-11"
            onClick={() => setGuideOpen(true)}
            data-testid="button-guide"
            aria-label={t.common.guide}
            title={t.common.guide}
          >
            <BookOpen className="h-5 w-5" />
            <span className="hidden sm:inline">{t.common.guide}</span>
          </Button>

          <NightToggle lang={currentLanguage} />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="outline" 
                size="default"
                className="gap-1 sm:gap-2 px-2 sm:px-4 h-11"
                data-testid="button-language-selector"
                aria-label={t.common.changeLanguage}
                title={t.common.changeLanguage}
              >
                <span className="text-xl">{currentLang?.flag}</span>
                <span className="sm:hidden text-xs font-semibold uppercase">{currentLang?.code}</span>
                <span className="hidden sm:inline">{currentLang?.name}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => onLanguageChange(lang.code)}
                  className="cursor-pointer"
                  data-testid={`menuitem-language-${lang.code}`}
                >
                  <span className="mr-2">{lang.flag}</span>
                  <span>{lang.name}</span>
                  {lang.code === currentLanguage && <span className="ml-2">✓</span>}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="icon"
            className="h-11 w-11"
            asChild
          >
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label={t.common.contactWhatsApp}
              title={t.common.contactWhatsApp}
              data-testid="button-whatsapp"
            >
              <SiWhatsapp className="w-5 h-5 text-green-600" />
            </a>
          </Button>
        </div>
      </header>

      <div className={`relative z-10 flex-1 min-h-0 flex flex-col p-3 sm:p-4 md:p-6 ${scrollView ? '' : 'pb-2'}`}>
        <div className="max-w-4xl w-full mx-auto flex-1 min-h-0 flex flex-col gap-2 sm:block sm:space-y-6">
          {scrollView ? (
            <>
              <HomeTop
                apartment={apartment}
                apartmentName={apartmentName}
                lang={currentLanguage}
                onAudioguides={() => onSelect('audioguias')}
                onToday={goToday}
              />
              <ViewSwitch icon={<List className="w-4 h-4" />} label={V.toList} onClick={() => changeView('list')} testId="button-view-list" />
              <ScrollMenu chapters={chapters} apartment={apartment} lang={currentLanguage} onSelect={onSelect} onShowList={() => changeView('list')} />
            </>
          ) : (
            <>
              <ListMenu
                options={chapters}
                apartment={apartment}
                apartmentName={apartmentName}
                lang={currentLanguage}
                onSelect={onSelect}
                shortcuts={<HomeShortcuts apartment={apartment} lang={currentLanguage} onArrival={() => goToday('llegada')} />}
                greeting={stayGreeting(currentLanguage)}
                today={hasTodayCard() ? <TodayCard lang={currentLanguage} onGo={goToday} /> : null}
              />
              <div data-tour="tools">
                <SearchRow apartment={apartment} lang={currentLanguage} onAudioguides={() => onSelect('audioguias')} />
              </div>
              <ViewSwitch icon={<GalleryVertical className="w-4 h-4" />} label={V.toScroll} onClick={() => changeView('scroll')} testId="button-view-scroll" />
            </>
          )}
        </div>
      </div>

      <GuideDialog
        open={guideOpen}
        onOpenChange={setGuideOpen}
        t={t}
        currentLanguage={currentLanguage}
        apartment={apartment}
        onNavigate={(id) => onSelect(id)}
        onReplayHost={() => { setGuideOpen(false); window.setTimeout(() => setHostOpen(true), 250); }}
      />

      <InstallBanner lang={currentLanguage} />

      <HostTour open={hostOpen} onClose={() => setHostOpen(false)} apartment={apartment} lang={currentLanguage} />
    </div>
  );
}

export function getMenuIcons() {
  return {
    transport: <Bus className="w-12 h-12" />,
    checkin: <Key className="w-12 h-12" />,
    wifi: <Wifi className="w-12 h-12" />,
    tourism: <UtensilsCrossed className="w-12 h-12" />,
    events: <PartyPopper className="w-12 h-12" />,
    contact: <Phone className="w-12 h-12" />,
  };
}


function NightToggle({ lang }: { lang: string }) {
  const { night, toggle } = useNightMode();
  const L = NIGHT_LABEL[lang] || NIGHT_LABEL.en;
  const label = night ? L.day : L.night;
  return (
    <Button
      variant="outline"
      size="icon"
      className="h-11 w-11 shrink-0"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={night}
      data-testid="button-night-mode"
    >
      {night ? <Sun className="h-[18px] w-[18px] text-amber-400" /> : <Moon className="h-[18px] w-[18px]" />}
    </Button>
  );
}


/* ───────── Portada: nombre, tiempo y mapa; buscador a la izquierda y Rocío (audioguías) a la derecha ───────── */

const SHORTCUT = 'flex-1 min-w-0 min-h-12 [@media(min-height:621px)_and_(max-height:700px)]:min-h-10 [@media(max-height:620px)]:min-h-9 flex items-center gap-2 rounded-2xl shadow-sm px-2.5 py-1 text-left text-sm [@media(max-height:620px)]:text-[13px] sm:text-base font-bold leading-tight [@media(max-height:620px)]:leading-none focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50 [&_svg]:shrink-0';

/** Accesos de la portada: el tiempo día a día y, debajo, la ubicación y la llegada (hasta el día en que llegan). */
function HomeShortcuts({ apartment, lang, onArrival }: { apartment: Apartment; lang: Language; onArrival: () => void }) {
  const phase = stayPhase();
  const showArrival = phase === 'before' || ((phase === 'unknown' || phase === 'arrival') && !arrivalPrepComplete());
  return (
    <div className="space-y-1.5 sm:space-y-3 w-full max-w-2xl sm:max-w-none mx-auto" data-testid="home-shortcuts">
      <WeatherStrip apartment={apartment} lang={lang} />
      <div className="flex gap-1.5 sm:gap-4">
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(APARTMENT_ADDRESS[apartment])}`}
          target="_blank"
          rel="noopener noreferrer"
          className={`${SHORTCUT} bg-white dark:bg-card text-foreground`}
          data-testid="button-apartment-map"
        >
          <MapPin className="w-6 h-6 text-primary" />
          {LOCATION_LABEL[lang] || LOCATION_LABEL.en}
        </a>
        {showArrival && (
          <button type="button" onClick={onArrival} className={`${SHORTCUT} bg-primary text-primary-foreground`} data-testid="button-arrival-prep">
            <ClipboardCheck className="w-6 h-6" />
            {(ARRIVAL[lang] || ARRIVAL.en).title}
          </button>
        )}
      </div>
    </div>
  );
}

type TodayTarget = 'llegada' | 'checkin' | 'tourism' | 'checkout' | 'review';

function HomeTop({ apartment, apartmentName, lang, onAudioguides, onToday }: {
  apartment: Apartment; apartmentName: string; lang: Language; onAudioguides: () => void;
  onToday: (target: TodayTarget) => void;
}) {
  const greeting = stayGreeting(lang);
  return (
    <div className="menu-top shrink-0 space-y-2" data-tour="tools">
      <div className="text-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground leading-tight">{apartmentName}</h1>
        {greeting && <p className="text-sm text-muted-foreground">{greeting}</p>}
      </div>
      <HomeShortcuts apartment={apartment} lang={lang} onArrival={() => onToday('llegada')} />
      <TodayCard lang={lang} onGo={onToday} />
      <SearchRow apartment={apartment} lang={lang} onAudioguides={onAudioguides} />
    </div>
  );
}

// Fila compacta: buscador + tarjeta pequeña de Rocío
function SearchRow({ apartment, lang, onAudioguides }: { apartment: Apartment; lang: Language; onAudioguides: () => void }) {
  const AU = AUDIO_UI[lang] || AUDIO_UI.en;
  const shortLabel: Record<Language, string> = { es: 'Audioguías', en: 'Audio guides', fr: 'Audioguides', de: 'Audioguides', it: 'Audioguide', zh: '语音导览', pl: 'Audioprzewodniki', pt: 'Audioguias' };

  return (
    <div className="flex items-center gap-2 max-w-2xl mx-auto w-full">
      <div className="flex-1 min-w-0 [&>button]:max-w-none"><SearchBox apartment={apartment} lang={lang} /></div>
      <button
        type="button"
        onClick={onAudioguides}
        className="shrink-0 flex items-center gap-1.5 rounded-full bg-white/95 dark:bg-card border border-primary/40 shadow-sm pl-1 pr-3 py-0.5 hover:border-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/50"
        aria-label={AU.menuTitle}
        title={AU.menuTitle}
        data-testid="card-menu-audioguias"
      >
        <HostCharacter className="w-8 h-9" />
        <span className="text-xs font-bold text-primary leading-tight text-left">
          <Headphones className="inline w-3.5 h-3.5 -mt-0.5 mr-0.5" aria-hidden="true" />{shortLabel[lang]}
        </span>
      </button>
    </div>
  );
}
