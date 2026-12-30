// Rocío cuenta a quien aún no ha reservado qué tendrá con la guía personalizada.
// Todo a la vista y sin efectos, para leerlo de un vistazo. Solo se anuncia lo que la guía ya hace con una reserva.
import { CalendarDays, CalendarHeart, DoorOpen, KeyRound, Map, Users, X, BellRing } from 'lucide-react';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import HostCharacter from '@/components/HostCharacter';
import { GUEST_ONLY } from '@/components/GuestOnly';
import { reserveUrl } from '@/lib/guestAccess';
import type { Language } from '@/lib/i18n';

const SEEN_KEY = 'cs_visitor_pitch_v1';
export function pitchSeen(): boolean { try { return localStorage.getItem(SEEN_KEY) === '1'; } catch { return true; } }
export function markPitchSeen() { try { localStorage.setItem(SEEN_KEY, '1'); } catch { /* */ } }

type Item = [title: string, text: string];
interface Texts { hello: string; intro: string; dates: Item; daily: Item; plans: Item; entry: Item; key: Item; reminders: Item; keep: string; booked: string; more: string }

export const PITCH: Record<Language, Texts> = {
  es: {
    hello: '¡Hola, soy Rocío!', intro: 'Estás viendo la guía general. Si reservas, la preparo para ti:',
    dates: ['Con tu nombre y tus fechas', 'El tiempo de tus días y, durante la estancia, los eventos de hoy y de mañana.'],
    daily: ['Un plan para cada día', 'Visitas, eventos y dónde comer, ordenados según tus fechas.'],
    plans: ['Planes para los que venís', 'Paseos en pareja o en familia con niños, desde la puerta.'],
    entry: ['Tu llegada, paso a paso', 'Cómo entrar, con fotos, y la clave del wifi.'],
    key: ['La llave, en tu móvil', 'Tras el check-in online, abres la puerta desde la guía.'],
    reminders: ['Cada cosa en su momento', 'El check-in al llegar y el transporte al marcharte.'],
    keep: 'Seguir viendo la guía', booked: '¿Ya has reservado? Abre la guía desde el enlace que te enviamos.', more: 'Ver qué incluye',
  },
  en: {
    hello: 'Hi, I’m Rocío!', intro: 'This is the general guide. If you book, I’ll set it up for you:',
    dates: ['With your name and dates', 'The weather for your days and, during your stay, what’s on today and tomorrow.'],
    daily: ['A plan for every day', 'Sights, events and places to eat, arranged around your dates.'],
    plans: ['Plans for your group', 'Walks for couples or for families with children, from the door.'],
    entry: ['Your arrival, step by step', 'How to get in, with photos, and the Wi-Fi password.'],
    key: ['The key on your phone', 'After online check-in, you open the door from the guide.'],
    reminders: ['Everything at the right time', 'Check-in when you arrive and transport when you leave.'],
    keep: 'Keep browsing the guide', booked: 'Already booked? Open the guide from the link we sent you.', more: 'See what’s included',
  },
  fr: {
    hello: 'Bonjour, je suis Rocío !', intro: 'Voici le guide général. Si vous réservez, je le prépare pour vous :',
    dates: ['À votre nom et à vos dates', 'La météo de vos journées et, pendant le séjour, les événements du jour et du lendemain.'],
    daily: ['Un programme pour chaque jour', 'Visites, événements et bonnes tables, organisés selon vos dates.'],
    plans: ['Des idées pour votre groupe', 'Balades en couple ou en famille avec enfants, dès la porte.'],
    entry: ['Votre arrivée, pas à pas', 'Comment entrer, avec photos, et le code wifi.'],
    key: ['La clé sur votre téléphone', 'Après le check-in en ligne, vous ouvrez la porte depuis le guide.'],
    reminders: ['Chaque chose en son temps', 'Le check-in à l’arrivée et le transport au départ.'],
    keep: 'Continuer à voir le guide', booked: 'Déjà réservé ? Ouvrez le guide depuis le lien que nous vous avons envoyé.', more: 'Voir ce qui est inclus',
  },
  de: {
    hello: 'Hallo, ich bin Rocío!', intro: 'Das ist der allgemeine Guide. Wenn Sie buchen, richte ich ihn für Sie ein:',
    dates: ['Mit Ihrem Namen und Ihren Daten', 'Das Wetter für Ihre Tage und während des Aufenthalts die Events von heute und morgen.'],
    daily: ['Ein Plan für jeden Tag', 'Sehenswürdigkeiten, Events und Restaurants, passend zu Ihren Daten.'],
    plans: ['Ideen, die zu Ihnen passen', 'Spaziergänge zu zweit oder mit Kindern, direkt ab der Tür.'],
    entry: ['Ihre Ankunft, Schritt für Schritt', 'So kommen Sie hinein, mit Fotos, dazu das WLAN-Passwort.'],
    key: ['Der Schlüssel auf dem Handy', 'Nach dem Online-Check-in öffnen Sie die Tür über den Guide.'],
    reminders: ['Alles zur richtigen Zeit', 'Der Check-in bei der Ankunft und der Transport zur Abreise.'],
    keep: 'Guide weiter ansehen', booked: 'Schon gebucht? Öffnen Sie den Guide über den Link, den wir Ihnen geschickt haben.', more: 'Das ist enthalten',
  },
  it: {
    hello: 'Ciao, sono Rocío!', intro: 'Questa è la guida generale. Se prenoti, la preparo per te:',
    dates: ['Con il tuo nome e le tue date', 'Il meteo dei tuoi giorni e, durante il soggiorno, gli eventi di oggi e di domani.'],
    daily: ['Un programma per ogni giorno', 'Visite, eventi e dove mangiare, organizzati in base alle tue date.'],
    plans: ['Idee per chi viaggia con te', 'Passeggiate in coppia o in famiglia con bambini, dalla porta.'],
    entry: ['Il tuo arrivo, passo dopo passo', 'Come entrare, con foto, e la password del wifi.'],
    key: ['La chiave sul telefono', 'Dopo il check-in online, apri la porta dalla guida.'],
    reminders: ['Ogni cosa al momento giusto', 'Il check-in all’arrivo e il trasporto alla partenza.'],
    keep: 'Continua a vedere la guida', booked: 'Hai già prenotato? Apri la guida dal link che ti abbiamo inviato.', more: 'Vedi cosa include',
  },
  zh: {
    hello: '您好，我是 Rocío！', intro: '您现在看到的是通用指南。预订后，我会为您专门准备：',
    dates: ['显示您的姓名和日期', '入住期间的天气，以及今天和明天的活动。'],
    daily: ['每日行程安排', '根据您的日期安排景点、活动和用餐地点。'],
    plans: ['适合您同行者的安排', '从门口出发的双人漫步或亲子路线。'],
    entry: ['一步步带您入住', '附照片的进门说明和 Wi-Fi 密码。'],
    key: ['手机就是钥匙', '完成在线登记后，即可在指南中开门。'],
    reminders: ['适时提醒', '抵达时提示入住步骤，离开时提示交通。'],
    keep: '继续浏览指南', booked: '已经预订？请通过我们发送的链接打开指南。', more: '查看包含内容',
  },
  pl: {
    hello: 'Cześć, jestem Rocío!', intro: 'To jest przewodnik ogólny. Po rezerwacji przygotuję go dla Ciebie:',
    dates: ['Z Twoim imieniem i datami', 'Pogoda na Twoje dni, a podczas pobytu wydarzenia na dziś i jutro.'],
    daily: ['Plan na każdy dzień', 'Zwiedzanie, wydarzenia i miejsca na posiłek, dopasowane do Twoich dat.'],
    plans: ['Pomysły dla Waszej grupy', 'Spacery we dwoje lub z dziećmi, prosto spod drzwi.'],
    entry: ['Przyjazd krok po kroku', 'Jak wejść, ze zdjęciami, oraz hasło Wi-Fi.'],
    key: ['Klucz w telefonie', 'Po zameldowaniu online otwierasz drzwi z przewodnika.'],
    reminders: ['Wszystko we właściwym czasie', 'Zameldowanie w dniu przyjazdu i transport w dniu wyjazdu.'],
    keep: 'Przeglądaj dalej', booked: 'Masz już rezerwację? Otwórz przewodnik z linku, który wysłaliśmy.', more: 'Zobacz, co zawiera',
  },
  pt: {
    hello: 'Olá, sou a Rocío!', intro: 'Este é o guia geral. Se reservar, preparo-o para si:',
    dates: ['Com o seu nome e as suas datas', 'O tempo dos seus dias e, durante a estadia, os eventos de hoje e de amanhã.'],
    daily: ['Um plano para cada dia', 'Visitas, eventos e onde comer, organizados pelas suas datas.'],
    plans: ['Planos para quem vem', 'Passeios a dois ou em família com crianças, desde a porta.'],
    entry: ['A sua chegada, passo a passo', 'Como entrar, com fotos, e a senha do wifi.'],
    key: ['A chave no telemóvel', 'Depois do check-in online, abre a porta a partir do guia.'],
    reminders: ['Cada coisa a seu tempo', 'O check-in à chegada e o transporte à partida.'],
    keep: 'Continuar a ver o guia', booked: 'Já reservou? Abra o guia pelo link que enviámos.', more: 'Ver o que inclui',
  },
};

