/**
 * Le tre sfide d'esempio della sezione «Alcuni esempi di sfide» e le loro regole da «Sfide avanzate».
 * Dal manuale di Not the End (Claudio Pustorino, Fumble GDR), CC BY-NC-SA 3.0 IT.
 * Pericolo -1: l'esempio non lo dice, vale quello della sfida.
 */
export const SFIDE_ESEMPIO = [
  {
    id: "cornelius",
    nome: "Il Barone Cornelius",
    tipo: "persona",
    descrizione: "Il Barone Cornelius è un uomo sulla cinquantina. Ha occhi penetranti e un volto severo che si scioglie solo quando indulge nel bere. È evidentemente un militare di carriera.",
    difficolta: "4",
    pericolo: 3,
    eccezioni: [
      { prova: "Affrontarlo in duello", difficolta: "5", pericolo: 2 },
      { prova: "Fargli perdere le staffe", difficolta: "1", pericolo: -1 }
    ],
    sventure: [
      "Disarmato, o qualsiasi tipo di Ferita fisica se affrontato in combattimento",
      "Condannato o Ricercato, se lo si obbliga a far valere la sua autorità",
      "Malvisto a corte, se lo si prende di petto in situazioni sociali"
    ],
    complicazioni: [
      "Degli armigeri arrivano a dare man forte",
      "Il Barone si mette nella guardia del Falcone, in cui è famigerato per la sua letalità",
      "Il Barone sfogherà la sua rabbia sulla gente comune o su qualcuno di indifeso",
      "Gli eroi si fanno dei nemici a corte"
    ],
    approfondimenti: "Il Barone Cornelius disprezza l'indole sensibile di suo figlio, su cui riversa la rabbia che prova per la scomparsa di sua moglie, morta dandolo alla luce. Si è conquistato il titolo nobiliare combattendo sul campo. Desidera gloria per la famiglia Cornelius. Vuole un altro figlio maschio, ma teme la prospettiva di innamorarsi ancora. Ama dare banchetti nei quali tende a bere troppo, rievocare aneddoti del suo passato e parlare a sproposito. Suo figlio è terrorizzato da lui, ma farebbe di tutto per la sua approvazione.",
    regole: "Quando il Barone si trova nella guardia del Falcone, un eroe deve estrarre esattamente un numero di gettoni pari al numero di eroi presenti in scena, compreso sé stesso. Se ci sono più eroi di quanti gettoni ci sono nel sacchetto, l'eroe deve estrarre il massimo numero di gettoni disponibile. Un eroe può rischiare dopo aver estratto, se rimangono abbastanza gettoni."
  },
  {
    id: "dedalo",
    nome: "Il Dedalo del gelido tormento",
    tipo: "luogo",
    descrizione: "Un labirinto di pietra, ghiaccio e metallo arrugginito in cui la luce del sole non arriva mai. Il Dedalo è un insieme di celle e tunnel tentacolari che fungono da colonia prigione sulla superficie di Ganimede.",
    difficolta: "4",
    pericolo: 2,
    eccezioni: [
      { prova: "Intimidire le guardie cibernetiche del Dedalo", difficolta: "impossibile", pericolo: -1 },
      { prova: "Forzare le serrature delle celle, vecchie e usurate dal freddo", difficolta: "2", pericolo: 0 },
      { prova: "Trovare l'uscita dal Dedalo", difficolta: "6", pericolo: -1 }
    ],
    sventure: ["Disorientato", "Assiderato", "Braccato"],
    complicazioni: [
      "Scatta un allarme",
      "Gli eroi vengono scoperti da due guardie cibernetiche",
      "Una paratia di sicurezza scatta all'improvviso e separa il gruppo",
      "Gli eroi scoprono di avere dei nemici tra i detenuti del Dedalo"
    ],
    approfondimenti: "In origine, il Dedalo nasce come una colonia di estrazione e raffinamento del ghiaccio. La struttura è stata in seguito rilevata dalla SecurCorp, che l'ha riqualificata come centro di detenzione. Lontano dallo sguardo dei pianeti centrali, le politiche del Dedalo si sono fatte sempre più spietate. Karl Hansen fu il capo ingegnere dei progetti originali del Dedalo.",
    regole: "Quando il narratore riceve un ● per una complicazione da un eroe, può attivare il sistema di controllo remoto dei prigionieri, attivando il loro chip di soppressione. Fino a quando non viene disattivato, gli eroi all'interno del Dedalo devono scegliere un loro tratto che non può essere usato a causa delle interferenze del chip con le loro memorie."
  },
  {
    id: "samarcanda",
    nome: "L'Anello di Samarcanda",
    tipo: "oggetto",
    descrizione: "Una semplice fascia di argento, con una incisione in uno strano alfabeto all'interno. Ogni volta che si indossa l'anello si avvertono strane sensazioni: pelle d'oca, sussurri e la strana voglia di non smettere di indossarlo.",
    difficolta: "3",
    pericolo: 4,
    eccezioni: [
      { prova: "Decifrare le scritte all'interno dell'anello", difficolta: "5", pericolo: -1 },
      { prova: "Pronunciare la formula una volta decifrate le scritte", difficolta: "1", pericolo: 1 }
    ],
    sventure: ["Assuefatto all'anello", "Soggiogato dalle anime dell'anello"],
    complicazioni: [
      "Qualcuno in cerca dell'anello è sulle tracce degli eroi, ed è disposto a tutto pur di recuperarlo",
      "Uno degli spiriti dell'anello si libera e comincia a tormentare il gruppo",
      "Le informazioni per decifrare le iscrizioni sono custodite in territorio nemico"
    ],
    approfondimenti: "L'Anello di Samarcanda è un oggetto leggendario, opera di un mago che ha sacrificato molte vite per conferirgli potere. Le anime delle vittime sacrificate risiedono ora nell'anello, e cercheranno la compagnia di chi lo indossa. Una volta pronunciate le parole magiche all'interno dell'anello, le anime cercheranno di soggiogare chi lo indossa, ma se non ci riusciranno saranno obbligate a servirlo proteggendolo da attacchi mentali e da ogni forma di magia.",
    regole: "Quando un eroe assuefatto all'anello estrae almeno 3 ●, l'eroe elimina la sventura Assuefatto all'anello e la segna come cicatrice temporanea, che rimane fino a quando qualcun altro indossa l'Anello. Non basta perdere l'Anello per rimuovere la cicatrice, è necessario che l'Anello venga indossato da qualcun altro."
  }
];
