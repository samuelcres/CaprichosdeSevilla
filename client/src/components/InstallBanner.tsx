// Aviso discreto para guardar la guía en la pantalla de inicio (desde la 2.ª visita).
import { useEffect, useState } from 'react';
import { Download, X, Share } from 'lucide-react';
import type { Language } from '@/lib/i18n';
import { canPromptInstall, isIOS, isStandalone, onInstallChange, promptInstall } from '@/lib/offline';

const T: Record<Language, { title: string; text: string; ios: string; add: string }> = {
  es: { title: 'Guarda la guía en tu móvil', text: 'Ábrela como una app y consúltala aunque no tengas datos.', ios: 'Pulsa Compartir y luego «Añadir a pantalla de inicio».', add: 'Añadir' },
  en: { title: 'Save the guide on your phone', text: 'Open it like an app and use it even without data.', ios: 'Tap Share, then “Add to Home Screen”.', add: 'Add' },
  fr: { title: 'Gardez le guide sur votre téléphone', text: 'Ouvrez-le comme une app, même sans données.', ios: 'Touchez Partager puis « Sur l’écran d’accueil ».', add: 'Ajouter' },
  de: { title: 'Guide aufs Handy legen', text: 'Wie eine App öffnen, auch ohne mobile Daten.', ios: 'Tippen Sie auf Teilen und dann „Zum Home-Bildschirm“.', add: 'Hinzufügen' },
  it: { title: 'Salva la guida sul telefono', text: 'Aprila come un’app, anche senza dati.', ios: 'Tocca Condividi e poi «Aggiungi alla schermata Home».', add: 'Aggiungi' },
  zh: { title: '把指南保存到手机', text: '像应用一样打开，没有网络也能查看。', ios: '点击“分享”，再选“添加到主屏幕”。', add: '添加' },
  pl: { title: 'Zapisz przewodnik w telefonie', text: 'Otwieraj go jak aplikację i korzystaj nawet bez internetu.', ios: 'Stuknij Udostępnij, a potem „Do ekranu początkowego”.', add: 'Dodaj' },
  pt: { title: 'Guarde o guia no seu telefone', text: 'Abra-o como um app e use-o mesmo sem dados.', ios: 'Toque em Compartilhar e depois em “Adicionar à Tela de Início”.', add: 'Adicionar' },
};
const VISITS = 'cs_visits', DISMISSED = 'cs_install_dismissed';

export default function InstallBanner({ lang }: { lang: Language }) {
  const L = T[lang] || T.en;
  const [, force] = useState(0);
  const [show, setShow] = useState(false);
  useEffect(() => onInstallChange(() => force((n) => n + 1)), []);
  useEffect(() => {
    try {
      if (isStandalone() || localStorage.getItem(DISMISSED) || localStorage.getItem('cs_host_seen_v1') !== '1') return;
      let v = Number(localStorage.getItem(VISITS) || 0);
      if (!sessionStorage.getItem('cs_visit_counted')) { v += 1; localStorage.setItem(VISITS, String(v)); sessionStorage.setItem('cs_visit_counted', '1'); }
      if (v >= 2) setShow(true);
    } catch { /* */ }
  }, []);
  const ios = isIOS();
  if (!show || (!ios && !canPromptInstall())) return null;
  const close = () => { try { localStorage.setItem(DISMISSED, '1'); } catch { /* */ } setShow(false); };
  return (
    <div className="fixed inset-x-2 bottom-20 z-40 mx-auto max-w-md rounded-2xl bg-white dark:bg-card border border-border shadow-xl p-3 flex items-center gap-3" role="dialog" aria-label={L.title} data-testid="install-banner">
      <img src="/icon-512.png" alt="" className="w-11 h-11 rounded-xl shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold leading-tight">{L.title}</p>
        <p className="text-xs text-muted-foreground leading-snug">{ios ? <><Share className="inline w-3.5 h-3.5 -mt-0.5" /> {L.ios}</> : L.text}</p>
      </div>
      {!ios && (
        <button type="button" onClick={() => promptInstall().then(close)} className="shrink-0 inline-flex items-center gap-1 rounded-full bg-primary text-primary-foreground px-3 h-9 text-sm font-semibold">
          <Download className="w-4 h-4" />{L.add}
        </button>
      )}
      <button type="button" onClick={close} className="shrink-0 w-9 h-9 inline-flex items-center justify-center rounded-full text-muted-foreground" aria-label="Cerrar"><X className="w-4 h-4" /></button>
    </div>
  );
}
