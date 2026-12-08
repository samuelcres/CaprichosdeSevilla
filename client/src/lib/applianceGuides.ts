// Guías rápidas de los aparatos del apartamento (Wi-Fi y Apartamento).
// Aire acondicionado: mando de pared Midea serie KJR-120.
// Lavadora: Beko WRV 6611 BWR (resumen del manual del fabricante).
// Cocina y TV: ver kitchenTvGuides.ts. Aparatos de Quevedo: ver quevedoGuides.ts.
import { Apartment, Language } from '@/lib/i18n';

export type AcButton = 'power' | 'mode' | 'temp' | 'fan' | 'swing' | 'timer';

export interface AcGuide {
  tab: string;
  title: string;
  model: string;
  alertTitle: string;
  alert: string;
  buttonsTitle: string;
  buttons: Record<AcButton, { label: string; text: string }>;
  modesTitle: string;
  modes: string;
  tipsTitle: string;
  tips: string[];
  lockTitle: string;
  lock: string;
}

export interface WasherProgram {
  name: string;
  detail: string; // temperatura · duración · carga
  note: string;
}

export interface WasherGuide {
  tab: string;
  title: string;
  model: string;
  buttonsTitle: string;
  buttons: string[];
  stepsTitle: string;
  steps: string[];
  drawerTitle: string;
  drawer: { tag: string; text: string }[];
  programsTitle: string;
  programs: WasherProgram[];
  tipsTitle: string;
  tips: string[];
}

export interface UiTexts {
  wifiTab: string;
  showQr: string;
  hideQr: string;
}

// Qué aparatos tienen guía en cada apartamento
export const APARTMENT_APPLIANCES: Record<Apartment, { ac: boolean; washer: boolean; kitchen: boolean; tv: boolean }> = {
  ibarra: { ac: true, washer: true, kitchen: true, tv: true },
  quevedo: { ac: false, washer: true, kitchen: true, tv: true },
};

export const UI: Record<Language, UiTexts> = {
  es: { wifiTab: 'Wi-Fi', showQr: 'Mostrar código QR', hideQr: 'Ocultar código QR' },
  en: { wifiTab: 'Wi-Fi', showQr: 'Show QR code', hideQr: 'Hide QR code' },
  fr: { wifiTab: 'Wi-Fi', showQr: 'Afficher le QR code', hideQr: 'Masquer le QR code' },
  de: { wifiTab: 'WLAN', showQr: 'QR-Code anzeigen', hideQr: 'QR-Code ausblenden' },
  it: { wifiTab: 'Wi-Fi', showQr: 'Mostra codice QR', hideQr: 'Nascondi codice QR' },
  zh: { wifiTab: 'Wi-Fi', showQr: '显示二维码', hideQr: '隐藏二维码' },
  pl: { wifiTab: 'Wi-Fi', showQr: 'Pokaż kod QR', hideQr: 'Ukryj kod QR' },
  pt: { wifiTab: 'Wi-Fi', showQr: 'Mostrar código QR', hideQr: 'Ocultar código QR' },
};

