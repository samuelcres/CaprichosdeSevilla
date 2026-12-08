// Guías rápidas de cocina (vitro, microondas, frigorífico) y televisor.
// Aparatos identificados en Capricho de Ibarra (fotos de noviembre de 2026):
//  - Placa vitrocerámica Teka modular de 2 zonas con mandos giratorios
//  - Microondas integrable Balay serie Cristal gris (800 W + grill, control deslizante)
//  - Frigorífico Rommer de dos puertas (congelador arriba)
//  - Televisor Philips
import { Language } from '@/lib/i18n';

export interface SimpleGuide {
  title: string;
  model: string;
  alertTitle?: string;
  alert?: string;
  stepsTitle: string;
  steps: string[];
  tipsTitle: string;
  tips: string[];
}

export interface KitchenGuide {
  tab: string;
  hob: SimpleGuide;
  microwave: SimpleGuide;
  fridge: SimpleGuide;
}

export interface TvGuide extends SimpleGuide {
  tab: string;
}

export const KITCHEN: Record<Language, KitchenGuide> = {
  es: {
    tab: 'Cocina',
    hob: {
      title: 'Vitrocerámica',
      model: 'Placa Teka de 2 zonas con mandos giratorios',
      alertTitle: 'El cristal quema aunque esté apagado',
      alert: 'Después de cocinar la zona sigue muy caliente durante un buen rato. No la toques ni dejes encima plásticos, papel o trapos.',
      stepsTitle: 'Cómo usarla',
      steps: [
        'Cada mando enciende una zona: el dibujo junto al mando indica si es la de delante o la de atrás.',
        'Gira el mando hacia la derecha: posiciones bajas (1–4) fuego suave, medias (5–8) cocinar, altas (9–12) hervir o freír.',
        'La luz roja junto al mando indica que esa zona está encendida.',
        'Al terminar, vuelve el mando a la posición de apagado (marca blanca hacia arriba).',
      ],
      tipsTitle: 'Consejos',
      tips: [
        'Usa ollas y sartenes de fondo plano y del tamaño de la zona.',
        'Para hervir agua más rápido, tapa la olla.',
        'No cortes ni arrastres cacharros sobre el cristal.',
        'Comprueba que los dos mandos quedan apagados al salir.',
      ],
    },
    microwave: {
      title: 'Microondas',
      model: 'Balay integrable, serie Cristal · 800 W con grill',
      alertTitle: 'La puerta se abre con un botón',
      alert: 'No tiene tirador: toca la tecla de abajo del todo, la que tiene el dibujo de la puerta (▭), y se abre sola.',
      stepsTitle: 'Calentar en 4 pasos',
      steps: [
        'Pon la comida en un recipiente apto para microondas y cierra la puerta.',
        'Toca una potencia: 90 W mantener caliente · 180 W descongelar · 360 W fundir · 600 W calentar comida · 800 W líquidos y calentar rápido.',
        'Desliza el dedo por la barra (− +) para elegir el tiempo.',
        'Pulsa ▶ para empezar. Para pausar abre la puerta o pulsa ‖■; para cancelar, pulsa ‖■ dos veces.',
      ],
      tipsTitle: 'Otras teclas y consejos',
      tips: [
        'Grill: la tecla con el dibujo de la resistencia (segunda fila). Pulsa grill, elige el tiempo y pulsa ▶.',
        'Programas automáticos (🍽) y peso (kg): descongelar carne, pollo o pan y cocer arroz, patatas o verduras.',
        'Nada metálico, papel de aluminio ni huevos con cáscara.',
        'Remueve los líquidos antes de beberlos: pueden quemar por dentro aunque la taza esté tibia.',
      ],
    },
    fridge: {
      title: 'Frigorífico',
      model: 'Rommer de dos puertas · congelador arriba',
      stepsTitle: 'Cómo funciona',
      steps: [
        'Puerta de arriba: congelador (hielo, helados y productos congelados).',
        'Puerta de abajo: frigorífico.',
        'La temperatura se regula con la rueda del termostato del interior. Ya está ajustada: no hace falta tocarla.',
      ],
      tipsTitle: 'Consejos',
      tips: [
        'Cierra bien las dos puertas; si quedan entreabiertas se forma hielo.',
        'Deja enfriar la comida antes de guardarla.',
        'No tapes la pared del fondo con los alimentos: el aire necesita circular.',
        'Si notas que no enfría, escríbenos por WhatsApp.',
      ],
    },
  },
  en: {
    tab: 'Kitchen',
    hob: {
      title: 'Ceramic hob',
      model: 'Teka 2-zone hob with rotary knobs',
      alertTitle: 'The glass stays hot after switching off',
      alert: 'After cooking, the zone stays very hot for quite a while. Do not touch it or leave plastic, paper or cloths on it.',
      stepsTitle: 'How to use it',
      steps: [
        'Each knob controls one zone: the symbol next to the knob shows whether it is the front or the rear one.',
        'Turn the knob clockwise: low settings (1–4) for gentle heat, medium (5–8) for cooking, high (9–12) for boiling or frying.',
        'The red light next to the knob shows that zone is on.',
        'When you finish, turn the knob back to the off position (white mark at the top).',
      ],
      tipsTitle: 'Tips',
      tips: [
        'Use flat-bottomed pans the same size as the zone.',
        'Cover the pot to boil water faster.',
        'Do not cut on the glass or drag pans across it.',
        'Make sure both knobs are off when you leave.',
      ],
    },
    microwave: {
      title: 'Microwave',
      model: 'Balay built-in, Cristal series · 800 W with grill',
      alertTitle: 'The door opens with a button',
      alert: 'There is no handle: touch the key at the very bottom, the one with the door symbol (▭), and it opens by itself.',
      stepsTitle: 'Heating in 4 steps',
      steps: [
        'Put the food in a microwave-safe container and close the door.',
        'Touch a power level: 90 W keep warm · 180 W defrost · 360 W melt · 600 W reheat food · 800 W liquids and fast heating.',
        'Slide your finger along the bar (− +) to set the time.',
        'Press ▶ to start. To pause, open the door or press ‖■; to cancel, press ‖■ twice.',
      ],
      tipsTitle: 'Other keys and tips',
      tips: [
        'Grill: the key with the heating-element symbol (second row). Press grill, set the time and press ▶.',
        'Automatic programmes (🍽) and weight (kg): defrost meat, chicken or bread and cook rice, potatoes or vegetables.',
        'No metal, aluminium foil or eggs in their shell.',
        'Stir liquids before drinking: they can be scalding inside even if the cup feels warm.',
      ],
    },
    fridge: {
      title: 'Fridge',
      model: 'Rommer two-door · freezer on top',
      stepsTitle: 'How it works',
      steps: [
        'Top door: freezer (ice, ice cream and frozen food).',
        'Bottom door: fridge.',
        'The temperature is set with the thermostat dial inside. It is already adjusted: no need to touch it.',
      ],
      tipsTitle: 'Tips',
      tips: [
        'Close both doors firmly; if left ajar, ice builds up.',
        'Let food cool down before putting it away.',
        'Do not push food against the back wall: air needs to circulate.',
        'If it does not seem to be cooling, message us on WhatsApp.',
      ],
    },
  },
  fr: {
    tab: 'Cuisine',
    hob: {
      title: 'Plaque vitrocéramique',
      model: 'Plaque Teka 2 zones à boutons rotatifs',
      alertTitle: 'Le verre brûle même éteint',
      alert: 'Après la cuisson, la zone reste très chaude un bon moment. Ne la touchez pas et n’y posez ni plastique, ni papier, ni torchon.',
      stepsTitle: 'Utilisation',
      steps: [
        'Chaque bouton commande une zone : le symbole à côté indique s’il s’agit de celle de devant ou de derrière.',
        'Tournez le bouton vers la droite : positions basses (1–4) feu doux, moyennes (5–8) cuisson, hautes (9–12) ébullition ou friture.',
        'Le voyant rouge à côté du bouton indique que la zone est allumée.',
        'À la fin, remettez le bouton sur arrêt (repère blanc en haut).',
      ],
      tipsTitle: 'Conseils',
      tips: [
        'Utilisez des casseroles à fond plat de la taille de la zone.',
        'Couvrez la casserole pour faire bouillir l’eau plus vite.',
        'Ne coupez pas sur le verre et n’y traînez pas les casseroles.',
        'Vérifiez que les deux boutons sont éteints en partant.',
      ],
    },
    microwave: {
      title: 'Micro-ondes',
      model: 'Balay encastrable, série Cristal · 800 W avec gril',
      alertTitle: 'La porte s’ouvre avec une touche',
      alert: 'Il n’y a pas de poignée : touchez la touche tout en bas, avec le symbole de porte (▭), et elle s’ouvre seule.',
      stepsTitle: 'Réchauffer en 4 étapes',
      steps: [
        'Mettez l’aliment dans un récipient adapté au micro-ondes et fermez la porte.',
        'Touchez une puissance : 90 W maintien au chaud · 180 W décongélation · 360 W faire fondre · 600 W réchauffer · 800 W liquides et chauffe rapide.',
        'Faites glisser le doigt sur la barre (− +) pour régler le temps.',
        'Appuyez sur ▶ pour démarrer. Pause : ouvrez la porte ou appuyez sur ‖■ ; annuler : appuyez deux fois sur ‖■.',
      ],
      tipsTitle: 'Autres touches et conseils',
      tips: [
        'Gril : la touche avec le symbole de la résistance (deuxième rangée). Appuyez sur gril, réglez le temps et appuyez sur ▶.',
        'Programmes automatiques (🍽) et poids (kg) : décongeler viande, poulet ou pain et cuire riz, pommes de terre ou légumes.',
        'Pas de métal, de papier aluminium ni d’œufs dans leur coquille.',
        'Remuez les liquides avant de boire : ils peuvent être brûlants même si la tasse est tiède.',
      ],
    },
    fridge: {
      title: 'Réfrigérateur',
      model: 'Rommer deux portes · congélateur en haut',
      stepsTitle: 'Fonctionnement',
      steps: [
        'Porte du haut : congélateur (glaçons, glaces et surgelés).',
        'Porte du bas : réfrigérateur.',
        'La température se règle avec la molette du thermostat à l’intérieur. Elle est déjà réglée : inutile d’y toucher.',
      ],
      tipsTitle: 'Conseils',
      tips: [
        'Fermez bien les deux portes ; entrouvertes, du givre se forme.',
        'Laissez refroidir les plats avant de les ranger.',
        'Ne collez pas les aliments contre la paroi du fond : l’air doit circuler.',
        'S’il ne refroidit pas, écrivez-nous sur WhatsApp.',
      ],
    },
  },
  de: {
    tab: 'Küche',
    hob: {
      title: 'Glaskeramik-Kochfeld',
      model: 'Teka-Kochfeld mit 2 Zonen und Drehknöpfen',
      alertTitle: 'Das Glas ist auch ausgeschaltet heiß',
      alert: 'Nach dem Kochen bleibt die Zone noch lange sehr heiß. Nicht berühren und keine Kunststoffe, Papier oder Tücher darauf legen.',
      stepsTitle: 'Bedienung',
      steps: [
        'Jeder Knopf steuert eine Zone: Das Symbol neben dem Knopf zeigt, ob es die vordere oder die hintere ist.',
        'Knopf nach rechts drehen: niedrige Stufen (1–4) sanfte Hitze, mittlere (5–8) Kochen, hohe (9–12) Aufkochen oder Braten.',
        'Die rote Lampe neben dem Knopf zeigt, dass die Zone eingeschaltet ist.',
        'Zum Schluss den Knopf auf Aus stellen (weiße Markierung oben).',
      ],
      tipsTitle: 'Tipps',
      tips: [
        'Töpfe und Pfannen mit flachem Boden in Zonengröße verwenden.',
        'Mit Deckel kocht Wasser schneller.',
        'Nicht auf dem Glas schneiden und kein Kochgeschirr darüber schieben.',
        'Beim Verlassen prüfen, dass beide Knöpfe aus sind.',
      ],
    },
    microwave: {
      title: 'Mikrowelle',
      model: 'Balay-Einbaugerät, Serie Cristal · 800 W mit Grill',
      alertTitle: 'Die Tür öffnet per Taste',
      alert: 'Es gibt keinen Griff: Die unterste Taste mit dem Tür-Symbol (▭) berühren, dann öffnet sie sich von selbst.',
      stepsTitle: 'Erwärmen in 4 Schritten',
      steps: [
        'Speisen in ein mikrowellengeeignetes Gefäß geben und Tür schließen.',
        'Leistung antippen: 90 W warmhalten · 180 W auftauen · 360 W schmelzen · 600 W Speisen erwärmen · 800 W Flüssigkeiten und schnelles Erhitzen.',
        'Mit dem Finger über die Leiste (− +) streichen, um die Zeit einzustellen.',
        '▶ drücken zum Starten. Pause: Tür öffnen oder ‖■ drücken; Abbrechen: ‖■ zweimal drücken.',
      ],
      tipsTitle: 'Weitere Tasten und Tipps',
      tips: [
        'Grill: die Taste mit dem Heizstab-Symbol (zweite Reihe). Grill drücken, Zeit einstellen, ▶ drücken.',
        'Automatikprogramme (🍽) und Gewicht (kg): Fleisch, Hähnchen oder Brot auftauen sowie Reis, Kartoffeln oder Gemüse garen.',
        'Kein Metall, keine Alufolie und keine Eier in der Schale.',
        'Flüssigkeiten vor dem Trinken umrühren: Sie können innen kochend heiß sein, auch wenn die Tasse nur lauwarm ist.',
      ],
    },
    fridge: {
      title: 'Kühlschrank',
      model: 'Rommer mit zwei Türen · Gefrierfach oben',
      stepsTitle: 'So funktioniert er',
      steps: [
        'Obere Tür: Gefrierfach (Eis, Speiseeis und Tiefkühlware).',
        'Untere Tür: Kühlschrank.',
        'Die Temperatur wird mit dem Thermostatrad im Inneren eingestellt. Sie ist bereits eingestellt: bitte nicht verändern.',
      ],
      tipsTitle: 'Tipps',
      tips: [
        'Beide Türen gut schließen; bleiben sie offen, bildet sich Eis.',
        'Speisen abkühlen lassen, bevor sie hineinkommen.',
        'Lebensmittel nicht an die Rückwand drücken: Die Luft muss zirkulieren.',
        'Kühlt er nicht, schreiben Sie uns per WhatsApp.',
      ],
    },
  },
  it: {
    tab: 'Cucina',
    hob: {
      title: 'Piano in vetroceramica',
      model: 'Piano Teka a 2 zone con manopole',
      alertTitle: 'Il vetro scotta anche da spento',
      alert: 'Dopo la cottura la zona resta molto calda a lungo. Non toccarla e non appoggiarci plastica, carta o strofinacci.',
      stepsTitle: 'Come usarlo',
      steps: [
        'Ogni manopola accende una zona: il simbolo accanto indica se è quella davanti o quella dietro.',
        'Gira la manopola verso destra: posizioni basse (1–4) fuoco dolce, medie (5–8) cottura, alte (9–12) bollire o friggere.',
        'La spia rossa accanto alla manopola indica che la zona è accesa.',
        'Alla fine riporta la manopola su spento (segno bianco in alto).',
      ],
      tipsTitle: 'Consigli',
      tips: [
        'Usa pentole a fondo piatto della misura della zona.',
        'Copri la pentola per far bollire l’acqua più in fretta.',
        'Non tagliare sul vetro e non trascinarci le pentole.',
        'Controlla che entrambe le manopole siano spente quando esci.',
      ],
    },
    microwave: {
      title: 'Microonde',
      model: 'Balay da incasso, serie Cristal · 800 W con grill',
      alertTitle: 'Lo sportello si apre con un tasto',
      alert: 'Non c’è maniglia: tocca il tasto più in basso, quello con il simbolo dello sportello (▭), e si apre da solo.',
      stepsTitle: 'Scaldare in 4 passi',
      steps: [
        'Metti il cibo in un contenitore adatto al microonde e chiudi lo sportello.',
        'Tocca una potenza: 90 W tenere in caldo · 180 W scongelare · 360 W sciogliere · 600 W riscaldare · 800 W liquidi e riscaldamento rapido.',
        'Fai scorrere il dito sulla barra (− +) per impostare il tempo.',
        'Premi ▶ per avviare. Pausa: apri lo sportello o premi ‖■; annullare: premi due volte ‖■.',
      ],
      tipsTitle: 'Altri tasti e consigli',
      tips: [
        'Grill: il tasto con il simbolo della resistenza (seconda fila). Premi grill, imposta il tempo e premi ▶.',
        'Programmi automatici (🍽) e peso (kg): scongelare carne, pollo o pane e cuocere riso, patate o verdure.',
        'Niente metallo, carta stagnola o uova con il guscio.',
        'Mescola i liquidi prima di berli: possono scottare dentro anche se la tazza è tiepida.',
      ],
    },
    fridge: {
      title: 'Frigorifero',
      model: 'Rommer a due porte · congelatore in alto',
      stepsTitle: 'Come funziona',
      steps: [
        'Porta in alto: congelatore (ghiaccio, gelati e surgelati).',
        'Porta in basso: frigorifero.',
        'La temperatura si regola con la rotella del termostato all’interno. È già impostata: non serve toccarla.',
      ],
      tipsTitle: 'Consigli',
      tips: [
        'Chiudi bene entrambe le porte; se restano socchiuse si forma ghiaccio.',
        'Lascia raffreddare il cibo prima di riporlo.',
        'Non appoggiare il cibo contro la parete di fondo: l’aria deve circolare.',
        'Se non raffredda, scrivici su WhatsApp.',
      ],
    },
  },
  zh: {
    tab: '厨房',
    hob: {
      title: '电陶炉',
      model: 'Teka 双灶电陶炉（旋钮式）',
      alertTitle: '关火后玻璃面板仍然很烫',
      alert: '烹饪结束后，灶面在较长时间内仍然很烫。请勿触摸，也不要在上面放塑料、纸张或抹布。',
      stepsTitle: '使用方法',
      steps: [
        '每个旋钮控制一个灶眼：旋钮旁的图标表示是前面还是后面的灶眼。',
        '向右（顺时针）旋转：低档（1–4）小火，中档（5–8）烹饪，高档（9–12）烧开或煎炸。',
        '旋钮旁的红灯亮起表示该灶眼正在工作。',
        '用完后把旋钮转回关闭位置（白色标记朝上）。',
      ],
      tipsTitle: '小贴士',
      tips: ['请使用平底、尺寸与灶眼相当的锅具。', '盖上锅盖烧水更快。', '不要在玻璃面上切东西或拖动锅具。', '离开时请确认两个旋钮都已关闭。'],
    },
    microwave: {
      title: '微波炉',
      model: 'Balay 嵌入式，Cristal 系列 · 800 W 带烧烤',
      alertTitle: '炉门用按键打开',
      alert: '炉门没有把手：轻触最下方带门形图标（▭）的按键，门会自动打开。',
      stepsTitle: '四步加热',
      steps: [
        '把食物放入可用于微波炉的容器中，关好炉门。',
        '选择功率：90 W 保温 · 180 W 解冻 · 360 W 融化 · 600 W 加热饭菜 · 800 W 液体和快速加热。',
        '用手指在滑条（− +）上滑动设定时间。',
        '按 ▶ 开始。暂停：打开炉门或按 ‖■；取消：按两次 ‖■。',
      ],
      tipsTitle: '其他按键和小贴士',
      tips: [
        '烧烤：第二排带加热管图标的按键。按烧烤键，设定时间，再按 ▶。',
        '自动程序（🍽）和重量（kg）：解冻肉类、鸡肉或面包，以及煮米饭、土豆或蔬菜。',
        '请勿放入金属、锡纸或带壳鸡蛋。',
        '饮用前请搅拌液体：杯子摸着温热，里面可能仍然很烫。',
      ],
    },
    fridge: {
      title: '冰箱',
      model: 'Rommer 双门冰箱 · 冷冻室在上',
      stepsTitle: '使用说明',
      steps: ['上门：冷冻室（冰块、冰淇淋和冷冻食品）。', '下门：冷藏室。', '温度由内部的温控旋钮调节，已经设置好，无需调整。'],
      tipsTitle: '小贴士',
      tips: ['请关紧两扇门，门没关严会结冰。', '热食请放凉后再放入。', '食物不要紧贴后壁，需要留出空气流通的空间。', '如果感觉不制冷，请通过 WhatsApp 联系我们。'],
    },
  },
  pl: {
    tab: 'Kuchnia',
    hob: {
      title: 'Płyta ceramiczna',
      model: 'Płyta Teka z 2 polami i pokrętłami',
      alertTitle: 'Szkło pozostaje gorące po wyłączeniu',
      alert: 'Po gotowaniu pole jeszcze długo pozostaje bardzo gorące. Nie dotykaj go i nie kładź na nim plastiku, papieru ani ściereczek.',
      stepsTitle: 'Jak używać',
      steps: [
        'Każde pokrętło steruje jednym polem: symbol obok pokrętła pokazuje, czy to pole przednie, czy tylne.',
        'Przekręć pokrętło zgodnie z ruchem wskazówek zegara: niskie stopnie (1–4) do delikatnego grzania, średnie (5–8) do gotowania, wysokie (9–12) do zagotowania lub smażenia.',
        'Czerwona lampka obok pokrętła oznacza, że pole jest włączone.',
        'Po zakończeniu przekręć pokrętło z powrotem do pozycji wyłączonej (biały znak u góry).',
      ],
      tipsTitle: 'Wskazówki',
      tips: [
        'Używaj garnków z płaskim dnem tej samej wielkości co pole.',
        'Przykryj garnek, by woda zagotowała się szybciej.',
        'Nie krój na szkle i nie przesuwaj po nim garnków.',
        'Wychodząc, upewnij się, że oba pokrętła są wyłączone.',
      ],
    },
    microwave: {
      title: 'Mikrofalówka',
      model: 'Do zabudowy Balay, seria Cristal · 800 W z grillem',
      alertTitle: 'Drzwiczki otwiera się przyciskiem',
      alert: 'Nie ma uchwytu: dotknij klawisza na samym dole, tego z symbolem drzwiczek (▭), a otworzą się same.',
      stepsTitle: 'Podgrzewanie w 4 krokach',
      steps: [
        'Włóż jedzenie do naczynia do mikrofalówki i zamknij drzwiczki.',
        'Dotknij poziomu mocy: 90 W utrzymanie ciepła · 180 W rozmrażanie · 360 W topienie · 600 W odgrzewanie · 800 W płyny i szybkie grzanie.',
        'Przesuń palcem po pasku (− +), by ustawić czas.',
        'Naciśnij ▶, aby uruchomić. Aby wstrzymać, otwórz drzwiczki lub naciśnij ‖■; aby anulować, naciśnij ‖■ dwa razy.',
      ],
      tipsTitle: 'Inne przyciski i wskazówki',
      tips: [
        'Grill: przycisk z symbolem grzałki (drugi rząd). Naciśnij grill, ustaw czas i naciśnij ▶.',
        'Programy automatyczne (🍽) i waga (kg): rozmrażanie mięsa, kurczaka lub chleba oraz gotowanie ryżu, ziemniaków lub warzyw.',
        'Bez metalu, folii aluminiowej i jajek w skorupce.',
        'Zamieszaj płyny przed piciem: w środku mogą parzyć, nawet jeśli kubek jest tylko ciepły.',
      ],
    },
    fridge: {
      title: 'Lodówka',
      model: 'Rommer dwudrzwiowa · zamrażarka na górze',
      stepsTitle: 'Jak działa',
      steps: [
        'Górne drzwi: zamrażarka (lód, lody i mrożonki).',
        'Dolne drzwi: lodówka.',
        'Temperaturę ustawia się pokrętłem termostatu w środku. Jest już wyregulowana: nie trzeba jej ruszać.',
      ],
      tipsTitle: 'Wskazówki',
      tips: [
        'Domykaj dobrze oboje drzwi; jeśli zostaną uchylone, narasta lód.',
        'Przed włożeniem jedzenia pozwól mu ostygnąć.',
        'Nie dociskaj jedzenia do tylnej ścianki: powietrze musi krążyć.',
        'Jeśli wydaje się, że nie chłodzi, napisz do nas na WhatsAppie.',
      ],
    },
  },
  pt: {
    tab: 'Cozinha',
    hob: {
      title: 'Placa vitrocerâmica',
      model: 'Placa Teka de 2 zonas com botões giratórios',
      alertTitle: 'O vidro continua quente depois de desligar',
      alert: 'Depois de cozinhar, a zona fica muito quente durante bastante tempo. Não toque nem deixe plástico, papel ou panos em cima.',
      stepsTitle: 'Como usar',
      steps: [
        'Cada botão controla uma zona: o símbolo ao lado do botão indica se é a da frente ou a de trás.',
        'Gire o botão no sentido dos ponteiros do relógio: níveis baixos (1–4) para calor suave, médios (5–8) para cozinhar, altos (9–12) para ferver ou fritar.',
        'A luz vermelha ao lado do botão indica que essa zona está ligada.',
        'Ao terminar, volte a girar o botão para a posição de desligado (marca branca em cima).',
      ],
      tipsTitle: 'Dicas',
      tips: [
        'Use panelas de fundo plano do mesmo tamanho da zona.',
        'Tampe a panela para a água ferver mais depressa.',
        'Não corte sobre o vidro nem arraste as panelas.',
        'Confirme que os dois botões ficam desligados ao sair.',
      ],
    },
    microwave: {
      title: 'Micro-ondas',
      model: 'Balay de encastrar, série Cristal · 800 W com grill',
      alertTitle: 'A porta abre-se com um botão',
      alert: 'Não tem puxador: toque na tecla lá embaixo, a do símbolo da porta (▭), e ela abre sozinha.',
      stepsTitle: 'Aquecer em 4 passos',
      steps: [
        'Coloque a comida num recipiente próprio para micro-ondas e feche a porta.',
        'Toque num nível de potência: 90 W manter quente · 180 W descongelar · 360 W derreter · 600 W reaquecer comida · 800 W líquidos e aquecimento rápido.',
        'Deslize o dedo pela barra (− +) para definir o tempo.',
        'Pressione ▶ para começar. Para pausar, abra a porta ou pressione ‖■; para cancelar, pressione ‖■ duas vezes.',
      ],
      tipsTitle: 'Outras teclas e dicas',
      tips: [
        'Grill: a tecla com o símbolo da resistência (segunda fila). Pressione grill, defina o tempo e pressione ▶.',
        'Programas automáticos (🍽) e peso (kg): descongelar carne, frango ou pão e cozinhar arroz, batatas ou legumes.',
        'Nada de metal, papel-alumínio ou ovos com casca.',
        'Mexa os líquidos antes de beber: podem estar escaldantes por dentro mesmo que a xícara pareça morna.',
      ],
    },
    fridge: {
      title: 'Geladeira',
      model: 'Rommer de duas portas · congelador em cima',
      stepsTitle: 'Como funciona',
      steps: [
        'Porta de cima: congelador (gelo, sorvete e congelados).',
        'Porta de baixo: geladeira.',
        'A temperatura regula-se com o botão do termostato no interior. Já está ajustada: não é preciso mexer.',
      ],
      tipsTitle: 'Dicas',
      tips: [
        'Feche bem as duas portas; se ficarem entreabertas, forma-se gelo.',
        'Deixe a comida arrefecer antes de guardá-la.',
        'Não encoste a comida à parede do fundo: o ar precisa circular.',
        'Se parecer que não está gelando, escreva-nos pelo WhatsApp.',
      ],
    },
  },
};

