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
    text: (_a) => "En la puerta, pulsa «Abrir la puerta» (arriba) o el enlace de Booking. Luego pulsa ENTRADA.",
    screen: (_a) => `Se abrirá esta pantalla: pulsa ENTRADA. Después verás los botones del paso 3.`,
    goKey: 'Ir a mi llave',
  },
  en: {
    title: 'Open the door with your digital key',
    text: (_a) => "At the door, tap “Open the door” (above) or the Booking link. Then tap ENTRADA.",
    screen: (_a) => `This screen will open: tap ENTRADA. You will then see the buttons from step 3.`,
    goKey: 'Go to my key',
  },
  fr: {
    title: 'Ouvrez la porte avec votre clé numérique',
    text: (_a) => "À la porte, appuyez sur « Ouvrir la porte » (plus haut) ou le lien Booking. Puis sur ENTRADA.",
    screen: (_a) => `Cet écran va s’ouvrir : appuyez sur ENTRADA. Vous verrez ensuite les boutons de l’étape 3.`,
    goKey: 'Aller à ma clé',
  },
  de: {
    title: 'Tür mit dem digitalen Schlüssel öffnen',
    text: (_a) => "Tippen Sie an der Tür auf „Tür öffnen“ (oben) oder den Booking-Link. Dann auf ENTRADA.",
    screen: (_a) => `Dieser Bildschirm öffnet sich: Tippen Sie auf ENTRADA. Danach sehen Sie die Buttons aus Schritt 3.`,
    goKey: 'Zu meinem Schlüssel',
  },
  it: {
    title: 'Apri la porta con la chiave digitale',
    text: (_a) => "Alla porta, premi «Apri la porta» (sopra) o il link di Booking. Poi premi ENTRADA.",
    screen: (_a) => `Si aprirà questa schermata: premi ENTRADA. Poi vedrai i pulsanti del passo 3.`,
    goKey: 'Vai alla mia chiave',
  },
  zh: {
    title: '用电子钥匙开门',
    text: (_a) => "到门前，点击上方“开门”或 Booking 链接，然后点击 ENTRADA。",
    screen: (_a) => `会打开这个页面：点击 ENTRADA。之后会看到第 3 步的按钮。`,
    goKey: '前往我的钥匙',
  },
  pl: {
    title: 'Otwórz drzwi kluczem cyfrowym',
    text: (_a) => "Przy drzwiach naciśnij „Otwórz drzwi” (wyżej) lub link z Booking. Potem ENTRADA.",
    screen: (_a) => `Otworzy się ten ekran: naciśnij ENTRADA. Potem zobaczysz przyciski z kroku 3.`,
    goKey: 'Przejdź do klucza',
  },
  pt: {
    title: 'Abra a porta com a sua chave digital',
    text: (_a) => "Na porta, carregue em «Abrir a porta» (acima) ou no link da Booking. Depois em ENTRADA.",
    screen: (_a) => `Vai abrir-se este ecrã: carregue em ENTRADA. Depois verá os botões do passo 3.`,
    goKey: 'Ir para a minha chave',
  },
};