export const AC: Record<Language, AcGuide> = {
  es: {
    tab: 'Aire acondicionado',
    title: 'Aire acondicionado',
    model: 'Mando de pared Midea, serie KJR-120',
    alertTitle: '¿Se enciende o apaga solo? Está programado',
    alert: 'Si el aire tiene una programación activa, para usarlo en modo manual pulsa la tecla TIMER varias veces hasta que se oculten los iconos de programación de la pantalla. Después úsalo con normalidad.',
    buttonsTitle: 'Botones principales',
    buttons: {
      power: { label: 'Encender / apagar', text: 'Pulsa ⏻ una vez.' },
      mode: { label: 'Modo (M)', text: 'Cambia entre frío, calor, deshumidificar, ventilador y automático.' },
      temp: { label: 'Temperatura (∨ ∧)', text: 'Sube o baja la temperatura deseada.' },
      fan: { label: 'Ventilador', text: 'Cambia la velocidad del aire; AUTO la ajusta sola.' },
      swing: { label: 'Dirección del aire', text: 'Activa o detiene el movimiento de las lamas.' },
      timer: { label: 'TIMER', text: 'Programación. Púlsalo hasta que desaparezcan los iconos para usarlo en manual.' },
    },
    modesTitle: 'Iconos del modo',
    modes: '❄ COOL = frío · ☀ HEAT = calor · 💧 DRY = seco · ✣ FAN = solo ventilador · AUTO = automático',
    tipsTitle: 'Consejos',
    tips: [
      'Temperatura recomendada: 24–26 °C en verano y 20–22 °C en invierno.',
      'Mantén puertas y ventanas cerradas mientras funciona.',
      'Apágalo al salir del apartamento.',
    ],
    lockTitle: '¿No responde ningún botón?',
    lock: 'Puede estar activado el bloqueo (icono del candado). Mantén pulsadas a la vez TIMER y COPY durante 3 segundos para desbloquearlo.',
  },
  en: {
    tab: 'Air conditioning',
    title: 'Air conditioning',
    model: 'Midea wall controller, KJR-120 series',
    alertTitle: 'Does it switch on or off by itself? It is scheduled',
    alert: 'If a schedule is active, press the TIMER key repeatedly until the timer icons disappear from the display. The unit is then in manual mode and you can use it normally.',
    buttonsTitle: 'Main buttons',
    buttons: {
      power: { label: 'On / off', text: 'Press ⏻ once.' },
      mode: { label: 'Mode (M)', text: 'Switches between cool, heat, dry, fan only and auto.' },
      temp: { label: 'Temperature (∨ ∧)', text: 'Raises or lowers the set temperature.' },
      fan: { label: 'Fan', text: 'Changes the fan speed; AUTO adjusts it automatically.' },
      swing: { label: 'Air direction', text: 'Starts or stops the louvre movement.' },
      timer: { label: 'TIMER', text: 'Scheduling. Press until the icons disappear to use it manually.' },
    },
    modesTitle: 'Mode icons',
    modes: '❄ COOL · ☀ HEAT · 💧 DRY · ✣ FAN only · AUTO',
    tipsTitle: 'Tips',
    tips: [
      'Recommended temperature: 24–26 °C in summer and 20–22 °C in winter.',
      'Keep doors and windows closed while it is running.',
      'Switch it off when you leave the apartment.',
    ],
    lockTitle: 'No button responds?',
    lock: 'The child lock may be on (padlock icon). Hold TIMER and COPY together for 3 seconds to unlock.',
  },
  fr: {
    tab: 'Climatisation',
    title: 'Climatisation',
    model: 'Commande murale Midea, série KJR-120',
    alertTitle: 'Elle s’allume ou s’éteint toute seule ? Elle est programmée',
    alert: 'Si une programmation est active, appuyez plusieurs fois sur la touche TIMER jusqu’à ce que les icônes de programmation disparaissent de l’écran. Elle passe alors en mode manuel.',
    buttonsTitle: 'Touches principales',
    buttons: {
      power: { label: 'Marche / arrêt', text: 'Appuyez une fois sur ⏻.' },
      mode: { label: 'Mode (M)', text: 'Froid, chaud, déshumidification, ventilation et automatique.' },
      temp: { label: 'Température (∨ ∧)', text: 'Augmente ou baisse la température souhaitée.' },
      fan: { label: 'Ventilateur', text: 'Change la vitesse ; AUTO la règle automatiquement.' },
      swing: { label: 'Direction de l’air', text: 'Active ou arrête le mouvement des volets.' },
      timer: { label: 'TIMER', text: 'Programmation. Appuyez jusqu’à ce que les icônes disparaissent pour le mode manuel.' },
    },
    modesTitle: 'Icônes du mode',
    modes: '❄ COOL = froid · ☀ HEAT = chaud · 💧 DRY = sec · ✣ FAN = ventilation · AUTO',
    tipsTitle: 'Conseils',
    tips: [
      'Température conseillée : 24–26 °C en été et 20–22 °C en hiver.',
      'Gardez portes et fenêtres fermées pendant le fonctionnement.',
      'Éteignez-la en quittant l’appartement.',
    ],
    lockTitle: 'Aucune touche ne répond ?',
    lock: 'Le verrouillage est peut-être actif (icône cadenas). Maintenez TIMER et COPY ensemble 3 secondes pour déverrouiller.',
  },
  de: {
    tab: 'Klimaanlage',
    title: 'Klimaanlage',
    model: 'Midea-Wandbedienteil, Serie KJR-120',
    alertTitle: 'Schaltet sie sich von selbst ein oder aus? Sie ist programmiert',
    alert: 'Ist ein Zeitprogramm aktiv, drücken Sie die Taste TIMER mehrmals, bis die Timer-Symbole im Display verschwinden. Dann läuft das Gerät im manuellen Betrieb.',
    buttonsTitle: 'Wichtigste Tasten',
    buttons: {
      power: { label: 'Ein / Aus', text: 'Einmal ⏻ drücken.' },
      mode: { label: 'Modus (M)', text: 'Kühlen, Heizen, Entfeuchten, nur Lüften und Automatik.' },
      temp: { label: 'Temperatur (∨ ∧)', text: 'Erhöht oder senkt die Wunschtemperatur.' },
      fan: { label: 'Lüfter', text: 'Ändert die Lüfterstufe; AUTO regelt sie selbst.' },
      swing: { label: 'Luftrichtung', text: 'Startet oder stoppt die Lamellenbewegung.' },
      timer: { label: 'TIMER', text: 'Zeitprogramm. Drücken, bis die Symbole verschwinden, für manuellen Betrieb.' },
    },
    modesTitle: 'Modus-Symbole',
    modes: '❄ COOL = Kühlen · ☀ HEAT = Heizen · 💧 DRY = Entfeuchten · ✣ FAN = Lüften · AUTO',
    tipsTitle: 'Tipps',
    tips: [
      'Empfohlene Temperatur: 24–26 °C im Sommer und 20–22 °C im Winter.',
      'Türen und Fenster während des Betriebs geschlossen halten.',
      'Beim Verlassen der Wohnung ausschalten.',
    ],
    lockTitle: 'Reagiert keine Taste?',
    lock: 'Eventuell ist die Tastensperre aktiv (Schloss-Symbol). TIMER und COPY gleichzeitig 3 Sekunden gedrückt halten.',
  },
  it: {
    tab: 'Aria condizionata',
    title: 'Aria condizionata',
    model: 'Comando a parete Midea, serie KJR-120',
    alertTitle: 'Si accende o si spegne da solo? È programmato',
    alert: 'Se è attiva una programmazione, premi più volte il tasto TIMER finché le icone di programmazione spariscono dal display. Così funziona in modalità manuale.',
    buttonsTitle: 'Tasti principali',
    buttons: {
      power: { label: 'Accendi / spegni', text: 'Premi ⏻ una volta.' },
      mode: { label: 'Modalità (M)', text: 'Freddo, caldo, deumidificazione, solo ventilazione e automatico.' },
      temp: { label: 'Temperatura (∨ ∧)', text: 'Alza o abbassa la temperatura desiderata.' },
      fan: { label: 'Ventola', text: 'Cambia la velocità; AUTO la regola da sola.' },
      swing: { label: 'Direzione dell’aria', text: 'Avvia o ferma il movimento delle alette.' },
      timer: { label: 'TIMER', text: 'Programmazione. Premilo finché spariscono le icone per l’uso manuale.' },
    },
    modesTitle: 'Icone della modalità',
    modes: '❄ COOL = freddo · ☀ HEAT = caldo · 💧 DRY = deumidifica · ✣ FAN = ventola · AUTO',
    tipsTitle: 'Consigli',
    tips: [
      'Temperatura consigliata: 24–26 °C in estate e 20–22 °C in inverno.',
      'Tieni porte e finestre chiuse mentre è in funzione.',
      'Spegnilo quando esci dall’appartamento.',
    ],
    lockTitle: 'Nessun tasto risponde?',
    lock: 'Potrebbe essere attivo il blocco (icona lucchetto). Tieni premuti insieme TIMER e COPY per 3 secondi.',
  },
  zh: {
    tab: '空调',
    title: '空调',
    model: '美的（Midea）墙控器，KJR-120 系列',
    alertTitle: '空调自动开关？说明设置了定时',
    alert: '如果设置了定时程序，请反复按 TIMER 键，直到屏幕上的定时图标消失，即可切换为手动模式正常使用。',
    buttonsTitle: '主要按键',
    buttons: {
      power: { label: '开 / 关', text: '按一次 ⏻。' },
      mode: { label: '模式 (M)', text: '在制冷、制热、除湿、送风和自动之间切换。' },
      temp: { label: '温度 (∨ ∧)', text: '升高或降低设定温度。' },
      fan: { label: '风速', text: '调节风速；AUTO 为自动。' },
      swing: { label: '风向', text: '开启或停止导风板摆动。' },
      timer: { label: 'TIMER', text: '定时设置。按到图标消失即为手动模式。' },
    },
    modesTitle: '模式图标',
    modes: '❄ COOL 制冷 · ☀ HEAT 制热 · 💧 DRY 除湿 · ✣ FAN 送风 · AUTO 自动',
    tipsTitle: '小贴士',
    tips: ['建议温度：夏季 24–26 °C，冬季 20–22 °C。', '运行时请关闭门窗。', '离开公寓时请关闭空调。'],
    lockTitle: '按键没有反应？',
    lock: '可能开启了按键锁（锁形图标）。同时按住 TIMER 和 COPY 3 秒即可解锁。',
  },
  pl: {
    tab: 'Klimatyzacja',
    title: 'Klimatyzacja',
    model: 'Panel ścienny Midea, seria KJR-120',
    alertTitle: 'Włącza się lub wyłącza sama? Jest zaprogramowana',
    alert: 'Jeśli działa harmonogram, naciskaj kilka razy przycisk TIMER, aż ikony timera znikną z wyświetlacza. Urządzenie przejdzie w tryb ręczny i możesz używać go normalnie.',
    buttonsTitle: 'Główne przyciski',
    buttons: {
      power: { label: 'Włącz / wyłącz', text: 'Naciśnij raz ⏻.' },
      mode: { label: 'Tryb (M)', text: 'Przełącza między chłodzeniem, grzaniem, osuszaniem, samym wentylatorem i trybem auto.' },
      temp: { label: 'Temperatura (∨ ∧)', text: 'Podnosi lub obniża ustawioną temperaturę.' },
      fan: { label: 'Wentylator', text: 'Zmienia prędkość nawiewu; AUTO dobiera ją automatycznie.' },
      swing: { label: 'Kierunek nawiewu', text: 'Włącza lub zatrzymuje ruch żaluzji.' },
      timer: { label: 'TIMER', text: 'Harmonogram. Naciskaj, aż ikony znikną, by używać ręcznie.' },
    },
    modesTitle: 'Ikony trybów',
    modes: '❄ COOL chłodzenie · ☀ HEAT grzanie · 💧 DRY osuszanie · ✣ FAN wentylator · AUTO',
    tipsTitle: 'Wskazówki',
    tips: [
      'Zalecana temperatura: 24–26 °C latem i 20–22 °C zimą.',
      'Gdy działa, trzymaj drzwi i okna zamknięte.',
      'Wyłącz ją, gdy wychodzisz z apartamentu.',
    ],
    lockTitle: 'Żaden przycisk nie reaguje?',
    lock: 'Może być włączona blokada przed dziećmi (ikona kłódki). Przytrzymaj jednocześnie TIMER i COPY przez 3 sekundy, aby odblokować.',
  },
  pt: {
    tab: 'Ar-condicionado',
    title: 'Ar-condicionado',
    model: 'Controle de parede Midea, série KJR-120',
    alertTitle: 'Liga ou desliga sozinho? Está programado',
    alert: 'Se houver uma programação ativa, pressione a tecla TIMER várias vezes até os ícones do temporizador desaparecerem do visor. O aparelho fica em modo manual e pode usá-lo normalmente.',
    buttonsTitle: 'Botões principais',
    buttons: {
      power: { label: 'Ligar / desligar', text: 'Pressione ⏻ uma vez.' },
      mode: { label: 'Modo (M)', text: 'Alterna entre frio, calor, desumidificar, só ventilação e automático.' },
      temp: { label: 'Temperatura (∨ ∧)', text: 'Sobe ou desce a temperatura definida.' },
      fan: { label: 'Ventilador', text: 'Muda a velocidade do ventilador; AUTO ajusta-a automaticamente.' },
      swing: { label: 'Direção do ar', text: 'Liga ou para o movimento das aletas.' },
      timer: { label: 'TIMER', text: 'Programação. Pressione até os ícones desaparecerem para usar em modo manual.' },
    },
    modesTitle: 'Ícones dos modos',
    modes: '❄ COOL frio · ☀ HEAT calor · 💧 DRY desumidificar · ✣ FAN ventilação · AUTO',
    tipsTitle: 'Dicas',
    tips: [
      'Temperatura recomendada: 24–26 °C no verão e 20–22 °C no inverno.',
      'Mantenha portas e janelas fechadas enquanto estiver ligado.',
      'Desligue-o quando sair do apartamento.',
    ],
    lockTitle: 'Nenhum botão responde?',
    lock: 'Pode estar ativado o bloqueio infantil (ícone de cadeado). Mantenha TIMER e COPY pressionados juntos durante 3 segundos para desbloquear.',
  },
};

