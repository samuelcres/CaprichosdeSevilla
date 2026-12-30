import { Router as RouterIcon } from 'lucide-react';
import { SiWhatsapp } from 'react-icons/si';
import { IssuesCard, RouterPanel, ROUTER_TAB_KEY, waMessage } from './StayHelp';
import { STAY_HELP } from '@/lib/stayHelpContent';
import { useEffect, useMemo, useState } from 'react';
import qrcode from 'qrcode-generator';
import GuestOnly from './GuestOnly';
import { isGuest } from '@/lib/guestAccess';
import { loadWifi, type Wifi as WifiData } from '@/lib/wifiAccess';
import PageHeader from './PageHeader';
import { Copy, Check, Wifi, AirVent, WashingMachine, QrCode, CookingPot, Tv } from 'lucide-react';
import { AC, WASHER, UI, APARTMENT_APPLIANCES } from '@/lib/applianceGuides';
import { KITCHEN, TV } from '@/lib/kitchenTvGuides';
import { QV_WASHER, QV_KITCHEN, QV_TV, QV_CONTROLS } from '@/lib/quevedoGuides';
import { AcPanel, WasherPanel, KitchenPanel, QuevedoKitchenPanel, QvWasherControls, TvPanel, qvWasherPhoto, qvWasherPanelPhoto, qvTvPhoto } from './ApplianceGuides';
import { Apartment, Language } from '@/lib/i18n';
import { useToast } from '@/hooks/use-toast';
import ibarraImageUrl from '@assets/FotoIbarra_1759702831594.webp';
import quevedoImageUrl from '@assets/FotoQuevedo_1759702831586.webp';

const WIFI_FAIL: Record<Language, { text: string; retry: string; msg: string }> = {
  es: { text: 'No hemos podido cargar la clave. Comprueba que tienes datos móviles.', retry: 'Reintentar', msg: 'No puedo ver la clave del wifi en la guía. ¿Me la podéis enviar?' },
  en: { text: 'We couldn’t load the password. Check that you have mobile data.', retry: 'Try again', msg: 'I can’t see the Wi-Fi password in the guide. Could you send it to me?' },
  fr: { text: 'Impossible de charger le code. Vérifiez vos données mobiles.', retry: 'Réessayer', msg: 'Je ne vois pas le code wifi dans le guide. Pouvez-vous me l’envoyer ?' },
  de: { text: 'Das Passwort konnte nicht geladen werden. Prüfen Sie Ihre mobilen Daten.', retry: 'Erneut versuchen', msg: 'Ich sehe das WLAN-Passwort im Guide nicht. Können Sie es mir schicken?' },
  it: { text: 'Non siamo riusciti a caricare la password. Controlla i dati mobili.', retry: 'Riprova', msg: 'Non vedo la password del wifi nella guida. Potete inviarmela?' },
  zh: { text: '无法加载密码。请检查手机网络。', retry: '重试', msg: '我在指南中看不到 Wi-Fi 密码，可以发给我吗？' },
  pl: { text: 'Nie udało się wczytać hasła. Sprawdź dane komórkowe.', retry: 'Spróbuj ponownie', msg: 'Nie widzę hasła Wi-Fi w przewodniku. Czy możecie mi je przesłać?' },
  pt: { text: 'Não conseguimos carregar a senha. Verifique os dados móveis.', retry: 'Tentar novamente', msg: 'Não vejo a senha do wifi no guia. Podem enviá-la?' },
};

