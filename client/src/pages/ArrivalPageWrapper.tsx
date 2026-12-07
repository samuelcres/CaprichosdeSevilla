import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { useApp } from '@/context/AppContext';
import { useTranslation } from '@/lib/i18n';
import ArrivalPrep from '@/components/ArrivalPrep';

export default function ArrivalPageWrapper() {
  const { language, apartment, setLanguage } = useApp();
  const [, setLocation] = useLocation();
  const t = useTranslation(language);

  useEffect(() => {
    if (!apartment) setLocation('/');
  }, [apartment, setLocation]);

  if (!apartment) return null;

  return (
    <ArrivalPrep
      apartment={apartment}
      lang={language}
      t={t}
      onBack={() => setLocation('/menu')}
      onLanguageChange={setLanguage}
    />
  );
}