export const WASHER: Record<Language, WasherGuide> = {
  es: {
    tab: 'Lavadora',
    title: 'Lavadora',
    model: 'Beko WRV 6611 BWR · carga máxima 6 kg · 1200 rpm',
    buttonsTitle: 'Botones de la foto',
    buttons: [
      'Centrifugado: baja las revoluciones.',
      'Inicio diferido: retrasa el comienzo del lavado.',
      'Inicio / Pausa.',
      'Bloqueo infantil: mantén 1 y 2 pulsados a la vez durante 3 segundos para activarlo o quitarlo.',
    ],
    stepsTitle: 'Lavar en 6 pasos',
    steps: [
      'Mete la ropa (máx. 6 kg) y cierra la puerta hasta oír el clic.',
      'Echa el detergente en el cajetín (ver abajo).',
      'Gira el mando desde On/Off hasta el programa que quieras.',
      'Si quieres, baja el centrifugado con el botón de la espiral (🌀).',
      'Pulsa Inicio/Pausa (▷‖). La puerta se bloquea.',
      'Al terminar se enciende «Fin». Espera a que se apague la luz del candado, gira el mando a On/Off y saca la ropa.',
    ],
    drawerTitle: 'Cajetín del detergente',
    drawer: [
      { tag: '1', text: 'Prelavado (solo programas con prelavado).' },
      { tag: '2', text: 'Lavado principal: aquí va el detergente.' },
      { tag: '✿', text: 'Suavizante.' },
    ],
    programsTitle: 'Programas más útiles',
    programs: [
      { name: 'Rápido 30\'', detail: '30 °C · 28 min', note: 'Ropa poco sucia, el más rápido.' },
      { name: 'Algodón 40°', detail: '40 °C · 3 h · 6 kg', note: 'Toallas, sábanas, ropa de diario.' },
      { name: 'Eco 40-60', detail: '≈ 2 h 35 – 3 h 15 · 6 kg', note: 'Algodón con suciedad normal; el que menos energía gasta.' },
      { name: 'Sintéticos 20° / 40°', detail: '2 h · 2,5 kg', note: 'Camisetas, mezclas, ropa deportiva.' },
      { name: 'Camisas 40°', detail: '80 min · 2,5 kg', note: 'Menos arrugas.' },
      { name: 'Lana 40°', detail: '65 min · 1,5 kg', note: 'Prendas delicadas o «lavar a mano».' },
      { name: 'Plumíferos 40°', detail: '105 min · 1,5 kg', note: 'Chaquetas de plumas.' },
      { name: 'Centrifugado + desagüe', detail: 'icono de abajo', note: 'Escurre la ropa o vacía el agua.' },
    ],
    tipsTitle: 'Bueno saber',
    tips: [
      'Para añadir ropa: pulsa Inicio/Pausa y espera 1–2 minutos a que se apague la luz del candado antes de abrir.',
      'Para cancelar: gira el mando a otro programa. El agua no se vacía; usa «Centrifugado + desagüe».',
      '¿No responden los botones? Está el bloqueo infantil: mantén pulsados a la vez el botón de la espiral y el del reloj durante 3 segundos.',
      '«Lav. Tambor» es un programa de limpieza de la máquina: no lo uses con ropa.',
    ],
  },
  en: {
    tab: 'Washing machine',
    title: 'Washing machine',
    model: 'Beko WRV 6611 BWR · max. load 6 kg · 1200 rpm',
    buttonsTitle: 'Buttons in the photo',
    buttons: [
      'Spin: lowers the spin speed.',
      'Delayed start: postpones the start of the wash.',
      'Start / Pause.',
      'Child lock: hold 1 and 2 together for 3 seconds to turn it on or off.',
    ],
    stepsTitle: 'Washing in 6 steps',
    steps: [
      'Load the laundry (max. 6 kg) and close the door until it clicks.',
      'Add detergent to the drawer (see below).',
      'Turn the knob from On/Off to the programme you want (labels are in Spanish).',
      'Optionally lower the spin speed with the spiral button (🌀).',
      'Press Start/Pause (▷‖). The door locks.',
      'When “End” (Fin) lights up, wait for the lock light to go off, turn the knob to On/Off and take out the laundry.',
    ],
    drawerTitle: 'Detergent drawer',
    drawer: [
      { tag: '1', text: 'Prewash (prewash programmes only).' },
      { tag: '2', text: 'Main wash: put the detergent here.' },
      { tag: '✿', text: 'Fabric softener.' },
    ],
    programsTitle: 'Most useful programmes',
    programs: [
      { name: 'Quick 30\' (Rápido)', detail: '30 °C · 28 min', note: 'Lightly soiled clothes, the fastest.' },
      { name: 'Cotton 40° (Algodón)', detail: '40 °C · 3 h · 6 kg', note: 'Towels, sheets, everyday clothes.' },
      { name: 'Eco 40-60', detail: '≈ 2 h 35 – 3 h 15 · 6 kg', note: 'Normally soiled cotton; uses the least energy.' },
      { name: 'Synthetics 20° / 40° (Sintéticos)', detail: '2 h · 2.5 kg', note: 'T-shirts, blends, sportswear.' },
      { name: 'Shirts 40° (Camisas)', detail: '80 min · 2.5 kg', note: 'Fewer wrinkles.' },
      { name: 'Wool 40° (Lana)', detail: '65 min · 1.5 kg', note: 'Delicates or hand-wash items.' },
      { name: 'Down 40° (Plumíferos)', detail: '105 min · 1.5 kg', note: 'Down jackets.' },
      { name: 'Spin + drain', detail: 'bottom icon', note: 'Spins the laundry or drains the water.' },
    ],
    tipsTitle: 'Good to know',
    tips: [
      'To add laundry: press Start/Pause and wait 1–2 minutes for the lock light to go off before opening.',
      'To cancel: turn the knob to another programme. Water is not drained; use “Spin + drain”.',
      'Buttons not responding? The child lock is on: hold the spiral and clock buttons together for 3 seconds.',
      '“Lav. Tambor” is a machine-cleaning programme: do not use it with clothes.',
    ],
  },
  fr: {
    tab: 'Lave-linge',
    title: 'Lave-linge',
    model: 'Beko WRV 6611 BWR · charge max. 6 kg · 1200 tr/min',
    buttonsTitle: 'Touches de la photo',
    buttons: [
      'Essorage : réduit la vitesse d’essorage.',
      'Départ différé : retarde le début du lavage.',
      'Départ / Pause.',
      'Sécurité enfants : maintenez 1 et 2 appuyées ensemble 3 secondes pour l’activer ou la désactiver.',
    ],
    stepsTitle: 'Laver en 6 étapes',
    steps: [
      'Chargez le linge (6 kg max.) et fermez la porte jusqu’au clic.',
      'Mettez la lessive dans le bac (voir ci-dessous).',
      'Tournez le bouton depuis On/Off jusqu’au programme souhaité (noms en espagnol).',
      'Si besoin, réduisez l’essorage avec la touche spirale (🌀).',
      'Appuyez sur Départ/Pause (▷‖). La porte se verrouille.',
      'Quand « Fin » s’allume, attendez que le voyant cadenas s’éteigne, mettez le bouton sur On/Off et sortez le linge.',
    ],
    drawerTitle: 'Bac à lessive',
    drawer: [
      { tag: '1', text: 'Prélavage (programmes avec prélavage seulement).' },
      { tag: '2', text: 'Lavage principal : mettez la lessive ici.' },
      { tag: '✿', text: 'Adoucissant.' },
    ],
    programsTitle: 'Programmes les plus utiles',
    programs: [
      { name: 'Rapide 30\' (Rápido)', detail: '30 °C · 28 min', note: 'Linge peu sale, le plus rapide.' },
      { name: 'Coton 40° (Algodón)', detail: '40 °C · 3 h · 6 kg', note: 'Serviettes, draps, linge courant.' },
      { name: 'Eco 40-60', detail: '≈ 2 h 35 – 3 h 15 · 6 kg', note: 'Coton normalement sale ; le plus économe.' },
      { name: 'Synthétiques 20° / 40° (Sintéticos)', detail: '2 h · 2,5 kg', note: 'T-shirts, mélanges, sport.' },
      { name: 'Chemises 40° (Camisas)', detail: '80 min · 2,5 kg', note: 'Moins de plis.' },
      { name: 'Laine 40° (Lana)', detail: '65 min · 1,5 kg', note: 'Linge délicat ou lavage à la main.' },
      { name: 'Doudounes 40° (Plumíferos)', detail: '105 min · 1,5 kg', note: 'Vestes en duvet.' },
      { name: 'Essorage + vidange', detail: 'icône du bas', note: 'Essore ou vide l’eau.' },
    ],
    tipsTitle: 'Bon à savoir',
    tips: [
      'Pour ajouter du linge : appuyez sur Départ/Pause et attendez 1–2 minutes que le voyant cadenas s’éteigne.',
      'Pour annuler : tournez le bouton sur un autre programme. L’eau n’est pas vidée ; utilisez « Essorage + vidange ».',
      'Les touches ne répondent pas ? La sécurité enfant est active : maintenez les touches spirale et horloge 3 secondes.',
      '« Lav. Tambor » nettoie la machine : ne l’utilisez pas avec du linge.',
    ],
  },
  de: {
    tab: 'Waschmaschine',
    title: 'Waschmaschine',
    model: 'Beko WRV 6611 BWR · max. 6 kg · 1200 U/min',
    buttonsTitle: 'Tasten auf dem Foto',
    buttons: [
      'Schleudern: senkt die Schleuderdrehzahl.',
      'Startzeitvorwahl: verschiebt den Waschbeginn.',
      'Start / Pause.',
      'Kindersicherung: 1 und 2 gleichzeitig 3 Sekunden gedrückt halten, um sie ein- oder auszuschalten.',
    ],
    stepsTitle: 'Waschen in 6 Schritten',
    steps: [
      'Wäsche einfüllen (max. 6 kg) und Tür schließen, bis sie einrastet.',
      'Waschmittel in die Schublade geben (siehe unten).',
      'Drehknopf von On/Off auf das gewünschte Programm drehen (Beschriftung auf Spanisch).',
      'Bei Bedarf Schleuderdrehzahl mit der Spiral-Taste (🌀) senken.',
      'Start/Pause (▷‖) drücken. Die Tür wird verriegelt.',
      'Leuchtet „Fin“ (Ende), warten bis die Schloss-Lampe erlischt, Knopf auf On/Off drehen und Wäsche entnehmen.',
    ],
    drawerTitle: 'Waschmittelschublade',
    drawer: [
      { tag: '1', text: 'Vorwäsche (nur Programme mit Vorwäsche).' },
      { tag: '2', text: 'Hauptwäsche: hier das Waschmittel einfüllen.' },
      { tag: '✿', text: 'Weichspüler.' },
    ],
    programsTitle: 'Die nützlichsten Programme',
    programs: [
      { name: 'Kurz 30\' (Rápido)', detail: '30 °C · 28 Min.', note: 'Leicht verschmutzt, am schnellsten.' },
      { name: 'Baumwolle 40° (Algodón)', detail: '40 °C · 3 Std. · 6 kg', note: 'Handtücher, Bettwäsche, Alltagskleidung.' },
      { name: 'Eco 40-60', detail: '≈ 2 Std. 35 – 3 Std. 15 · 6 kg', note: 'Normal verschmutzte Baumwolle; am sparsamsten.' },
      { name: 'Synthetik 20° / 40° (Sintéticos)', detail: '2 Std. · 2,5 kg', note: 'T-Shirts, Mischgewebe, Sportkleidung.' },
      { name: 'Hemden 40° (Camisas)', detail: '80 Min. · 2,5 kg', note: 'Weniger Falten.' },
      { name: 'Wolle 40° (Lana)', detail: '65 Min. · 1,5 kg', note: 'Feinwäsche oder Handwäsche.' },
      { name: 'Daunen 40° (Plumíferos)', detail: '105 Min. · 1,5 kg', note: 'Daunenjacken.' },
      { name: 'Schleudern + Abpumpen', detail: 'Symbol unten', note: 'Schleudert oder pumpt Wasser ab.' },
    ],
    tipsTitle: 'Gut zu wissen',
    tips: [
      'Wäsche nachlegen: Start/Pause drücken und 1–2 Minuten warten, bis die Schloss-Lampe erlischt.',
      'Abbrechen: Knopf auf ein anderes Programm drehen. Das Wasser bleibt drin; mit „Schleudern + Abpumpen“ abpumpen.',
      'Tasten reagieren nicht? Die Kindersicherung ist aktiv: Spiral- und Uhr-Taste 3 Sekunden gemeinsam halten.',
      '„Lav. Tambor“ reinigt die Maschine: nicht mit Wäsche verwenden.',
    ],
  },
  it: {
    tab: 'Lavatrice',
    title: 'Lavatrice',
    model: 'Beko WRV 6611 BWR · carico max. 6 kg · 1200 giri',
    buttonsTitle: 'Tasti della foto',
    buttons: [
      'Centrifuga: riduce i giri.',
      'Partenza ritardata: posticipa l’inizio del lavaggio.',
      'Avvio / Pausa.',
      'Blocco bambini: tieni premuti insieme 1 e 2 per 3 secondi per attivarlo o disattivarlo.',
    ],
    stepsTitle: 'Lavare in 6 passi',
    steps: [
      'Carica il bucato (max. 6 kg) e chiudi l’oblò fino al clic.',
      'Metti il detersivo nel cassetto (vedi sotto).',
      'Gira la manopola da On/Off al programma desiderato (scritte in spagnolo).',
      'Se vuoi, riduci la centrifuga con il tasto a spirale (🌀).',
      'Premi Avvio/Pausa (▷‖). L’oblò si blocca.',
      'Quando si accende «Fin», aspetta che la spia del lucchetto si spenga, gira la manopola su On/Off e togli il bucato.',
    ],
    drawerTitle: 'Cassetto del detersivo',
    drawer: [
      { tag: '1', text: 'Prelavaggio (solo programmi con prelavaggio).' },
      { tag: '2', text: 'Lavaggio principale: qui va il detersivo.' },
      { tag: '✿', text: 'Ammorbidente.' },
    ],
    programsTitle: 'Programmi più utili',
    programs: [
      { name: 'Rapido 30\' (Rápido)', detail: '30 °C · 28 min', note: 'Capi poco sporchi, il più veloce.' },
      { name: 'Cotone 40° (Algodón)', detail: '40 °C · 3 h · 6 kg', note: 'Asciugamani, lenzuola, capi di tutti i giorni.' },
      { name: 'Eco 40-60', detail: '≈ 2 h 35 – 3 h 15 · 6 kg', note: 'Cotone con sporco normale; il più efficiente.' },
      { name: 'Sintetici 20° / 40° (Sintéticos)', detail: '2 h · 2,5 kg', note: 'Magliette, misti, abbigliamento sportivo.' },
      { name: 'Camicie 40° (Camisas)', detail: '80 min · 2,5 kg', note: 'Meno pieghe.' },
      { name: 'Lana 40°', detail: '65 min · 1,5 kg', note: 'Capi delicati o da lavare a mano.' },
      { name: 'Piumini 40° (Plumíferos)', detail: '105 min · 1,5 kg', note: 'Giacche in piuma.' },
      { name: 'Centrifuga + scarico', detail: 'icona in basso', note: 'Centrifuga o scarica l’acqua.' },
    ],
    tipsTitle: 'Utile sapere',
    tips: [
      'Per aggiungere capi: premi Avvio/Pausa e aspetta 1–2 minuti che la spia del lucchetto si spenga.',
      'Per annullare: gira la manopola su un altro programma. L’acqua non viene scaricata; usa «Centrifuga + scarico».',
      'I tasti non rispondono? È attivo il blocco bambini: tieni premuti insieme il tasto a spirale e quello dell’orologio per 3 secondi.',
      '«Lav. Tambor» pulisce la macchina: non usarlo con il bucato.',
    ],
  },
  zh: {
    tab: '洗衣机',
    title: '洗衣机',
    model: 'Beko WRV 6611 BWR · 最大洗涤量 6 公斤 · 1200 转/分',
    buttonsTitle: '照片中的按键',
    buttons: [
      '脱水：降低脱水转速。',
      '预约启动：推迟洗涤开始时间。',
      '启动 / 暂停。',
      '童锁：同时按住 1 和 2 三秒，即可开启或解除。',
    ],
    stepsTitle: '六步完成洗衣',
    steps: [
      '放入衣物（最多 6 公斤），关门直到听到“咔哒”声。',
      '在洗涤剂盒中加入洗衣液（见下方）。',
      '把旋钮从 On/Off 转到所需程序（面板为西班牙语）。',
      '如需要，用螺旋图标按键（🌀）降低脱水转速。',
      '按启动/暂停（▷‖），机门会锁定。',
      '显示 “Fin”（结束）后，等锁形指示灯熄灭，将旋钮转回 On/Off，取出衣物。',
    ],
    drawerTitle: '洗涤剂盒',
    drawer: [
      { tag: '1', text: '预洗（仅用于带预洗的程序）。' },
      { tag: '2', text: '主洗：洗衣液放在这里。' },
      { tag: '✿', text: '柔顺剂。' },
    ],
    programsTitle: '常用程序',
    programs: [
      { name: '快洗 30\'（Rápido）', detail: '30 °C · 28 分钟', note: '轻度脏污，最快。' },
      { name: '棉织物 40°（Algodón）', detail: '40 °C · 3 小时 · 6 公斤', note: '毛巾、床单、日常衣物。' },
      { name: 'Eco 40-60', detail: '约 2 小时 35 分 – 3 小时 15 分 · 6 公斤', note: '一般脏污的棉织物，最节能。' },
      { name: '化纤 20° / 40°（Sintéticos）', detail: '2 小时 · 2.5 公斤', note: 'T 恤、混纺、运动服。' },
      { name: '衬衫 40°（Camisas）', detail: '80 分钟 · 2.5 公斤', note: '减少褶皱。' },
      { name: '羊毛 40°（Lana）', detail: '65 分钟 · 1.5 公斤', note: '精细或手洗衣物。' },
      { name: '羽绒 40°（Plumíferos）', detail: '105 分钟 · 1.5 公斤', note: '羽绒服。' },
      { name: '脱水 + 排水', detail: '旋钮下方图标', note: '脱水或排空水。' },
    ],
    tipsTitle: '小贴士',
    tips: [
      '中途加衣：按启动/暂停，等 1–2 分钟锁形指示灯熄灭后再开门。',
      '取消程序：把旋钮转到其他程序。水不会自动排出，请用“脱水 + 排水”。',
      '按键无反应？童锁已开启：同时按住螺旋键和时钟键 3 秒。',
      '“Lav. Tambor” 是清洁滚筒程序，请勿放入衣物使用。',
    ],
  },
  pl: {
    tab: 'Pralka',
    title: 'Pralka',
    model: 'Beko WRV 6611 BWR · maks. wsad 6 kg · 1200 obr./min',
    buttonsTitle: 'Przyciski na zdjęciu',
    buttons: [
      'Wirowanie: zmniejsza prędkość wirowania.',
      'Opóźniony start: przesuwa rozpoczęcie prania.',
      'Start / Pauza.',
      'Blokada przed dziećmi: przytrzymaj 1 i 2 razem przez 3 sekundy, aby ją włączyć lub wyłączyć.',
    ],
    stepsTitle: 'Pranie w 6 krokach',
    steps: [
      'Włóż pranie (maks. 6 kg) i zamknij drzwiczki, aż kliknie.',
      'Wsyp detergent do szuflady (zob. niżej).',
      'Przekręć pokrętło z On/Off na wybrany program (opisy są po hiszpańsku).',
      'Opcjonalnie zmniejsz prędkość wirowania przyciskiem ze spiralą (🌀).',
      'Naciśnij Start/Pauza (▷‖). Drzwiczki się zablokują.',
      'Gdy zaświeci się „Koniec” (Fin), poczekaj, aż zgaśnie lampka blokady, przekręć pokrętło na On/Off i wyjmij pranie.',
    ],
    drawerTitle: 'Szuflada na detergent',
    drawer: [
      { tag: '1', text: 'Pranie wstępne (tylko programy z praniem wstępnym).' },
      { tag: '2', text: 'Pranie zasadnicze: tu wsyp detergent.' },
      { tag: '✿', text: 'Płyn do płukania.' },
    ],
    programsTitle: 'Najprzydatniejsze programy',
    programs: [
      { name: 'Szybki 30\' (Rápido)', detail: '30 °C · 28 min', note: 'Lekko zabrudzone ubrania, najszybszy.' },
      { name: 'Bawełna 40° (Algodón)', detail: '40 °C · 3 godz. · 6 kg', note: 'Ręczniki, pościel, codzienne ubrania.' },
      { name: 'Eco 40-60', detail: '≈ 2 godz. 35 – 3 godz. 15 · 6 kg', note: 'Normalnie zabrudzona bawełna; zużywa najmniej energii.' },
      { name: 'Syntetyki 20° / 40° (Sintéticos)', detail: '2 godz. · 2,5 kg', note: 'Koszulki, mieszanki, odzież sportowa.' },
      { name: 'Koszule 40° (Camisas)', detail: '80 min · 2,5 kg', note: 'Mniej zagnieceń.' },
      { name: 'Wełna 40° (Lana)', detail: '65 min · 1,5 kg', note: 'Delikatne rzeczy lub do prania ręcznego.' },
      { name: 'Puch 40° (Plumíferos)', detail: '105 min · 1,5 kg', note: 'Kurtki puchowe.' },
      { name: 'Wirowanie + odpompowanie', detail: 'ikona na dole', note: 'Odwirowuje pranie lub odpompowuje wodę.' },
    ],
    tipsTitle: 'Dobrze wiedzieć',
    tips: [
      'Aby dołożyć pranie: naciśnij Start/Pauza i odczekaj 1–2 minuty, aż zgaśnie lampka blokady, zanim otworzysz.',
      'Aby anulować: przekręć pokrętło na inny program. Woda nie zostanie odpompowana; użyj „Wirowanie + odpompowanie”.',
      'Przyciski nie reagują? Włączona jest blokada przed dziećmi: przytrzymaj razem przyciski ze spiralą i zegarem przez 3 sekundy.',
      '„Lav. Tambor” to program czyszczenia pralki: nie używaj go z ubraniami.',
    ],
  },
  pt: {
    tab: 'Máquina de lavar',
    title: 'Máquina de lavar',
    model: 'Beko WRV 6611 BWR · carga máx. 6 kg · 1200 rpm',
    buttonsTitle: 'Botões na foto',
    buttons: [
      'Centrifugação: reduz a velocidade de centrifugação.',
      'Início diferido: adia o início da lavagem.',
      'Iniciar / Pausa.',
      'Bloqueio infantil: mantenha 1 e 2 pressionados juntos durante 3 segundos para ativar ou desativar.',
    ],
    stepsTitle: 'Lavar em 6 passos',
    steps: [
      'Coloque a roupa (máx. 6 kg) e feche a porta até ouvir um clique.',
      'Coloque o detergente na gaveta (ver abaixo).',
      'Gire o seletor de On/Off para o programa desejado (os nomes estão em espanhol).',
      'Se quiser, reduza a centrifugação com o botão da espiral (🌀).',
      'Pressione Iniciar/Pausa (▷‖). A porta trava.',
      'Quando acender “Fim” (Fin), espere a luz do bloqueio apagar, gire o seletor para On/Off e tire a roupa.',
    ],
    drawerTitle: 'Gaveta do detergente',
    drawer: [
      { tag: '1', text: 'Pré-lavagem (só programas com pré-lavagem).' },
      { tag: '2', text: 'Lavagem principal: coloque aqui o detergente.' },
      { tag: '✿', text: 'Amaciante.' },
    ],
    programsTitle: 'Programas mais úteis',
    programs: [
      { name: 'Rápido 30\' (Rápido)', detail: '30 °C · 28 min', note: 'Roupa pouco suja, o mais rápido.' },
      { name: 'Algodão 40° (Algodón)', detail: '40 °C · 3 h · 6 kg', note: 'Toalhas, lençóis, roupa do dia a dia.' },
      { name: 'Eco 40-60', detail: '≈ 2 h 35 – 3 h 15 · 6 kg', note: 'Algodão com sujidade normal; o que gasta menos energia.' },
      { name: 'Sintéticos 20° / 40° (Sintéticos)', detail: '2 h · 2,5 kg', note: 'Camisetas, tecidos mistos, roupa esportiva.' },
      { name: 'Camisas 40° (Camisas)', detail: '80 min · 2,5 kg', note: 'Menos rugas.' },
      { name: 'Lã 40° (Lana)', detail: '65 min · 1,5 kg', note: 'Peças delicadas ou de lavar à mão.' },
      { name: 'Edredons e casacos 40° (Plumíferos)', detail: '105 min · 1,5 kg', note: 'Casacos de penas.' },
      { name: 'Centrifugar + escoar', detail: 'ícone de baixo', note: 'Centrifuga a roupa ou escoa a água.' },
    ],
    tipsTitle: 'Bom saber',
    tips: [
      'Para acrescentar roupa: pressione Iniciar/Pausa e espere 1–2 minutos até a luz do bloqueio apagar antes de abrir.',
      'Para cancelar: gire o seletor para outro programa. A água não é escoada; use “Centrifugar + escoar”.',
      'Os botões não respondem? O bloqueio infantil está ativado: mantenha os botões da espiral e do relógio pressionados juntos durante 3 segundos.',
      '“Lav. Tambor” é um programa de limpeza da máquina: não o use com roupa.',
    ],
  },
};
