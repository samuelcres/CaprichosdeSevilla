import PageHeader from './PageHeader';
import { HealthSection, ReviewCard } from './Extras';
import { IssuesCard, consumeScrollTarget } from './StayHelp';
import FeedbackCard from './FeedbackCard';
import { AUDIO_UI } from '@/lib/audioguiasContent';
import InvoiceCard from './InvoiceCard';
import { useEffect } from 'react';
import { isGuest } from '@/lib/guestAccess';
import { hostWhatsAppLink } from '@/lib/whatsapp';
import { HOST_EMAIL } from '@/lib/feedbackContent';
import { Mail, Phone } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { Apartment, Language } from '@/lib/i18n';
import ibarraImageUrl from '@assets/FotoIbarra_1759702831594.webp';
import quevedoImageUrl from '@assets/FotoQuevedo_1759702831586.webp';

const card = 'rounded-2xl bg-white dark:bg-card border border-border shadow-sm p-3 space-y-2';
const contactBtn = 'flex items-center gap-2.5 rounded-xl px-3 py-2.5';
const POLICE = ['nationalPolice', 'localPolice', 'civilGuard'] as const;

interface ContactPageProps {
  apartment: Apartment;
  onBack: () => void;
  onHome: () => void;
  t: any;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function ContactPage({ apartment, onBack, onHome, t, currentLanguage, onLanguageChange }: ContactPageProps) {
  // «Hoy» en la portada lleva aquí a la reseña.
  useEffect(() => { consumeScrollTarget(); }, []);

  const AU = AUDIO_UI[currentLanguage] || AUDIO_UI.en;
  const apartmentBgUrl = apartment === 'ibarra' ? ibarraImageUrl : quevedoImageUrl;
  const apartmentName = apartment === 'ibarra' ? 'Capricho de Ibarra' : 'Capricho de Quevedo';

  return (
    <div className="min-h-screen bg-background relative">
      <div 
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-[0.12] pointer-events-none"
        style={{ backgroundImage: `url(${apartmentBgUrl})` }}
      />
      <div className="hidden sm:flex fixed inset-0 items-center justify-center pointer-events-none opacity-5">
        <p className="text-9xl font-bold text-foreground transform -rotate-45">
          {apartmentName}
        </p>
      </div>
      <PageHeader 
        onBack={onBack} 
        onHome={onHome} 
        title={t.contact.title}
        currentLanguage={currentLanguage}
        onLanguageChange={onLanguageChange}
        changeLanguageLabel={t.common.changeLanguage}
        apartment={apartment}
        apartmentLabel={apartment === 'ibarra' ? t.apartment.ibarra : t.apartment.quevedo}
      />

      <div className="relative z-10 max-w-2xl mx-auto p-3 md:p-6 space-y-3">
        <section className={card} data-testid="card-contact">
          <div className="grid grid-cols-2 gap-2">
            <a href={hostWhatsAppLink(apartment, currentLanguage)} target="_blank" rel="noopener noreferrer" className={`${contactBtn} bg-green-600 text-white`} data-testid="button-whatsapp">
              <SiWhatsapp className="w-6 h-6 shrink-0" />
              <span className="min-w-0">
                <span className="block font-bold leading-tight">{t.contact.whatsapp}</span>
                <span className="block text-xs whitespace-nowrap">664 602 010</span>
              </span>
            </a>
            <a href={`mailto:${HOST_EMAIL}`} className={`${contactBtn} bg-primary/10 text-foreground`} data-testid="button-email">
              <Mail className="w-6 h-6 shrink-0 text-primary" />
              <span className="min-w-0">
                <span className="block font-bold leading-tight">{t.contact.email}</span>
                <span className="block text-xs leading-tight">{t.contact.emailText}</span>
              </span>
            </a>
          </div>
          <p className="text-xs text-center text-muted-foreground leading-snug">{HOST_EMAIL}<br />{t.common.contactHours}</p>
        </section>

        <IssuesCard apartment={apartment} lang={currentLanguage} />

        <section className={card} data-testid="card-emergencies">
          <a href="tel:112" className="flex items-center gap-3 rounded-xl bg-red-600 text-white px-3 py-2.5" data-testid="link-call-emergencyNumber">
            <Phone className="w-5 h-5 shrink-0" />
            <span className="flex-1 min-w-0">
              <span className="block font-bold leading-tight">{t.contact.emergency}</span>
              <span className="block text-xs leading-tight">{t.contact.emergencyDesc}</span>
            </span>
            <span className="text-2xl font-bold">{t.contact.emergencyNumber}</span>
          </a>
          <div className="grid grid-cols-3 gap-2">
            {POLICE.map((k) => (
              <a key={k} href={`tel:${t.contact[`${k}Number`]}`} className="flex flex-col items-center justify-start rounded-xl bg-muted px-1 py-2 text-center" title={t.contact[`${k}Desc`]} data-testid={`link-call-${k}Number`}>
                <span className="text-lg font-bold leading-tight">{t.contact[`${k}Number`]}</span>
                <span className="text-xs font-medium leading-tight">{t.contact[k]}</span>
              </a>
            ))}
          </div>
          <a href={`tel:${t.contact.touristPoliceNumber.replace(/\s/g, '')}`} className="flex items-center justify-between gap-3 rounded-xl bg-muted px-3 py-2.5 text-xs" data-testid="link-call-touristPoliceNumber">
            <span className="font-medium leading-tight">{t.contact.touristPolice}</span>
            <span className="text-sm font-bold whitespace-nowrap">{t.contact.touristPoliceNumber}</span>
          </a>
        </section>

        <HealthSection apartment={apartment} lang={currentLanguage} />

        {/* La factura, solo con el enlace personal de una reserva. */}
        {isGuest() && <InvoiceCard apartment={apartment} lang={currentLanguage} />}

        <FeedbackCard apartment={apartment} lang={currentLanguage} />

        <div id="review" className="scroll-mt-24"><ReviewCard lang={currentLanguage} apartment={apartment} /></div>

        {/* Autor de la foto de portada (ListMenu): lo exige su licencia. */}
        <p className="text-[10px] leading-snug text-muted-foreground text-center" data-testid="cover-credit">
          {AU.photo} (Puente de Triana):{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Puente_de_triana_2010.jpg" target="_blank" rel="noopener noreferrer" className="underline">Anual</a>,{' '}
          <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer license" className="underline">CC BY 3.0</a>
          {' · Wikimedia Commons ('}{AU.photoChanges})
        </p>
      </div>
    </div>
  );
}