interface WifiPageProps {
  onBack: () => void;
  onHome: () => void;
  apartment: Apartment;
  t: any;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function WifiPage({ onBack, onHome, apartment, t, currentLanguage, onLanguageChange }: WifiPageProps) {
  const [copied, setCopied] = useState<'ssid' | 'password' | null>(null);
  const [showQr, setShowQr] = useState(false);
  const [tab, setTab] = useState<'wifi' | 'ac' | 'washer' | 'kitchen' | 'tv' | 'router'>(() => {
    try { const t = sessionStorage.getItem(ROUTER_TAB_KEY); sessionStorage.removeItem(ROUTER_TAB_KEY); return t === 'router' ? 'router' : 'wifi'; } catch { return 'wifi'; }
  });
  const { toast } = useToast();
  const U = UI[currentLanguage] || UI.en;
  const has = APARTMENT_APPLIANCES[apartment];
  const isQv = apartment === 'quevedo';
  const washerG = isQv ? (QV_WASHER[currentLanguage] || QV_WASHER.en) : (WASHER[currentLanguage] || WASHER.en);
  const kitchenTab = isQv ? (QV_KITCHEN[currentLanguage] || QV_KITCHEN.en).tab : (KITCHEN[currentLanguage] || KITCHEN.en).tab;
  const tvG = isQv ? (QV_TV[currentLanguage] || QV_TV.en) : (TV[currentLanguage] || TV.en);
  const tabs = [
    { id: 'wifi' as const, label: U.wifiTab, icon: Wifi },
    ...(has.ac ? [{ id: 'ac' as const, label: (AC[currentLanguage] || AC.en).tab, icon: AirVent }] : []),
    ...(has.washer ? [{ id: 'washer' as const, label: washerG.tab, icon: WashingMachine }] : []),
    ...(has.kitchen ? [{ id: 'kitchen' as const, label: kitchenTab, icon: CookingPot }] : []),
    ...(has.tv ? [{ id: 'tv' as const, label: tvG.tab, icon: Tv }] : []),
    { id: 'router' as const, label: (STAY_HELP[currentLanguage] || STAY_HELP.en).routerTab, icon: RouterIcon },
  ];

  // undefined: cargando · null: no se ha podido leer
  const guest = isGuest();
  const [wifiData, setWifiData] = useState<WifiData | null | undefined>(undefined);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!guest) return;
    let alive = true;
    setWifiData(undefined);
    loadWifi(apartment).then((w) => { if (alive) setWifiData(w); });
    return () => { alive = false; };
  }, [apartment, guest, attempt]);
  const F = WIFI_FAIL[currentLanguage] || WIFI_FAIL.en;
  const qrCode = useMemo(() => {
    if (!wifiData) return '';
    const esc = (s: string) => s.replace(/([\\;,:"])/g, '\\$1');
    const qr = qrcode(0, 'M');
    qr.addData(`WIFI:T:WPA;S:${esc(wifiData.ssid)};P:${esc(wifiData.password)};;`);
    qr.make();
    return qr.createDataURL(6, 12);
  }, [wifiData]);

  const copyValue = async (value: string, key: 'ssid' | 'password') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      toast({ description: t.wifi.copied, duration: 2000 });
      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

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
        title={t.wifi.title}
        currentLanguage={currentLanguage}
        onLanguageChange={onLanguageChange}
        changeLanguageLabel={t.common.changeLanguage}
        apartment={apartment}
        apartmentLabel={apartment === 'ibarra' ? t.apartment.ibarra : t.apartment.quevedo}
      />

      <div className="relative z-10 max-w-2xl mx-auto p-4 md:p-6 space-y-4">
        {/* Etiquetas largas (Waschmaschine, Klimaanlage): con 6 pestañas, dos filas; con 5, ancho según el texto */}
        {tabs.length > 1 && (
          <div className={`${tabs.length > 5 ? 'grid grid-cols-[repeat(3,auto)] sm:grid-cols-6 gap-1.5' : 'flex gap-1 min-[360px]:gap-1.5'} p-1.5 bg-white/90 border border-border shadow-sm rounded-xl`} data-testid="apartment-tabs">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex flex-1 basis-auto flex-col items-center justify-center gap-1 rounded-lg py-2 px-0.5 min-[360px]:px-1 text-xs leading-tight text-center min-h-14 transition-colors ${
                  tab === id ? 'bg-primary text-primary-foreground shadow-sm font-semibold' : 'text-foreground hover:bg-muted'
                }`}
                data-testid={`tab-${id}`}
              >
                <Icon className="w-5 h-5" />
                {id === 'wifi' ? <span className="whitespace-nowrap">{label}</span> : label}
              </button>
            ))}
          </div>
        )}

        {tab === 'wifi' && !guest && <GuestOnly what="wifi" apartment={apartment} lang={currentLanguage} />}
        {tab === 'wifi' && guest && !wifiData && (
          <section className="rounded-2xl bg-white border border-border shadow-sm p-4 min-h-32 flex flex-col items-center justify-center gap-3 text-center" aria-live="polite" data-testid="panel-wifi-status">
            {wifiData === undefined
              ? <span className="w-8 h-8 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
              : (
                <>
                  <p className="text-sm text-foreground">{F.text}</p>
                  <button type="button" onClick={() => setAttempt((n) => n + 1)} className="min-h-11 rounded-xl bg-primary/10 text-primary font-semibold text-sm px-5" data-testid="button-wifi-retry">{F.retry}</button>
                  <a href={waMessage(apartment, currentLanguage, F.msg)} target="_blank" rel="noopener noreferrer" className="min-h-11 inline-flex items-center gap-2 rounded-xl bg-green-600 text-white font-semibold text-sm px-5"><SiWhatsapp className="w-4 h-4" />WhatsApp</a>
                </>
              )}
          </section>
        )}
        {tab === 'wifi' && wifiData && (
          <section className="rounded-2xl bg-white border border-border shadow-sm p-4 space-y-3" data-testid="panel-wifi">
            {[
              { label: t.wifi.network, value: wifiData.ssid, key: 'ssid' as const },
              { label: t.wifi.password, value: wifiData.password, key: 'password' as const },
            ].map((row) => (
              <div key={row.key}>
                <p className="text-xs font-medium text-muted-foreground mb-1">{row.label}</p>
                <div className="flex gap-2">
                  <div className="flex-1 min-w-0 px-3 py-2.5 bg-muted/50 rounded-xl border border-border">
                    <p className="font-mono text-lg font-semibold text-foreground break-all">{row.value}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(row.value, row.key)}
                    className="shrink-0 w-12 rounded-xl border border-border bg-white flex items-center justify-center"
                    aria-label={t.wifi.copy}
                    data-testid={row.key === 'password' ? 'button-copy-password' : 'button-copy-ssid'}
                  >
                    {copied === row.key ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setShowQr((v) => !v)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary/10 text-primary font-semibold text-sm py-2.5"
              data-testid="button-toggle-qr"
            >
              <QrCode className="w-4 h-4" />
              {showQr ? U.hideQr : U.showQr}
            </button>
            {showQr && (
              <div className="flex justify-center">
                <div className="p-3 bg-white rounded-xl border-2 border-border">
                  <img src={qrCode} alt="WiFi QR Code" className="w-44 h-auto object-contain max-h-80" data-testid="img-qr-code" />
                </div>
              </div>
            )}
          </section>
        )}

        {tab === 'wifi' && <IssuesCard apartment={apartment} lang={currentLanguage} />}

        {tab === 'ac' && <AcPanel g={AC[currentLanguage] || AC.en} />}
        {tab === 'washer' && (isQv
          ? <WasherPanel g={washerG} photo={qvWasherPhoto} panelPhoto={qvWasherPanelPhoto} controls={<QvWasherControls c={QV_CONTROLS[currentLanguage] || QV_CONTROLS.en} />} />
          : <WasherPanel g={washerG} />)}
        {tab === 'kitchen' && (isQv
          ? <QuevedoKitchenPanel g={QV_KITCHEN[currentLanguage] || QV_KITCHEN.en} c={QV_CONTROLS[currentLanguage] || QV_CONTROLS.en} />
          : <KitchenPanel g={KITCHEN[currentLanguage] || KITCHEN.en} />)}
        {tab === 'tv' && <TvPanel g={tvG} photo={isQv ? qvTvPhoto : undefined} />}
        {tab === 'router' && <RouterPanel apartment={apartment} lang={currentLanguage} />}
      </div>
    </div>
  );
}
