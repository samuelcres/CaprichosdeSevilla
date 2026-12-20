// Paso 2 del check-in: abrir con la llave digital (botón de la guía o enlace del mensaje de Booking)
// y qué pantalla de Baintex verá el huésped.
import type { Apartment, Language } from '@/lib/i18n';
import baintexIbarra from '@assets/baintex-ibarra.webp';
import baintexQuevedo from '@assets/baintex-quevedo.webp';

export const APT_NAME: Record<Apartment, string> = { ibarra: 'Capricho de Ibarra', quevedo: 'Capricho de Quevedo' };
import baintexIbarraStep from '@assets/baintex-ibarra-step.webp';
import baintexQuevedoStep from '@assets/baintex-quevedo-step.webp';
export const baintexScreen = (apt: Apartment) => (apt === 'ibarra' ? baintexIbarra : baintexQuevedo);
// Recorte vertical (nombre del apartamento + ENTRADA) para la foto del paso 2.
export const baintexStepImage = (apt: Apartment) => (apt === 'ibarra' ? baintexIbarraStep : baintexQuevedoStep);

interface DoorStepTexts { title: string; text: (apt: string) => string; screen: (apt: string) => string; goKey: string }

export const DOOR_STEP: Record<Language, DoorStepTexts> = {
  es: {
    title: 'Abre la puerta con tu llave digital',
    text: (a) => `Delante de la puerta, pulsa «Abrir la puerta» en «Tu llave digital» (arriba) o el enlace de la llave que te llegó por Booking. Se abre esta pantalla: comprueba que arriba pone «${a}» y pulsa ENTRADA. Después verás los botones del paso 3.`,
    screen: (a) => `Se abrirá esta pantalla: comprueba que arriba pone «${a}» y pulsa ENTRADA. Después verás los botones del paso 3.`,
    goKey: 'Ir a mi llave',
  },
  en: {
    title: 'Open the door with your digital key',
    text: (a) => `At the door, tap “Open the door” in “Your digital key” (above) or the key link you received via Booking. This screen opens: check it says “${a}” at the top and tap ENTRADA. You will then see the buttons from step 3.`,
    screen: (a) => `This screen will open: check it says “${a}” at the top and tap ENTRADA. You will then see the buttons from step 3.`,
    goKey: 'Go to my key',
  },
  fr: {
    title: 'Ouvrez la porte avec votre clé numérique',
    text: (a) => `Devant la porte, appuyez sur « Ouvrir la porte » dans « Votre clé numérique » (plus haut) ou sur le lien de la clé reçu via Booking. Cet écran s’ouvre : vérifiez qu’il indique « ${a} » en haut et appuyez sur ENTRADA. Vous verrez ensuite les boutons de l’étape 3.`,
    screen: (a) => `Cet écran va s’ouvrir : vérifiez qu’il indique « ${a} » en haut et appuyez sur ENTRADA. Vous verrez ensuite les boutons de l’étape 3.`,
    goKey: 'Aller à ma clé',
  },
  de: {
    title: 'Tür mit dem digitalen Schlüssel öffnen',
    text: (a) => `Tippen Sie vor der Tür auf „Tür öffnen“ unter „Ihr digitaler Schlüssel“ (oben) oder auf den Schlüssel-Link aus Ihrer Booking-Nachricht. Dieser Bildschirm öffnet sich: Prüfen Sie, dass oben „${a}“ steht, und tippen Sie auf ENTRADA. Danach sehen Sie die Buttons aus Schritt 3.`,
    screen: (a) => `Dieser Bildschirm öffnet sich: Prüfen Sie, dass oben „${a}“ steht, und tippen Sie auf ENTRADA. Danach sehen Sie die Buttons aus Schritt 3.`,
    goKey: 'Zu meinem Schlüssel',
  },
  it: {
    title: 'Apri la porta con la chiave digitale',
    text: (a) => `Davanti alla porta, premi «Apri la porta» in «La tua chiave digitale» (sopra) o il link della chiave ricevuto su Booking. Si apre questa schermata: controlla che in alto ci sia «${a}» e premi ENTRADA. Poi vedrai i pulsanti del passo 3.`,
    screen: (a) => `Si aprirà questa schermata: controlla che in alto ci sia «${a}» e premi ENTRADA. Poi vedrai i pulsanti del passo 3.`,
    goKey: 'Vai alla mia chiave',
  },
  zh: {
    title: '用电子钥匙开门',
    text: (a) => `到门前后，点击上方“您的电子钥匙”中的“开门”，或点击 Booking 消息中的钥匙链接。会打开这个页面：确认顶部显示“${a}”，然后点击 ENTRADA。之后会看到第 3 步的按钮。`,
    screen: (a) => `会打开这个页面：确认顶部显示“${a}”，然后点击 ENTRADA。之后会看到第 3 步的按钮。`,
    goKey: '前往我的钥匙',
  },
  pl: {
    title: 'Otwórz drzwi kluczem cyfrowym',
    text: (a) => `Przed drzwiami naciśnij „Otwórz drzwi” w sekcji „Twój klucz cyfrowy” (wyżej) albo link do klucza z wiadomości z Booking. Otworzy się ten ekran: sprawdź, czy u góry jest „${a}”, i naciśnij ENTRADA. Potem zobaczysz przyciski z kroku 3.`,
    screen: (a) => `Otworzy się ten ekran: sprawdź, czy u góry jest „${a}”, i naciśnij ENTRADA. Potem zobaczysz przyciski z kroku 3.`,
    goKey: 'Przejdź do klucza',
  },
  pt: {
    title: 'Abra a porta com a sua chave digital',
    text: (a) => `Em frente à porta, carregue em «Abrir a porta» em «A sua chave digital» (acima) ou no link da chave que recebeu pela Booking. Abre-se este ecrã: confirme que no topo diz «${a}» e carregue em ENTRADA. Depois verá os botões do passo 3.`,
    screen: (a) => `Vai abrir-se este ecrã: confirme que no topo diz «${a}» e carregue em ENTRADA. Depois verá os botões do passo 3.`,
    goKey: 'Ir para a minha chave',
  },
};
