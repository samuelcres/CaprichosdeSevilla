import type { Language } from '@/lib/i18n';

export interface Issue { id: string; title: string; steps: string[]; msg: string }

export interface StayHelpText {
  // Hora de llegada
  arrivalTitle: string; arrivalText: string; arrivalPick: string; arrivalSend: string;
  arrivalMsg: (t: string) => string;
  // Check-out
  checkoutTitle: string; checkoutIntro: string; checkoutList: string[];
  wasteTitle: string; wasteText: string; wasteMap: string; wasteTextQuevedo: string;
  lockTitle: string; lockButton: string; lockWheel: string; lockRouter: string; routerWhereIbarra: string;
  routerTab: string; routerWhen: string; routerHow: string[]; routerLink: string;
  lateCheckout: string; lateCheckoutMsg: string;
  // Extras
  extrasTitle: string; extrasText: string;
  extras: { id: string; label: string; msg: string }[];
  // Problemas
  issuesTitle: string; issuesIntro: string; stillWrong: string;
  issues: Issue[];
  // Portada «Hoy»
  hello: (name: string) => string;
  today: Record<'arrival' | 'during' | 'lastDay' | 'after', { title: string; text: string; cta: string }>;
}

export const STAY_HELP: Record<Language, StayHelpText> = {
  es: {
    arrivalTitle: "¿Ha cambiado tu hora de llegada?",
    arrivalText: "La hora de llegada ya nos la indicaste en el check-in online. Si ha cambiado, avísanos aquí de la nueva hora.",
    arrivalPick: 'Hora aproximada', arrivalSend: 'Enviar por WhatsApp',
    arrivalMsg: (t) => `Ha cambiado nuestra hora de llegada: llegaremos sobre las ${t}.`,
    checkoutTitle: 'Antes de salir',
    checkoutIntro: 'La salida es a las 11:00. Antes de irte:',
    checkoutList: ['Apaga el aire acondicionado y las luces.', 'Cierra las ventanas.', 'Saca la basura.', 'Revisa cargadores, armarios y la nevera.', 'Comprueba que la puerta queda bien cerrada.'],
    wasteTitle: '¿Dónde tiro la basura?', wasteText: 'En los contenedores soterrados negros de la foto, muy cerca del apartamento.', wasteMap: 'Ver en el mapa', wasteTextQuevedo: 'En los contenedores de la calle de estas fotos. Tienes dos puntos cerca del apartamento: usa el que te pille de camino.',
    lockTitle: 'La cerradura de la puerta', lockButton: 'Botón: el del centro de la cerradura. Púlsalo para abrir la puerta.', lockWheel: 'Rueda: solo en caso de urgencia (sin batería en el móvil o si el enlace no funciona). Gírala para abrir a mano o para echar el pestillo.', lockRouter: '¿El enlace del móvil no abre la cerradura? Reinicia el router.', routerWhereIbarra: 'El router está junto al sofá, en la repisa de abajo de la lámpara: es el aparato blanco que está de pie, señalado en la foto.',
    routerTab: 'Router', routerWhen: 'Reinícialo si el Wi-Fi no funciona o si el enlace del móvil no abre la cerradura.', routerHow: ['Apágalo o desenchúfalo.', 'Espera unos 10 segundos.', 'Vuelve a encenderlo y espera unos minutos: el Wi-Fi y el enlace de la puerta vuelven a funcionar.'], routerLink: 'Cómo reiniciar el router',
    lateCheckout: 'Pedir salida más tarde', lateCheckoutMsg: '¿Sería posible salir más tarde de las 11:00?',
    extrasTitle: '¿Necesitas algo más?', extrasText: 'Pídenoslo por WhatsApp y te decimos si es posible.',
    extras: [
      { id: 'early', label: 'Entrada antes de las 15:00', msg: '¿Sería posible entrar antes de las 15:00?' },
      { id: 'late', label: 'Salida después de las 11:00', msg: '¿Sería posible salir más tarde de las 11:00?' },
      { id: 'transfer', label: 'Traslado al aeropuerto', msg: 'Me gustaría reservar un traslado al aeropuerto.' },
    ],
    issuesTitle: '¿Algún problema?', issuesIntro: 'Prueba esto primero; casi siempre se soluciona en un minuto.',
    stillWrong: 'Sigue sin funcionar: escríbenos',
    issues: [
      { id: 'wifi', title: 'El Wi-Fi no funciona', steps: ['Comprueba que eliges la red de la app y copia la clave con el botón.', 'Desactiva y vuelve a activar el Wi-Fi del móvil.', 'Desenchufa el router 30 segundos y vuelve a enchufarlo.'], msg: 'El Wi-Fi no funciona.' },
      { id: 'door', title: 'La puerta no abre', steps: ['El enlace funciona desde las 15:00 del día de llegada.', 'Necesitas datos móviles: acércate a la puerta y recarga el enlace.', 'Pulsa el botón una sola vez y espera unos segundos.', 'Si sigue sin abrir, reinicia el router (apágalo y enciéndelo) y espera unos minutos.'], msg: 'La puerta no se abre con el enlace.' },
      { id: 'power', title: 'Se ha ido la luz', steps: ['Desenchufa el último aparato que encendiste.', 'Busca el cuadro eléctrico y sube el interruptor que haya bajado.'], msg: 'Se ha ido la luz en el apartamento.' },
      { id: 'ac', title: 'El aire o el agua caliente', steps: ['Aire: revisa en el mando que está en modo frío o calor (guía en Wi-Fi y Apartamento).', 'Agua caliente: deja correr el agua un minuto.'], msg: 'Tengo un problema con el aire o el agua caliente.' },
    ],
    hello: (n) => `¡Hola, ${n}!`,
    today: {
      arrival: { title: 'Hoy llegas', text: 'El enlace de la puerta funciona desde las 15:00.', cta: 'Ver check-in' },
      during: { title: '¿Qué hacemos hoy?', text: 'Dónde comer cerca, visitas y audioguías.', cta: 'Comer y visitar' },
      lastDay: { title: 'Hoy es tu salida', text: 'Salida a las 11:00. Consigna y lista de salida.', cta: 'Ver salida' },
      after: { title: 'Gracias por tu visita', text: 'Si te ha gustado, cuéntalo en Google.', cta: 'Dejar opinión' },
    },
  },
  en: {
    arrivalTitle: "Has your arrival time changed?",
    arrivalText: "You already told us your arrival time in the online check-in. If it has changed, let us know the new time here.",
    arrivalPick: 'Approximate time', arrivalSend: 'Send on WhatsApp',
    arrivalMsg: (t) => `Our arrival time has changed: we will arrive around ${t}.`,
    checkoutTitle: 'Before you leave',
    checkoutIntro: 'Check-out is at 11:00. Before you go:',
    checkoutList: ['Turn off the air conditioning and the lights.', 'Close the windows.', 'Take out the rubbish.', 'Check chargers, wardrobes and the fridge.', 'Make sure the door is properly closed.'],
    wasteTitle: 'Where do I take the rubbish?', wasteText: 'To the black underground bins in the photo, very close to the apartment.', wasteMap: 'See on the map', wasteTextQuevedo: 'In the street bins shown in these photos. There are two spots near the apartment: use whichever is on your way.',
    lockTitle: 'The door lock', lockButton: 'Button: the one in the middle of the lock. Press it to open the door.', lockWheel: 'Wheel: emergencies only (phone out of battery or the link not working). Turn it to open the door by hand or to lock it.', lockRouter: 'Phone link won’t open the lock? Restart the router.', routerWhereIbarra: 'The router is next to the sofa, on the lower shelf of the lamp: it’s the white box standing upright, marked in the photo.',
    routerTab: 'Router', routerWhen: 'Restart it if the Wi-Fi isn’t working or the phone link won’t open the lock.', routerHow: ['Switch it off or unplug it.', 'Wait about 10 seconds.', 'Switch it back on and wait a few minutes: the Wi-Fi and the door link will work again.'], routerLink: 'How to restart the router',
    lateCheckout: 'Ask for a late check-out', lateCheckoutMsg: 'Would it be possible to check out later than 11:00?',
    extrasTitle: 'Need anything else?', extrasText: 'Ask us on WhatsApp and we’ll tell you if it’s possible.',
    extras: [
      { id: 'early', label: 'Check-in before 15:00', msg: 'Would it be possible to check in before 15:00?' },
      { id: 'late', label: 'Check-out after 11:00', msg: 'Would it be possible to check out later than 11:00?' },
      { id: 'transfer', label: 'Airport transfer', msg: 'I would like to book an airport transfer.' },
    ],
    issuesTitle: 'Any problem?', issuesIntro: 'Try this first; it’s usually fixed in a minute.',
    stillWrong: 'Still not working: message us',
    issues: [
      { id: 'wifi', title: 'The Wi-Fi isn’t working', steps: ['Make sure you pick the network shown in the app and copy the password with the button.', 'Turn your phone’s Wi-Fi off and on again.', 'Unplug the router for 30 seconds and plug it back in.'], msg: 'The Wi-Fi isn’t working.' },
      { id: 'door', title: 'The door won’t open', steps: ['The link works from 15:00 on your arrival day.', 'You need mobile data: stand by the door and reload the link.', 'Tap the button once and wait a few seconds.', 'If it still won’t open, restart the router (switch it off and on) and wait a few minutes.'], msg: 'The door won’t open with the link.' },
      { id: 'power', title: 'The power has gone off', steps: ['Unplug the last appliance you switched on.', 'Find the fuse box and switch the tripped switch back up.'], msg: 'The power has gone off in the apartment.' },
      { id: 'ac', title: 'Air conditioning or hot water', steps: ['Air: check the remote is set to cool or heat (guide in Wi-Fi & Apartment).', 'Hot water: let the tap run for a minute.'], msg: 'I have a problem with the air conditioning or the hot water.' },
    ],
    hello: (n) => `Hi, ${n}!`,
    today: {
      arrival: { title: 'You arrive today', text: 'The door link works from 15:00.', cta: 'See check-in' },
      during: { title: 'What shall we do today?', text: 'Where to eat nearby, sights and audio guides.', cta: 'Eat & visit' },
      lastDay: { title: 'Today you check out', text: 'Check-out at 11:00. Luggage storage and checklist.', cta: 'See check-out' },
      after: { title: 'Thank you for staying', text: 'If you enjoyed it, tell others on Google.', cta: 'Leave a review' },
    },
  },
  fr: {
    arrivalTitle: "Votre heure d’arrivée a changé ?",
    arrivalText: "Vous nous avez déjà indiqué votre heure d’arrivée lors de l’enregistrement en ligne. Si elle a changé, indiquez-nous ici la nouvelle heure.",
    arrivalPick: 'Heure approximative', arrivalSend: 'Envoyer sur WhatsApp',
    arrivalMsg: (t) => `Notre heure d’arrivée a changé : nous arriverons vers ${t}.`,
    checkoutTitle: 'Avant de partir',
    checkoutIntro: 'Le départ est à 11h00. Avant de partir :',
    checkoutList: ['Éteignez la climatisation et les lumières.', 'Fermez les fenêtres.', 'Sortez les poubelles.', 'Vérifiez chargeurs, placards et réfrigérateur.', 'Vérifiez que la porte est bien fermée.'],
    wasteTitle: 'Où jeter les poubelles ?', wasteText: 'Dans les conteneurs enterrés noirs de la photo, tout près de l’appartement.', wasteMap: 'Voir sur la carte', wasteTextQuevedo: 'Dans les conteneurs de rue de ces photos. Il y a deux points près de l’appartement : prenez celui qui est sur votre chemin.',
    lockTitle: 'La serrure de la porte', lockButton: 'Bouton : celui du milieu de la serrure. Appuyez pour ouvrir la porte.', lockWheel: 'Molette : uniquement en cas d’urgence (téléphone sans batterie ou lien qui ne marche pas). Tournez-la pour ouvrir à la main ou fermer le verrou.', lockRouter: 'Le lien du téléphone n’ouvre pas la serrure ? Redémarrez la box.', routerWhereIbarra: 'La box est à côté du canapé, sur l’étagère du bas du lampadaire : c’est l’appareil blanc posé debout, indiqué sur la photo.',
    routerTab: 'Box', routerWhen: 'Redémarrez-la si le Wi-Fi ne marche pas ou si le lien du téléphone n’ouvre pas la serrure.', routerHow: ['Éteignez-la ou débranchez-la.', 'Attendez environ 10 secondes.', 'Rallumez-la et attendez quelques minutes : le Wi-Fi et le lien de la porte refonctionnent.'], routerLink: 'Comment redémarrer la box',
    lateCheckout: 'Demander un départ tardif', lateCheckoutMsg: 'Serait-il possible de partir après 11h00 ?',
    extrasTitle: 'Besoin d’autre chose ?', extrasText: 'Demandez-le-nous sur WhatsApp et nous vous dirons si c’est possible.',
    extras: [
      { id: 'early', label: 'Arrivée avant 15h00', msg: 'Serait-il possible d’arriver avant 15h00 ?' },
      { id: 'late', label: 'Départ après 11h00', msg: 'Serait-il possible de partir après 11h00 ?' },
      { id: 'transfer', label: 'Transfert aéroport', msg: 'Je souhaiterais réserver un transfert vers l’aéroport.' },
    ],
    issuesTitle: 'Un problème ?', issuesIntro: 'Essayez d’abord ceci ; en général, c’est réglé en une minute.',
    stillWrong: 'Toujours pas : écrivez-nous',
    issues: [
      { id: 'wifi', title: 'Le Wi-Fi ne marche pas', steps: ['Choisissez le réseau indiqué dans l’app et copiez le mot de passe avec le bouton.', 'Désactivez puis réactivez le Wi-Fi du téléphone.', 'Débranchez la box 30 secondes puis rebranchez-la.'], msg: 'Le Wi-Fi ne marche pas.' },
      { id: 'door', title: 'La porte ne s’ouvre pas', steps: ['Le lien fonctionne à partir de 15h00 le jour d’arrivée.', 'Il faut des données mobiles : placez-vous devant la porte et rechargez le lien.', 'Appuyez une seule fois et attendez quelques secondes.', 'Si elle ne s’ouvre toujours pas, redémarrez la box (éteignez-la puis rallumez-la) et attendez quelques minutes.'], msg: 'La porte ne s’ouvre pas avec le lien.' },
      { id: 'power', title: 'Plus de courant', steps: ['Débranchez le dernier appareil allumé.', 'Trouvez le tableau électrique et remontez le disjoncteur qui a sauté.'], msg: 'Il n’y a plus de courant dans l’appartement.' },
      { id: 'ac', title: 'Climatisation ou eau chaude', steps: ['Clim : vérifiez sur la télécommande le mode froid ou chaud (guide dans Wi-Fi et Appartement).', 'Eau chaude : laissez couler l’eau une minute.'], msg: 'J’ai un problème avec la climatisation ou l’eau chaude.' },
    ],
    hello: (n) => `Bonjour ${n} !`,
    today: {
      arrival: { title: 'Vous arrivez aujourd’hui', text: 'Le lien de la porte fonctionne dès 15h00.', cta: 'Voir le check-in' },
      during: { title: 'On fait quoi aujourd’hui ?', text: 'Où manger près d’ici, visites et audioguides.', cta: 'Manger et visiter' },
      lastDay: { title: 'C’est votre départ', text: 'Départ à 11h00. Consigne et liste de départ.', cta: 'Voir le départ' },
      after: { title: 'Merci de votre visite', text: 'Si vous avez aimé, racontez-le sur Google.', cta: 'Laisser un avis' },
    },
  },
  de: {
    arrivalTitle: "Hat sich Ihre Ankunftszeit geändert?",
    arrivalText: "Ihre Ankunftszeit haben Sie uns schon beim Online-Check-in mitgeteilt. Falls sie sich geändert hat, sagen Sie uns hier die neue Uhrzeit.",
    arrivalPick: 'Ungefähre Uhrzeit', arrivalSend: 'Per WhatsApp senden',
    arrivalMsg: (t) => `Unsere Ankunftszeit hat sich geändert: Wir kommen gegen ${t} Uhr an.`,
    checkoutTitle: 'Vor der Abreise',
    checkoutIntro: 'Check-out ist um 11:00 Uhr. Bevor Sie gehen:',
    checkoutList: ['Klimaanlage und Licht ausschalten.', 'Fenster schließen.', 'Müll hinausbringen.', 'Ladegeräte, Schränke und Kühlschrank prüfen.', 'Prüfen, dass die Tür richtig geschlossen ist.'],
    wasteTitle: 'Wohin mit dem Müll?', wasteText: 'In die schwarzen Unterflurcontainer auf dem Foto, ganz in der Nähe der Wohnung.', wasteMap: 'Auf der Karte ansehen', wasteTextQuevedo: 'In die Straßencontainer auf diesen Fotos. Es gibt zwei Stellen nahe der Wohnung: Nehmen Sie die, die auf Ihrem Weg liegt.',
    lockTitle: 'Das Türschloss', lockButton: 'Taste: die in der Mitte des Schlosses. Drücken, um die Tür zu öffnen.', lockWheel: 'Drehknopf: nur im Notfall (Handy-Akku leer oder Link funktioniert nicht). Drehen, um die Tür von Hand zu öffnen oder zu verriegeln.', lockRouter: 'Öffnet der Link auf dem Handy das Schloss nicht? Starten Sie den Router neu.', routerWhereIbarra: 'Der Router steht neben dem Sofa auf der unteren Ablage der Stehlampe: das aufrecht stehende weiße Gerät, das auf dem Foto markiert ist.',
    routerTab: 'Router', routerWhen: 'Starten Sie ihn neu, wenn das WLAN nicht geht oder der Link auf dem Handy das Schloss nicht öffnet.', routerHow: ['Ausschalten oder ausstecken.', 'Etwa 10 Sekunden warten.', 'Wieder einschalten und ein paar Minuten warten: WLAN und Türlink funktionieren wieder.'], routerLink: 'Router neu starten',
    lateCheckout: 'Späten Check-out anfragen', lateCheckoutMsg: 'Wäre ein Check-out nach 11:00 Uhr möglich?',
    extrasTitle: 'Brauchen Sie noch etwas?', extrasText: 'Fragen Sie uns per WhatsApp, und wir sagen Ihnen, ob es möglich ist.',
    extras: [
      { id: 'early', label: 'Check-in vor 15:00 Uhr', msg: 'Wäre ein Check-in vor 15:00 Uhr möglich?' },
      { id: 'late', label: 'Check-out nach 11:00 Uhr', msg: 'Wäre ein Check-out nach 11:00 Uhr möglich?' },
      { id: 'transfer', label: 'Flughafentransfer', msg: 'Ich möchte einen Flughafentransfer buchen.' },
    ],
    issuesTitle: 'Ein Problem?', issuesIntro: 'Probieren Sie zuerst das; meist ist es in einer Minute gelöst.',
    stillWrong: 'Geht immer noch nicht: Schreiben Sie uns',
    issues: [
      { id: 'wifi', title: 'Das WLAN funktioniert nicht', steps: ['Wählen Sie das Netz aus der App und kopieren Sie das Passwort mit der Taste.', 'WLAN am Handy aus- und wieder einschalten.', 'Router 30 Sekunden vom Strom nehmen und wieder einstecken.'], msg: 'Das WLAN funktioniert nicht.' },
      { id: 'door', title: 'Die Tür öffnet nicht', steps: ['Der Link funktioniert ab 15:00 Uhr am Anreisetag.', 'Sie brauchen mobile Daten: Stellen Sie sich vor die Tür und laden Sie den Link neu.', 'Tippen Sie einmal auf die Taste und warten Sie ein paar Sekunden.', 'Öffnet sie immer noch nicht, starten Sie den Router neu (aus- und einschalten) und warten Sie ein paar Minuten.'], msg: 'Die Tür öffnet sich mit dem Link nicht.' },
      { id: 'power', title: 'Der Strom ist weg', steps: ['Ziehen Sie das zuletzt eingeschaltete Gerät aus der Steckdose.', 'Suchen Sie den Sicherungskasten und schalten Sie die ausgelöste Sicherung wieder ein.'], msg: 'In der Wohnung ist der Strom ausgefallen.' },
      { id: 'ac', title: 'Klimaanlage oder Warmwasser', steps: ['Klima: Prüfen Sie auf der Fernbedienung den Modus Kühlen oder Heizen (Anleitung unter WLAN & Wohnung).', 'Warmwasser: Lassen Sie das Wasser eine Minute laufen.'], msg: 'Ich habe ein Problem mit der Klimaanlage oder dem Warmwasser.' },
    ],
    hello: (n) => `Hallo ${n}!`,
    today: {
      arrival: { title: 'Heute kommen Sie an', text: 'Der Türlink funktioniert ab 15:00 Uhr.', cta: 'Zum Check-in' },
      during: { title: 'Was machen wir heute?', text: 'Essen in der Nähe, Sehenswürdigkeiten und Audioguides.', cta: 'Essen & Sehen' },
      lastDay: { title: 'Heute reisen Sie ab', text: 'Check-out um 11:00 Uhr. Gepäckaufbewahrung und Checkliste.', cta: 'Zur Abreise' },
      after: { title: 'Danke für Ihren Besuch', text: 'Hat es Ihnen gefallen? Erzählen Sie es auf Google.', cta: 'Bewertung schreiben' },
    },
  },
  it: {
    arrivalTitle: "È cambiato l’orario di arrivo?",
    arrivalText: "L’orario di arrivo ce l’hai già indicato nel check-in online. Se è cambiato, comunicaci qui il nuovo orario.",
    arrivalPick: 'Orario approssimativo', arrivalSend: 'Invia su WhatsApp',
    arrivalMsg: (t) => `Il nostro orario di arrivo è cambiato: arriveremo verso le ${t}.`,
    checkoutTitle: 'Prima di partire',
    checkoutIntro: 'Il check-out è alle 11:00. Prima di andare:',
    checkoutList: ['Spegni l’aria condizionata e le luci.', 'Chiudi le finestre.', 'Porta fuori la spazzatura.', 'Controlla caricabatterie, armadi e frigorifero.', 'Verifica che la porta sia ben chiusa.'],
    wasteTitle: 'Dove butto la spazzatura?', wasteText: 'Nei cassonetti interrati neri della foto, vicinissimi all’appartamento.', wasteMap: 'Vedi sulla mappa', wasteTextQuevedo: 'Nei cassonetti di strada di queste foto. Ci sono due punti vicino all’appartamento: usa quello che ti è di strada.',
    lockTitle: 'La serratura della porta', lockButton: 'Pulsante: quello al centro della serratura. Premilo per aprire la porta.', lockWheel: 'Rotella: solo in caso di emergenza (telefono scarico o link che non funziona). Girala per aprire a mano o chiudere il chiavistello.', lockRouter: 'Il link del telefono non apre la serratura? Riavvia il router.', routerWhereIbarra: 'Il router è accanto al divano, sul ripiano basso della lampada: è l’apparecchio bianco in piedi, indicato nella foto.',
    routerTab: 'Router', routerWhen: 'Riavvialo se il Wi-Fi non funziona o se il link del telefono non apre la serratura.', routerHow: ['Spegnilo o staccalo dalla presa.', 'Aspetta circa 10 secondi.', 'Riaccendilo e aspetta qualche minuto: il Wi-Fi e il link della porta tornano a funzionare.'], routerLink: 'Come riavviare il router',
    lateCheckout: 'Chiedi un check-out più tardi', lateCheckoutMsg: 'Sarebbe possibile lasciare l’appartamento dopo le 11:00?',
    extrasTitle: 'Ti serve altro?', extrasText: 'Chiedicelo su WhatsApp e ti diremo se è possibile.',
    extras: [
      { id: 'early', label: 'Check-in prima delle 15:00', msg: 'Sarebbe possibile entrare prima delle 15:00?' },
      { id: 'late', label: 'Check-out dopo le 11:00', msg: 'Sarebbe possibile lasciare l’appartamento dopo le 11:00?' },
      { id: 'transfer', label: 'Transfer per l’aeroporto', msg: 'Vorrei prenotare un transfer per l’aeroporto.' },
    ],
    issuesTitle: 'Qualche problema?', issuesIntro: 'Prova prima questo; di solito si risolve in un minuto.',
    stillWrong: 'Non funziona ancora: scrivici',
    issues: [
      { id: 'wifi', title: 'Il Wi-Fi non funziona', steps: ['Scegli la rete indicata nell’app e copia la password con il pulsante.', 'Disattiva e riattiva il Wi-Fi del telefono.', 'Stacca il router per 30 secondi e ricollegalo.'], msg: 'Il Wi-Fi non funziona.' },
      { id: 'door', title: 'La porta non si apre', steps: ['Il link funziona dalle 15:00 del giorno di arrivo.', 'Servono i dati mobili: mettiti davanti alla porta e ricarica il link.', 'Premi il pulsante una sola volta e attendi qualche secondo.', 'Se ancora non si apre, riavvia il router (spegnilo e riaccendilo) e aspetta qualche minuto.'], msg: 'La porta non si apre con il link.' },
      { id: 'power', title: 'È andata via la luce', steps: ['Stacca l’ultimo apparecchio che hai acceso.', 'Trova il quadro elettrico e rialza l’interruttore scattato.'], msg: 'È andata via la luce nell’appartamento.' },
      { id: 'ac', title: 'Aria condizionata o acqua calda', steps: ['Aria: controlla sul telecomando la modalità freddo o caldo (guida in Wi-Fi e Appartamento).', 'Acqua calda: lascia scorrere l’acqua per un minuto.'], msg: 'Ho un problema con l’aria condizionata o l’acqua calda.' },
    ],
    hello: (n) => `Ciao, ${n}!`,
    today: {
      arrival: { title: 'Oggi arrivi', text: 'Il link della porta funziona dalle 15:00.', cta: 'Vedi check-in' },
      during: { title: 'Cosa facciamo oggi?', text: 'Dove mangiare vicino, visite e audioguide.', cta: 'Mangiare e visitare' },
      lastDay: { title: 'Oggi è la tua partenza', text: 'Check-out alle 11:00. Deposito bagagli e lista.', cta: 'Vedi partenza' },
      after: { title: 'Grazie della visita', text: 'Se ti è piaciuto, raccontalo su Google.', cta: 'Lascia una recensione' },
    },
  },
  zh: {
    arrivalTitle: "到达时间有变化吗？",
    arrivalText: "您已在在线入住登记中告诉我们到达时间。如有变化，请在这里告诉我们新的时间。",
    arrivalPick: '大约时间', arrivalSend: '通过 WhatsApp 发送',
    arrivalMsg: (t) => `我们的到达时间有变：大约 ${t} 到达。`,
    checkoutTitle: '离开之前',
    checkoutIntro: '退房时间为 11:00。离开前请：',
    checkoutList: ['关闭空调和灯。', '关好窗户。', '把垃圾带出去。', '检查充电器、衣柜和冰箱。', '确认门已关好。'],
    wasteTitle: '垃圾扔在哪里？', wasteText: '扔到照片中的黑色地下垃圾桶，离公寓很近。', wasteMap: '在地图上查看', wasteTextQuevedo: '扔到照片中的街边垃圾桶。公寓附近有两个投放点，选顺路的即可。',
    lockTitle: '门锁', lockButton: '按钮：门锁中间的那个。按下即可开门。', lockWheel: '旋钮：仅限紧急情况（手机没电或链接无法使用）。转动可手动开门或反锁。', lockRouter: '手机链接打不开门锁？请重启路由器。', routerWhereIbarra: '路由器在沙发旁边、落地灯下层的置物板上：就是照片中标出的竖着放的白色设备。',
    routerTab: '路由器', routerWhen: '如果 Wi-Fi 无法使用，或手机链接打不开门锁，请重启路由器。', routerHow: ['关闭或拔下电源。', '等待约 10 秒。', '重新打开并等几分钟，Wi-Fi 和开门链接就会恢复。'], routerLink: '如何重启路由器',
    lateCheckout: '申请延迟退房', lateCheckoutMsg: '请问可以在 11:00 之后退房吗？',
    extrasTitle: '还需要什么吗？', extrasText: '通过 WhatsApp 告诉我们，我们会回复是否可行。',
    extras: [
      { id: 'early', label: '15:00 前入住', msg: '请问可以在 15:00 之前入住吗？' },
      { id: 'late', label: '11:00 后退房', msg: '请问可以在 11:00 之后退房吗？' },
      { id: 'transfer', label: '机场接送', msg: '我想预订机场接送。' },
    ],
    issuesTitle: '遇到问题？', issuesIntro: '请先试试以下方法，通常一分钟就能解决。',
    stillWrong: '仍然不行：联系我们',
    issues: [
      { id: 'wifi', title: 'Wi-Fi 无法使用', steps: ['确认选择的是应用中显示的网络，并用按钮复制密码。', '关闭手机 Wi-Fi 再重新打开。', '拔下路由器电源 30 秒后再插上。'], msg: 'Wi-Fi 无法使用。' },
      { id: 'door', title: '门打不开', steps: ['链接从入住当天 15:00 起可用。', '需要移动数据：站在门前并刷新链接。', '只按一次按钮，然后等几秒钟。', '如果仍打不开，请重启路由器（关掉再打开），等几分钟。'], msg: '用链接打不开门。' },
      { id: 'power', title: '停电了', steps: ['拔掉最后打开的电器。', '找到电闸箱，把跳闸的开关推回去。'], msg: '公寓停电了。' },
      { id: 'ac', title: '空调或热水', steps: ['空调：检查遥控器是否为制冷或制热模式（指南见 Wi-Fi 与公寓）。', '热水：让水流一分钟。'], msg: '空调或热水有问题。' },
    ],
    hello: (n) => `${n}，您好！`,
    today: {
      arrival: { title: '今天到达', text: '开门链接 15:00 起可用。', cta: '查看入住' },
      during: { title: '今天做什么？', text: '附近美食、景点和语音导览。', cta: '吃喝玩' },
      lastDay: { title: '今天退房', text: '11:00 退房。行李寄存和离开清单。', cta: '查看退房' },
      after: { title: '感谢您的入住', text: '如果您喜欢，请在 Google 上分享。', cta: '留下评价' },
    },
  },
  pl: {
    arrivalTitle: "Zmieniła się godzina przyjazdu?",
    arrivalText: "Godzinę przyjazdu podałeś już podczas odprawy online. Jeśli się zmieniła, podaj nam tutaj nową.",
    arrivalPick: 'Przybliżona godzina', arrivalSend: 'Wyślij na WhatsAppie',
    arrivalMsg: (t) => `Zmieniła się nasza godzina przyjazdu: przyjedziemy około ${t}.`,
    checkoutTitle: 'Zanim wyjedziesz',
    checkoutIntro: 'Wymeldowanie jest o 11:00. Przed wyjściem:',
    checkoutList: ['Wyłącz klimatyzację i światła.', 'Zamknij okna.', 'Wynieś śmieci.', 'Sprawdź ładowarki, szafy i lodówkę.', 'Upewnij się, że drzwi są dobrze zamknięte.'],
    wasteTitle: 'Gdzie wyrzucić śmieci?', wasteText: 'Do czarnych podziemnych pojemników ze zdjęcia, bardzo blisko apartamentu.', wasteMap: 'Zobacz na mapie', wasteTextQuevedo: 'Do pojemników na ulicy pokazanych na tych zdjęciach. Są dwa miejsca blisko apartamentu: użyj tego, które masz po drodze.',
    lockTitle: 'Zamek w drzwiach', lockButton: 'Przycisk: ten na środku zamka. Naciśnij go, by otworzyć drzwi.', lockWheel: 'Pokrętło: tylko w nagłych przypadkach (rozładowany telefon lub niedziałający link). Przekręć je, by otworzyć drzwi ręcznie lub je zamknąć na klucz.', lockRouter: 'Link w telefonie nie otwiera zamka? Zrestartuj router.', routerWhereIbarra: 'Router stoi obok kanapy, na dolnej półce lampy: to białe pudełko ustawione pionowo, zaznaczone na zdjęciu.',
    routerTab: 'Router', routerWhen: 'Zrestartuj go, jeśli Wi-Fi nie działa albo link w telefonie nie otwiera zamka.', routerHow: ['Wyłącz go lub odłącz od prądu.', 'Odczekaj ok. 10 sekund.', 'Włącz go ponownie i odczekaj kilka minut: Wi-Fi i link do drzwi znów zadziałają.'], routerLink: 'Jak zrestartować router',
    lateCheckout: 'Poproś o późniejsze wymeldowanie', lateCheckoutMsg: 'Czy byłoby możliwe wymeldowanie później niż o 11:00?',
    extrasTitle: 'Potrzebujesz czegoś jeszcze?', extrasText: 'Zapytaj nas na WhatsAppie, a powiemy, czy to możliwe.',
    extras: [
      { id: 'early', label: 'Zameldowanie przed 15:00', msg: 'Czy byłoby możliwe zameldowanie przed 15:00?' },
      { id: 'late', label: 'Wymeldowanie po 11:00', msg: 'Czy byłoby możliwe wymeldowanie później niż o 11:00?' },
      { id: 'transfer', label: 'Transfer z lotniska', msg: 'Chciałbym zarezerwować transfer z lotniska.' },
    ],
    issuesTitle: 'Jakiś problem?', issuesIntro: 'Najpierw spróbuj tego; zwykle wystarczy minuta.',
    stillWrong: 'Nadal nie działa? Napisz do nas',
    issues: [
      { id: 'wifi', title: 'Wi-Fi nie działa', steps: ['Upewnij się, że wybierasz sieć pokazaną w aplikacji, i skopiuj hasło przyciskiem.', 'Wyłącz i ponownie włącz Wi-Fi w telefonie.', 'Odłącz router od prądu na 30 sekund i podłącz ponownie.'], msg: 'Wi-Fi nie działa.' },
      { id: 'door', title: 'Drzwi się nie otwierają', steps: ['Link działa od 15:00 w dniu przyjazdu.', 'Potrzebujesz danych komórkowych: stań przy drzwiach i odśwież link.', 'Stuknij przycisk raz i odczekaj kilka sekund.', 'Jeśli nadal się nie otwierają, zrestartuj router (wyłącz i włącz) i odczekaj kilka minut.'], msg: 'Drzwi nie otwierają się przez link.' },
      { id: 'power', title: 'Nie ma prądu', steps: ['Odłącz ostatnie urządzenie, które włączyłeś.', 'Znajdź skrzynkę z bezpiecznikami i podnieś wyłącznik, który opadł.'], msg: 'W apartamencie nie ma prądu.' },
      { id: 'ac', title: 'Klimatyzacja lub ciepła woda', steps: ['Klimatyzacja: sprawdź, czy pilot jest ustawiony na chłodzenie lub grzanie (instrukcja w Wi-Fi i apartament).', 'Ciepła woda: odkręć kran i odczekaj minutę.'], msg: 'Mam problem z klimatyzacją lub ciepłą wodą.' },
    ],
    hello: (n) => `Cześć, ${n}!`,
    today: {
      arrival: { title: 'Przyjeżdżasz dziś', text: 'Link do drzwi działa od 15:00.', cta: 'Zobacz zameldowanie' },
      during: { title: 'Co dziś robimy?', text: 'Gdzie zjeść w pobliżu, zabytki i audioprzewodniki.', cta: 'Jedz i zwiedzaj' },
      lastDay: { title: 'Dziś się wymeldowujesz', text: 'Wymeldowanie o 11:00. Przechowalnia bagażu i lista kontrolna.', cta: 'Zobacz wymeldowanie' },
      after: { title: 'Dziękujemy za pobyt', text: 'Jeśli ci się podobało, napisz o tym innym w Google.', cta: 'Wystaw opinię' },
    },
  },
  pt: {
    arrivalTitle: "A sua hora de chegada mudou?",
    arrivalText: "Já nos indicou a hora de chegada no check-in online. Se mudou, diga-nos aqui a nova hora.",
    arrivalPick: 'Hora aproximada', arrivalSend: 'Enviar pelo WhatsApp',
    arrivalMsg: (t) => `A nossa hora de chegada mudou: vamos chegar por volta das ${t}.`,
    checkoutTitle: 'Antes de sair',
    checkoutIntro: 'O check-out é às 11:00. Antes de sair:',
    checkoutList: ['Desligue o ar-condicionado e as luzes.', 'Feche as janelas.', 'Leve o lixo.', 'Verifique carregadores, armários e a geladeira.', 'Confirme que a porta fica bem fechada.'],
    wasteTitle: 'Onde deixo o lixo?', wasteText: 'Nos contentores pretos subterrâneos da foto, muito perto do apartamento.', wasteMap: 'Ver no mapa', wasteTextQuevedo: 'Nos contentores da rua que aparecem nestas fotos. Há dois pontos perto do apartamento: use o que ficar no seu caminho.',
    lockTitle: 'A fechadura da porta', lockButton: 'Botão: o do meio da fechadura. Pressione-o para abrir a porta.', lockWheel: 'Roda: só para emergências (telefone sem bateria ou o link não funciona). Gire-a para abrir a porta à mão ou para trancá-la.', lockRouter: 'O link do telefone não abre a fechadura? Reinicie o roteador.', routerWhereIbarra: 'O roteador está ao lado do sofá, na prateleira de baixo do candeeiro: é a caixa branca em pé, marcada na foto.',
    routerTab: 'Roteador', routerWhen: 'Reinicie-o se o Wi-Fi não funcionar ou se o link do telefone não abrir a fechadura.', routerHow: ['Desligue-o ou tire-o da tomada.', 'Espere cerca de 10 segundos.', 'Ligue-o de novo e espere alguns minutos: o Wi-Fi e o link da porta voltam a funcionar.'], routerLink: 'Como reiniciar o roteador',
    lateCheckout: 'Pedir check-out mais tarde', lateCheckoutMsg: 'Seria possível fazer o check-out depois das 11:00?',
    extrasTitle: 'Precisa de mais alguma coisa?', extrasText: 'Pergunte-nos pelo WhatsApp e dizemos se é possível.',
    extras: [
      { id: 'early', label: 'Check-in antes das 15:00', msg: 'Seria possível fazer o check-in antes das 15:00?' },
      { id: 'late', label: 'Check-out depois das 11:00', msg: 'Seria possível fazer o check-out depois das 11:00?' },
      { id: 'transfer', label: 'Transfer do aeroporto', msg: 'Gostaria de reservar um transfer do aeroporto.' },
    ],
    issuesTitle: 'Algum problema?', issuesIntro: 'Tente isto primeiro; normalmente resolve-se num minuto.',
    stillWrong: 'Continua sem funcionar: escreva-nos',
    issues: [
      { id: 'wifi', title: 'O Wi-Fi não funciona', steps: ['Confirme que escolhe a rede que aparece no app e copie a senha com o botão.', 'Desligue e volte a ligar o Wi-Fi do telefone.', 'Tire o roteador da tomada por 30 segundos e volte a ligá-lo.'], msg: 'O Wi-Fi não funciona.' },
      { id: 'door', title: 'A porta não abre', steps: ['O link funciona a partir das 15:00 do dia da chegada.', 'Precisa de dados móveis: fique junto à porta e recarregue o link.', 'Toque no botão uma vez e espere alguns segundos.', 'Se continuar sem abrir, reinicie o roteador (desligue e ligue) e espere alguns minutos.'], msg: 'A porta não abre com o link.' },
      { id: 'power', title: 'A luz foi abaixo', steps: ['Desligue da tomada o último aparelho que ligou.', 'Encontre o quadro elétrico e suba o disjuntor que desarmou.'], msg: 'A luz foi abaixo no apartamento.' },
      { id: 'ac', title: 'Ar-condicionado ou água quente', steps: ['Ar: confirme que o controle está em frio ou calor (guia em Wi-Fi e apartamento).', 'Água quente: deixe a torneira correr um minuto.'], msg: 'Tenho um problema com o ar-condicionado ou com a água quente.' },
    ],
    hello: (n) => `Olá, ${n}!`,
    today: {
      arrival: { title: 'Chega hoje', text: 'O link da porta funciona a partir das 15:00.', cta: 'Ver check-in' },
      during: { title: 'O que fazemos hoje?', text: 'Onde comer por perto, o que visitar e audioguias.', cta: 'Comer e visitar' },
      lastDay: { title: 'Hoje é o seu check-out', text: 'Check-out às 11:00. Guarda-volumes e lista de verificação.', cta: 'Ver check-out' },
      after: { title: 'Obrigado pela sua estadia', text: 'Se gostou, conte aos outros no Google.', cta: 'Deixar uma avaliação' },
    },
  },
};
