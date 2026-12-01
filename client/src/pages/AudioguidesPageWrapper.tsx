import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useApp } from '@/context/AppContext';
import { useTranslation } from '@/lib/i18n';
import PageHeader from '@/components/PageHeader';
import Audioguides from '@/components/Audioguides';
import { AUDIO_UI } from '@/lib/audioguiasContent';
import ibarraImageUrl from '@assets/FotoIbarra_1759702831594.webp';
import quevedoImageUrl from '@assets/FotoQuevedo_1759702831586.webp';

export default function AudioguidesPageWrapper() {
  const { language, apartment, setLanguage } = useApp();
  const [, setLocation] = useLocation();
  const t = useTranslation(language);

  useEffect(() => {
    if (!apartment) setLocation('/');
  }, [apartment, setLocation]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!apartment) return null;

  const ui = AUDIO_UI[language] ?? AUDIO_UI.en;
  const apartmentBgUrl = apartment === 'ibarra' ? ibarraImageUrl : quevedoImageUrl;

  return (
    <div className="min-h-screen bg-background relative">
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat opacity-[0.12] pointer-events-none"
        style={{ backgroundImage: `url(${apartmentBgUrl})` }}
      />
      <PageHeader
        onBack={() => setLocation('/menu')}
        onHome={() => setLocation('/menu')}
        title={ui.sectionTitle}
        currentLanguage={language}
        onLanguageChange={setLanguage}
        changeLanguageLabel={t.common.changeLanguage}
        apartment={apartment}
        apartmentLabel={apartment === 'ibarra' ? t.apartment.ibarra : t.apartment.quevedo}
      />
      <main className="relative z-10 max-w-4xl mx-auto p-4 md:p-6">
        <Audioguides apartment={apartment} lang={language} />
      </main>
    </div>
  );
}