const ITEMS = [['dates', CalendarDays], ['daily', Map], ['plans', Users], ['entry', DoorOpen], ['key', KeyRound], ['reminders', BellRing]] as const;

export default function VisitorPitch({ open, onOpenChange, lang }: { open: boolean; onOpenChange: (open: boolean) => void; lang: Language }) {
  const P = PITCH[lang] || PITCH.en;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* El botón de reservar queda siempre a la vista; si falta sitio, se desplaza la lista. */}
      <DialogContent onOpenAutoFocus={(e) => e.preventDefault()} className="w-[calc(100%-1.5rem)] max-w-md max-h-[94dvh] p-0 gap-0 rounded-3xl overflow-hidden flex flex-col [&>button:last-child]:hidden" data-testid="visitor-pitch">
        <div className="shrink-0 bg-[#FDF1E6] dark:bg-muted flex items-end gap-2 pl-3 pr-12 pt-3">
          <HostCharacter waving className="w-[88px] h-[110px] [@media(max-height:700px)]:w-[72px] [@media(max-height:700px)]:h-[90px] shrink-0" />
          <div className="self-center pb-2">
            <DialogTitle className="text-xl font-bold leading-tight text-foreground">{P.hello}</DialogTitle>
            <DialogDescription className="mt-1 text-base leading-snug text-foreground">{P.intro}</DialogDescription>
          </div>
        </div>
        <DialogClose className="absolute right-2 top-2 w-11 h-11 rounded-full flex items-center justify-center text-foreground" aria-label={P.keep} data-testid="pitch-close"><X className="w-5 h-5" /></DialogClose>
        <ul className="flex-1 min-h-0 overflow-y-auto px-4 py-3 space-y-3">
          {ITEMS.map(([id, Icon]) => (
            <li key={id} className="flex gap-3">
              <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><Icon className="w-5 h-5" aria-hidden="true" /></span>
              <span>
                <span className="block text-base font-bold leading-tight text-foreground">{P[id][0]}</span>
                <span className="block text-[15px] leading-snug text-foreground/80">{P[id][1]}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="shrink-0 border-t border-border px-4 pt-3 pb-3 space-y-1.5 text-center">
          <a href={reserveUrl(lang)} target="_blank" rel="noopener noreferrer" className="w-full min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground font-bold text-base" data-testid="pitch-reserve">
            <CalendarHeart className="w-5 h-5" aria-hidden="true" />{(GUEST_ONLY[lang] || GUEST_ONLY.en).reserve}
          </a>
          <DialogClose className="w-full min-h-11 rounded-xl text-base font-semibold text-primary" data-testid="pitch-keep">{P.keep}</DialogClose>
          <p className="text-sm leading-snug text-muted-foreground">{P.booked}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