export const TV: Record<Language, TvGuide> = {
  es: {
    tab: 'Televisión',
    title: 'Televisión',
    model: 'Televisor Philips',
    stepsTitle: 'Uso básico',
    steps: [
      'Enciende con el botón ⏻ del mando (o el botón situado bajo el logo Philips).',
      'Cambia de canal con P+ / P− o con los números; el volumen con + / −.',
      'Pulsa OK para ver la lista de canales.',
      'Si aparece «Sin señal» o una entrada HDMI, pulsa SOURCES (fuentes) en el mando y elige «TV» / «Ver TV».',
    ],
    tipsTitle: 'Bueno saber',
    tips: [
      'Los botones de colores abren servicios de la cadena (por ejemplo, el verde de RTVE para lengua de signos). Para salir, pulsa BACK o EXIT.',
      'Por favor, no resintonices ni borres canales: si algo no se ve, escríbenos por WhatsApp.',
      'Si usas apps con tu cuenta (Netflix, YouTube…), cierra la sesión antes de marcharte.',
    ],
  },
  en: {
    tab: 'TV',
    title: 'Television',
    model: 'Philips TV',
    stepsTitle: 'Basic use',
    steps: [
      'Switch on with the ⏻ button on the remote (or the button under the Philips logo).',
      'Change channel with P+ / P− or the number keys; volume with + / −.',
      'Press OK to see the channel list.',
      'If “No signal” or an HDMI input appears, press SOURCES on the remote and choose “TV” / “Watch TV”.',
    ],
    tipsTitle: 'Good to know',
    tips: [
      'The coloured buttons open the broadcaster’s services (e.g. green on RTVE for sign language). Press BACK or EXIT to leave.',
      'Please do not retune or delete channels: if something does not work, message us on WhatsApp.',
      'If you use apps with your own account (Netflix, YouTube…), sign out before you leave.',
    ],
  },
  fr: {
    tab: 'Télé',
    title: 'Télévision',
    model: 'Téléviseur Philips',
    stepsTitle: 'Utilisation de base',
    steps: [
      'Allumez avec la touche ⏻ de la télécommande (ou le bouton sous le logo Philips).',
      'Changez de chaîne avec P+ / P− ou les chiffres ; le volume avec + / −.',
      'Appuyez sur OK pour voir la liste des chaînes.',
      'Si « Aucun signal » ou une entrée HDMI s’affiche, appuyez sur SOURCES et choisissez « TV » / « Regarder la TV ».',
    ],
    tipsTitle: 'Bon à savoir',
    tips: [
      'Les touches de couleur ouvrent les services de la chaîne (par ex. le vert de RTVE pour la langue des signes). Pour sortir : BACK ou EXIT.',
      'Merci de ne pas relancer la recherche ni supprimer de chaînes : en cas de souci, écrivez-nous sur WhatsApp.',
      'Si vous utilisez des applis avec votre compte (Netflix, YouTube…), déconnectez-vous avant de partir.',
    ],
  },
  de: {
    tab: 'TV',
    title: 'Fernseher',
    model: 'Philips-Fernseher',
    stepsTitle: 'Grundbedienung',
    steps: [
      'Mit der Taste ⏻ auf der Fernbedienung einschalten (oder mit der Taste unter dem Philips-Logo).',
      'Sender mit P+ / P− oder den Zifferntasten wechseln; Lautstärke mit + / −.',
      'OK drücken, um die Senderliste zu sehen.',
      'Erscheint „Kein Signal“ oder ein HDMI-Eingang, SOURCES drücken und „TV“ / „Fernsehen“ wählen.',
    ],
    tipsTitle: 'Gut zu wissen',
    tips: [
      'Die Farbtasten öffnen Dienste des Senders (z. B. Grün bei RTVE für Gebärdensprache). Mit BACK oder EXIT verlassen.',
      'Bitte keinen Sendersuchlauf starten und keine Sender löschen: Bei Problemen schreiben Sie uns per WhatsApp.',
      'Wenn Sie Apps mit Ihrem Konto nutzen (Netflix, YouTube…), melden Sie sich vor der Abreise ab.',
    ],
  },
  it: {
    tab: 'TV',
    title: 'Televisione',
    model: 'Televisore Philips',
    stepsTitle: 'Uso di base',
    steps: [
      'Accendi con il tasto ⏻ del telecomando (o il tasto sotto il logo Philips).',
      'Cambia canale con P+ / P− o con i numeri; il volume con + / −.',
      'Premi OK per vedere l’elenco dei canali.',
      'Se compare «Nessun segnale» o un ingresso HDMI, premi SOURCES e scegli «TV» / «Guarda TV».',
    ],
    tipsTitle: 'Utile sapere',
    tips: [
      'I tasti colorati aprono i servizi del canale (ad es. il verde di RTVE per la lingua dei segni). Per uscire premi BACK o EXIT.',
      'Per favore non risintonizzare né cancellare canali: se qualcosa non va, scrivici su WhatsApp.',
      'Se usi app con il tuo account (Netflix, YouTube…), esci dall’account prima di partire.',
    ],
  },
  zh: {
    tab: '电视',
    title: '电视',
    model: 'Philips（飞利浦）电视',
    stepsTitle: '基本使用',
    steps: [
      '按遥控器上的 ⏻ 键开机（或按 Philips 标志下方的按键）。',
      '用 P+ / P− 或数字键换台；用 + / − 调节音量。',
      '按 OK 查看频道列表。',
      '如果显示“无信号”或 HDMI 输入，请按遥控器上的 SOURCES 键并选择 “TV”/“观看电视”。',
    ],
    tipsTitle: '小贴士',
    tips: [
      '彩色按键会打开电视台的互动服务（例如 RTVE 的绿色键为手语播报）。按 BACK 或 EXIT 退出。',
      '请勿重新搜台或删除频道；如有问题请通过 WhatsApp 联系我们。',
      '如果用自己的账号登录了应用（Netflix、YouTube 等），离开前请退出登录。',
    ],
  },
  pl: {
    tab: 'TV',
    title: 'Telewizor',
    model: 'Telewizor Philips',
    stepsTitle: 'Podstawowa obsługa',
    steps: [
      'Włącz przyciskiem ⏻ na pilocie (lub przyciskiem pod logo Philips).',
      'Kanały zmieniasz P+ / P− lub klawiszami numerycznymi; głośność + / −.',
      'Naciśnij OK, by zobaczyć listę kanałów.',
      'Jeśli pojawi się „Brak sygnału” lub wejście HDMI, naciśnij SOURCES na pilocie i wybierz „TV” / „Oglądaj telewizję”.',
    ],
    tipsTitle: 'Dobrze wiedzieć',
    tips: [
      'Kolorowe przyciski otwierają usługi nadawcy (np. zielony w RTVE dla języka migowego). Naciśnij BACK lub EXIT, by wyjść.',
      'Prosimy nie strojić od nowa ani nie usuwać kanałów: jeśli coś nie działa, napisz do nas na WhatsAppie.',
      'Jeśli korzystasz z aplikacji na własnym koncie (Netflix, YouTube…), wyloguj się przed wyjazdem.',
    ],
  },
  pt: {
    tab: 'TV',
    title: 'Televisão',
    model: 'TV Philips',
    stepsTitle: 'Uso básico',
    steps: [
      'Ligue com o botão ⏻ do controle remoto (ou o botão debaixo do logótipo Philips).',
      'Mude de canal com P+ / P− ou com os números; o volume com + / −.',
      'Pressione OK para ver a lista de canais.',
      'Se aparecer “Sem sinal” ou uma entrada HDMI, pressione SOURCES no controle e escolha “TV” / “Ver TV”.',
    ],
    tipsTitle: 'Bom saber',
    tips: [
      'Os botões coloridos abrem os serviços da emissora (por ex., o verde na RTVE para língua de sinais). Pressione BACK ou EXIT para sair.',
      'Por favor, não ressintonize nem apague canais: se algo não funcionar, escreva-nos pelo WhatsApp.',
      'Se usar apps com a sua conta (Netflix, YouTube…), saia da conta antes de ir embora.',
    ],
  },
};
