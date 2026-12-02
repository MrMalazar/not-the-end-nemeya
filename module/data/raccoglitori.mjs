/**
 * Raccoglitori per genere: «faccio il mago», «faccio l'hacker».
 * Ogni parola viene dal manuale di Not the End o da Echoes (CC BY-NC-SA 3.0 IT):
 * la raccolta completa, con le fonti parola per parola e le aggiunte della community, sta nel documento «Raccoglitore».
 * File generato da costruisci.py: per cambiarlo si cambia la definizione e si rigenera.
 */
export const GENERI = [
 {
  "id": "fantasy",
  "nome": "Fantasy",
  "descrizione": "Magia, regni, creature e cavalieri.",
  "nomi": [
   {
    "titolo": "La tavola rotonda",
    "nomi": [
     "Artù",
     "Bedivere",
     "Bors",
     "Ettore",
     "Gaheris",
     "Galahad",
     "Gawain",
     "Ginevra",
     "Isotta",
     "Kay",
     "Lamorak",
     "Lancillotto",
     "Merlino",
     "Mordred",
     "Morgana",
     "Pellinore",
     "Parsifal",
     "Tristano",
     "Uther",
     "Ygraine"
    ]
   },
   {
    "titolo": "La prima fiaccola: umani",
    "nomi": [
     "Arduin",
     "Winnifred",
     "Dahenna",
     "Valia",
     "Saligar",
     "Oliver",
     "Zachary"
    ]
   },
   {
    "titolo": "La prima fiaccola: Ashkiliani",
    "nomi": [
     "Nemececk",
     "Na Loora",
     "Oratio",
     "Grung",
     "Korgath",
     "Smix",
     "Stonk",
     "Virna",
     "Tabika",
     "Ralmaria",
     "Dostvar",
     "Olis",
     "Ranvar",
     "Hyputhia",
     "Servilhom"
    ]
   }
  ],
  "raccoglitori": [
   {
    "id": "mago",
    "nome": "Mago",
    "archetipi": [
     "Stregone",
     "Incantatore",
     "Illusionista",
     "Occultista",
     "Erede di Nostradamus",
     "Fattucchiera in incognito"
    ],
    "qualita": [
     "Iniziato ai misteri",
     "Psichico",
     "Magia elementale",
     "Geniale",
     "Resistenza magica",
     "Sesto senso",
     "Acculturato",
     "Intelligente",
     "Distaccato"
    ],
    "abilita": [
     "Alchimia",
     "Maledire",
     "Incidere rune",
     "Telepatia",
     "Levitare",
     "Linguaggi segreti",
     "Illusioni",
     "Conoscenze proibite",
     "Profetizzare",
     "Ammaliamento",
     "Premonizione",
     "Folklore"
    ],
    "alt": [
     "Il grimorio del nonno",
     "Figlio di una fata",
     "Figlio della fiamma"
    ],
    "fonti": [
     "Manuale · Knights of the Round",
     "Manuale · La tavola rotonda",
     "Echoes · La prima fiaccola",
     "Manuale · Die Koeniger Akademie",
     "Echoes · Palentos: fiamme sul mare",
     "Manuale · Sinkapore"
    ]
   },
   {
    "id": "guerriero",
    "nome": "Guerriero",
    "archetipi": [
     "Guerriero",
     "Guerriero nanico",
     "Cavaliere",
     "Campione",
     "Spadaccino",
     "Paladino",
     "Soldato di ventura",
     "Condottiero"
    ],
    "qualita": [
     "Possente",
     "Marziale",
     "Intrepido",
     "Coraggioso",
     "Valoroso",
     "Onorevole",
     "Resistente",
     "Corazzato",
     "Veterano",
     "Implacabile"
    ],
    "abilita": [
     "Duellare",
     "Combattere",
     "Combattere allo stremo",
     "Difendere i deboli",
     "Asce",
     "Forza bruta",
     "Intimidire",
     "Tenere la posizione",
     "Uno contro tutti",
     "Senso tattico",
     "Sopportare",
     "Spronare"
    ],
    "alt": [
     "Uno contro cento",
     "Excalibur",
     "I guerrieri della mia tribù"
    ],
    "fonti": [
     "Manuale · La tavola rotonda",
     "Echoes · Palentos: fiamme sul mare",
     "Echoes · La prima fiaccola",
     "Echoes · Kill'em all",
     "Manuale · Knights of the Round",
     "Manuale · Lothar, Lilian ed Etienne",
     "Manuale · Die Koeniger Akademie",
     "Echoes · Il branco assetato",
     "Echoes · La porta sull'infinito",
     "Echoes · Uragiri: il tradimento",
     "Echoes · New Orleans 1920",
     "Echoes · 1722"
    ]
   },
   {
    "id": "ranger",
    "nome": "Ranger",
    "archetipi": [
     "Cacciatore",
     "Cacciatore di taglie",
     "Cacciatore di mostri",
     "Cercatore",
     "Guardiano"
    ],
    "qualita": [
     "Astuto",
     "Veterano",
     "Spaventoso",
     "Agile",
     "Intuitivo",
     "Sesto senso",
     "Fulmineo"
    ],
    "abilita": [
     "Tirare con l'arco",
     "Passare inosservato",
     "Investigare",
     "Trovare tracce",
     "Trovare la via",
     "Nascondersi",
     "Cercare sentieri",
     "Scuoiare animali",
     "Tendere trappole",
     "Utilizzare veleni"
    ],
    "alt": [
     "Lo spirito del mio antenato",
     "Il mio saggio mentore"
    ],
    "fonti": [
     "Manuale · Red Creek",
     "Echoes · La prima fiaccola",
     "Echoes · 1722",
     "Echoes · La svastica sulla luna",
     "Manuale · Lothar, Lilian ed Etienne",
     "Manuale · La tavola rotonda",
     "Manuale · Knights of the Round",
     "Echoes · New Orleans 1920",
     "Manuale · Sinkapore",
     "Echoes · Il branco assetato"
    ]
   },
   {
    "id": "ladro",
    "nome": "Ladro",
    "archetipi": [
     "Truffatore",
     "Contrabbandiere",
     "Guastatore",
     "Giullare"
    ],
    "qualita": [
     "Astuto",
     "Attraente",
     "Amichevole",
     "Fulmineo",
     "Carismatico",
     "Intuitivo",
     "Traditore",
     "Svelto di mano"
    ],
    "abilita": [
     "Ingannare",
     "Camuffare",
     "Sabotare",
     "Utilizzare veleni",
     "Nascondersi",
     "Contrattare",
     "Combattimento scorretto",
     "Passare inosservato",
     "Spiare",
     "Gioco d'azzardo"
    ],
    "alt": [
     "Agisce prima di pensare",
     "Non nega mai un sorriso"
    ],
    "fonti": [
     "Echoes · La prima fiaccola",
     "Manuale · Sinkapore",
     "Echoes · La svastica sulla luna",
     "Manuale · La tavola rotonda",
     "Manuale · Lothar, Lilian ed Etienne",
     "Manuale · Knights of the Round",
     "Echoes · 1722",
     "Manuale · Red Creek",
     "Echoes · Il branco assetato",
     "Echoes · New Orleans 1920",
     "Manuale · Die Koeniger Akademie"
    ]
   },
   {
    "id": "sacerdote",
    "nome": "Sacerdote",
    "archetipi": [
     "Sacerdotessa",
     "Suora",
     "Predicatore",
     "Uomo della medicina",
     "Medico"
    ],
    "qualita": [
     "Rispettabile",
     "Gentile",
     "Istruita",
     "Empatico",
     "Altruista",
     "Puro",
     "Onesto",
     "Fedele",
     "Benedetto",
     "Devoto"
    ],
    "abilita": [
     "Diplomazia",
     "Porgi l'altra guancia",
     "Guarire",
     "Storia locale",
     "Preghiere di guerra",
     "Resistere alla tentazione",
     "Mantenere la parola",
     "Difendere gli altri",
     "Meditare"
    ],
    "alt": [
     "Per l'Angelo delle battaglie!"
    ],
    "fonti": [
     "Manuale · Lothar, Lilian ed Etienne",
     "Echoes · Palentos: fiamme sul mare",
     "Manuale · Red Creek",
     "Echoes · La prima fiaccola",
     "Manuale · Die Koeniger Akademie",
     "Manuale · Sinkapore",
     "Manuale · Knights of the Round",
     "Manuale · La tavola rotonda",
     "Manuale · l'ambientazione di Gianni",
     "Echoes · La porta sull'infinito",
     "Echoes · 1722",
     "Echoes · New Orleans 1920"
    ]
   },
   {
    "id": "bardo",
    "nome": "Bardo",
    "archetipi": [
     "Cantastorie",
     "Giullare"
    ],
    "qualita": [
     "Carismatico",
     "Attraente",
     "Amichevole"
    ],
    "abilita": [
     "Esibirsi",
     "Spronare",
     "Ingannare",
     "Attirare attenzione"
    ],
    "alt": [
     "Non nega mai un sorriso"
    ],
    "fonti": [
     "Manuale · La tavola rotonda",
     "Echoes · La prima fiaccola",
     "Echoes · La svastica sulla luna",
     "Echoes · New Orleans 1920",
     "Manuale · Knights of the Round",
     "Manuale · Red Creek"
    ]
   },
   {
    "id": "nobile",
    "nome": "Nobile",
    "archetipi": [
     "Nobile",
     "Diplomatico",
     "Stratega",
     "Cortigiano",
     "Ammiraglio"
    ],
    "qualita": [
     "Nobile",
     "Carismatico",
     "Rispettato",
     "Stratega",
     "Arrogante",
     "Calmo",
     "Sangue blu",
     "Ambizioso"
    ],
    "abilita": [
     "Guidare gli altri",
     "Soppesare le parole",
     "Spronare",
     "Manovrare le truppe",
     "Diplomazia",
     "Contrattare",
     "Comprendere il nemico",
     "Famoso a Corte"
    ],
    "alt": [
     "È mio di diritto",
     "La corona di argento",
     "È un cortigiano nato"
    ],
    "fonti": [
     "Manuale · Die Koeniger Akademie",
     "Manuale · Knights of the Round",
     "Manuale · La tavola rotonda",
     "Echoes · La prima fiaccola",
     "Echoes · Uragiri: il tradimento",
     "Echoes · Palentos: fiamme sul mare",
     "Echoes · La svastica sulla luna",
     "Echoes · New Orleans 1920",
     "Echoes · La porta sull'infinito",
     "Manuale · Lothar, Lilian ed Etienne",
     "Echoes · 1722"
    ]
   },
   {
    "id": "creatura",
    "nome": "Creatura",
    "archetipi": [
     "Drago",
     "Vampiro",
     "Fantasma",
     "Golem",
     "Elfo",
     "Lupo Mannaro",
     "Fata",
     "Fatato",
     "Figlio del Drago",
     "Redivivo",
     "Nano forgiatore"
    ],
    "qualita": [
     "Fuoco nelle vene",
     "Enorme",
     "Etereo",
     "Non-morto",
     "Mutaforma",
     "Costrutto",
     "Inquietante",
     "Terrificante",
     "Apparenza umana"
    ],
    "abilita": [
     "Sputare fiamme",
     "Distruggere",
     "Levitare",
     "Volare",
     "Incorporeità",
     "Manifestare paure",
     "Mutare forma",
     "Incenerire",
     "Magia Mostruosa"
    ],
    "alt": [
     "Ultimo della mia specie",
     "Respiro del Drago",
     "Il cuore di drago che mi batte nel petto",
     "Mezzo sangue"
    ],
    "fonti": [
     "Manuale · Die Koeniger Akademie",
     "Manuale · La tavola rotonda",
     "Manuale · Knights of the Round",
     "Manuale · Lothar, Lilian ed Etienne",
     "Echoes · La prima fiaccola"
    ]
   },
   {
    "id": "inventore",
    "nome": "Inventore",
    "archetipi": [
     "Cervello in un automa a vapore",
     "Ingegnere",
     "Artificiere",
     "Accademico",
     "Scienziato"
    ],
    "qualita": [
     "Geniale",
     "Complicato",
     "Intelligente",
     "Acculturato",
     "Preciso"
    ],
    "abilita": [
     "Alchimia",
     "Assemblare",
     "Esplosioni controllate",
     "Argomentare",
     "Non so perché ma funziona!",
     "Sabotare"
    ],
    "alt": [
     "Scienza folle!",
     "Non funziona così!",
     "Esperimento di laboratorio"
    ],
    "fonti": [
     "Manuale · Die Koeniger Akademie",
     "Manuale · Sinkapore",
     "Echoes · La prima fiaccola",
     "Manuale · Knights of the Round"
    ]
   }
  ]
 },
 {
  "id": "fantascienza",
  "nome": "Fantascienza",
  "descrizione": "Futuro, spazio, macchine e reti.",
  "nomi": [
   {
    "titolo": "Sinkapore",
    "nomi": [
     "Tarini Ninjabi",
     "Jackie Zheng",
     "Darren Tehko",
     "Nor Hafiz",
     "Gabriel Quan",
     "Ming-Jo Zhi",
     "Kelly Pahat",
     "Dominic Tan Jun",
     "Mei Peterson",
     "Kevin Kapoor"
    ]
   },
   {
    "titolo": "Sinkapore: nomi in rete",
    "nomi": [
     "Strawb3rry",
     "Log4n",
     "BrightGuy"
    ]
   }
  ],
  "raccoglitori": [
   {
    "id": "hacker",
    "nome": "Hacker",
    "archetipi": [
     "Hacker",
     "Nerd",
     "Secchione"
    ],
    "qualita": [
     "Smanettone",
     "Intuitivo",
     "Distaccato",
     "Paranoico",
     "Sempre connesso",
     "Intelligente",
     "Glaciale"
    ],
    "abilita": [
     "Hackerare",
     "Sistemi di sicurezza",
     "Spiare",
     "Intrusione",
     "Crittografia",
     "Sabotare",
     "Strutture aziendali"
    ],
    "alt": [
     "Coscienza dissolta nella rete",
     "Fantasma dalla rete",
     "Meglio le macchine che gli uomini"
    ],
    "fonti": [
     "Manuale · Sinkapore",
     "Echoes · Kill'em all",
     "Echoes · Nel paese dei Farlocchi",
     "Echoes · La prima fiaccola",
     "Manuale · Knights of the Round",
     "Manuale · Die Koeniger Akademie",
     "Manuale · l'ambientazione di Gianni"
    ]
   },
   {
    "id": "pilota",
    "nome": "Pilota",
    "archetipi": [
     "Pilota",
     "Pilota di Hoverbike",
     "Pirata dell'Orlo",
     "Fenomeno",
     "Rivale"
    ],
    "qualita": [
     "Fulmineo",
     "Imprevedibile",
     "Competitivo",
     "Calmo",
     "Veloce",
     "Coraggioso",
     "Spericolata"
    ],
    "abilita": [
     "Pilotare",
     "Combattimento a gravità zero",
     "Acrobazie",
     "Iper velocità",
     "Sistema di volo",
     "Immersioni",
     "Parkour"
    ],
    "alt": [
     "Agisce prima di pensare"
    ],
    "fonti": [
     "Manuale · Knights of the Round",
     "Manuale · Sinkapore",
     "Manuale · l'ambientazione di Gianni",
     "Echoes · Kill'em all",
     "Echoes · La prima fiaccola",
     "Manuale · La tavola rotonda",
     "Echoes · La porta sull'infinito"
    ]
   },
   {
    "id": "soldato",
    "nome": "Soldato",
    "archetipi": [
     "Tecno-marine",
     "Protettore",
     "Condottiero",
     "Ombra"
    ],
    "qualita": [
     "Letale",
     "Bio-ingegnerizzato",
     "Militante",
     "Corazzato",
     "Resistente",
     "Coraggioso",
     "Attento",
     "Marziale"
    ],
    "abilita": [
     "Armi di precisione",
     "Esplosivi",
     "Combattere allo stremo",
     "Nessuno rimarrà indietro",
     "Modalità Berserk",
     "Armi leggere",
     "Assassinare"
    ],
    "alt": [
     "Synthomuscoli potenziati",
     "Difenderò il mio pianeta"
    ],
    "fonti": [
     "Manuale · Sinkapore",
     "Echoes · Kill'em all",
     "Manuale · Knights of the Round",
     "Echoes · La prima fiaccola",
     "Manuale · l'ambientazione di Gianni",
     "Manuale · La tavola rotonda",
     "Echoes · La porta sull'infinito",
     "Manuale · Red Creek"
    ]
   },
   {
    "id": "scienziato",
    "nome": "Scienziato",
    "archetipi": [
     "Scienziato",
     "Chirurgo",
     "Ingegnere",
     "Infermiere",
     "Secchione"
    ],
    "qualita": [
     "Intelligente",
     "Calcolatore",
     "Attento",
     "Empatico",
     "Visionario",
     "Preciso"
    ],
    "abilita": [
     "Fisica quantistica",
     "Estrazioni minerarie",
     "Assemblare",
     "Droghe",
     "Conoscere il nemico",
     "Siringhe Boost",
     "Chirurgia"
    ],
    "alt": [
     "Esperimento di laboratorio"
    ],
    "fonti": [
     "Manuale · Knights of the Round",
     "Manuale · Sinkapore",
     "Echoes · La svastica sulla luna",
     "Echoes · Kill'em all",
     "Echoes · La porta sull'infinito",
     "Manuale · Die Koeniger Akademie",
     "Echoes · La prima fiaccola",
     "Manuale · l'ambientazione di Gianni"
    ]
   },
   {
    "id": "contrabbandiere",
    "nome": "Contrabbandiere",
    "archetipi": [
     "Contrabbandiere",
     "Pirata dell'Orlo",
     "Mercante",
     "Squalo della finanza"
    ],
    "qualita": [
     "Uomo di mondo",
     "Imprevedibile",
     "Letale",
     "Impostore",
     "Ribelle",
     "Astuto"
    ],
    "abilita": [
     "Contrabbando",
     "Convincere",
     "Droghe",
     "Esplosivi",
     "Contrattare",
     "Etichetta"
    ],
    "alt": [
     "Anarchia!"
    ],
    "fonti": [
     "Manuale · Sinkapore",
     "Echoes · La prima fiaccola",
     "Manuale · l'ambientazione di Gianni",
     "Echoes · Uragiri: il tradimento",
     "Echoes · La porta sull'infinito",
     "Echoes · Kill'em all",
     "Manuale · Lothar, Lilian ed Etienne",
     "Manuale · Red Creek",
     "Echoes · New Orleans 1920",
     "Echoes · 1722"
    ]
   },
   {
    "id": "androide",
    "nome": "Androide",
    "archetipi": [
     "Androide da compagnia",
     "Intelligenza artificiale",
     "Chimera"
    ],
    "qualita": [
     "Sintetico",
     "Forgiato",
     "Distaccato",
     "Sentimentale",
     "Logica"
    ],
    "abilita": [
     "Sistemi di sicurezza",
     "Conoscere il nemico",
     "Assemblare"
    ],
    "alt": [
     "Più freddo di un robot",
     "Disumano",
     "Coscienza dissolta nella rete",
     "Synthomuscoli potenziati"
    ],
    "fonti": [
     "Manuale · Sinkapore",
     "Echoes · Kill'em all",
     "Manuale · l'ambientazione di Gianni",
     "Echoes · La prima fiaccola"
    ]
   },
   {
    "id": "politico",
    "nome": "Politico",
    "archetipi": [
     "Politico dell'Unione",
     "Prelato della Fede Ultima",
     "Squalo della finanza",
     "Influencer"
    ],
    "qualita": [
     "Politicizzato",
     "Fedele",
     "Visionario",
     "Figlio di papà",
     "Uomo di mondo",
     "Convincente",
     "Famosa"
    ],
    "abilita": [
     "Etichetta",
     "Convincere",
     "Strutture aziendali",
     "Sfruttare i social media",
     "Attirare l'attenzione"
    ],
    "alt": [],
    "fonti": [
     "Manuale · l'ambientazione di Gianni",
     "Manuale · Sinkapore",
     "Manuale · La tavola rotonda",
     "Echoes · Nel paese dei Farlocchi",
     "Manuale · Red Creek"
    ]
   }
  ]
 },
 {
  "id": "mondo-reale",
  "nome": "Mondo reale",
  "descrizione": "Il mondo di oggi, mestieri e vite comuni.",
  "nomi": [],
  "raccoglitori": [
   {
    "id": "commercialista",
    "nome": "Commercialista",
    "archetipi": [
     "Esattore",
     "Squalo della finanza",
     "Mercante"
    ],
    "qualita": [
     "Analista",
     "Attento",
     "Osservatore",
     "Istruito",
     "Scaltro",
     "Calcolatore",
     "Alfabetizzato",
     "Tutto d'un pezzo",
     "Distaccato"
    ],
    "abilita": [
     "Matematica",
     "Memoria",
     "Riconoscere inganni",
     "Strutture aziendali",
     "Contrattare",
     "Corrompere",
     "Risolvere enigmi"
    ],
    "alt": [
     "Non sa dire di no"
    ],
    "fonti": [
     "Echoes · La porta sull'infinito",
     "Manuale · Sinkapore",
     "Echoes · Uragiri: il tradimento",
     "Echoes · Kill'em all",
     "Manuale · Red Creek",
     "Echoes · New Orleans 1920",
     "Echoes · La prima fiaccola",
     "Echoes · 1722"
    ]
   },
   {
    "id": "hacker",
    "nome": "Hacker",
    "archetipi": [
     "Hacker",
     "Nerd",
     "Secchiona",
     "Secchione"
    ],
    "qualita": [
     "Smanettone",
     "Paranoico",
     "Sempre connesso",
     "Intelligente",
     "Distaccato",
     "Strambo"
    ],
    "abilita": [
     "Hackerare",
     "Sistemi di sicurezza",
     "Spiare",
     "Intrusione",
     "Crittografia",
     "Sabotare"
    ],
    "alt": [
     "Meglio le macchine che gli uomini",
     "Fantasma dalla rete"
    ],
    "fonti": [
     "Manuale · Sinkapore",
     "Echoes · Kill'em all",
     "Echoes · Nel paese dei Farlocchi",
     "Manuale · Knights of the Round",
     "Echoes · La prima fiaccola",
     "Manuale · Die Koeniger Akademie",
     "Manuale · l'ambientazione di Gianni"
    ]
   },
   {
    "id": "assassino",
    "nome": "Assassino",
    "archetipi": [
     "Cacciatore silenzioso",
     "Gangster",
     "Ombra",
     "Shinobi"
    ],
    "qualita": [
     "Letale",
     "Estremamente silenzioso",
     "Glaciale",
     "Distaccato",
     "Spaventoso",
     "Fulmineo",
     "Implacabile"
    ],
    "abilita": [
     "Assassinare",
     "Armi di precisione",
     "Utilizzare veleni",
     "Camuffare",
     "Passare inosservato",
     "Nascondersi",
     "Parkour",
     "Combattimento scorretto"
    ],
    "alt": [
     "Più freddo di un robot",
     "Volto sfigurato"
    ],
    "fonti": [
     "Echoes · Il sole nero",
     "Echoes · New Orleans 1920",
     "Echoes · Kill'em all",
     "Echoes · Uragiri: il tradimento",
     "Manuale · Sinkapore",
     "Echoes · La prima fiaccola",
     "Manuale · Lothar, Lilian ed Etienne",
     "Echoes · Palentos: fiamme sul mare",
     "Echoes · La porta sull'infinito",
     "Echoes · 1722",
     "Echoes · Il branco assetato"
    ]
   },
   {
    "id": "investigatore",
    "nome": "Investigatore",
    "archetipi": [
     "Detective privato",
     "Giornalista",
     "Pinkerton"
    ],
    "qualita": [
     "Arguto",
     "Occhio lungo",
     "Rassicurante",
     "Osservatore",
     "Inquisitorio",
     "Alfabetizzato"
    ],
    "abilita": [
     "Investigare",
     "Interrogare",
     "Ficcanasare",
     "Trovare tracce",
     "Riconoscere inganni",
     "Farsi degli amici",
     "Colpire dove fa male"
    ],
    "alt": [
     "Ferisce più la penna",
     "Il quartiere che voglio proteggere"
    ],
    "fonti": [
     "Manuale · Sinkapore",
     "Echoes · New Orleans 1920",
     "Echoes · La porta sull'infinito",
     "Manuale · Lothar, Lilian ed Etienne",
     "Manuale · La tavola rotonda"
    ]
   },
   {
    "id": "medico",
    "nome": "Medico",
    "archetipi": [
     "Medico",
     "Chirurgo",
     "Infermiere"
    ],
    "qualita": [
     "Empatico",
     "Istruito",
     "Rassicurante",
     "Attento",
     "Altruista",
     "Preciso"
    ],
    "abilita": [
     "Medicare",
     "Medicina",
     "Chirurgia",
     "Guarire",
     "Soccorritore",
     "Aiutare i compagni in difficoltà",
     "Droghe"
    ],
    "alt": [],
    "fonti": [
     "Manuale · Red Creek",
     "Echoes · La prima fiaccola",
     "Manuale · Sinkapore",
     "Echoes · La svastica sulla luna",
     "Echoes · Kill'em all",
     "Manuale · Die Koeniger Akademie",
     "Echoes · La porta sull'infinito",
     "Echoes · New Orleans 1920",
     "Manuale · Lothar, Lilian ed Etienne",
     "Echoes · 1722"
    ]
   },
   {
    "id": "artista",
    "nome": "Artista",
    "archetipi": [
     "Musicista",
     "Cantante",
     "Ballerina",
     "Influencer"
    ],
    "qualita": [
     "Attraente",
     "Famosa",
     "Spericolata",
     "Carismatico",
     "Convincente",
     "Bellissimo"
    ],
    "abilita": [
     "Esibirsi",
     "Attirare attenzione",
     "Sfruttare i social media",
     "Acrobazie"
    ],
    "alt": [
     "Non nega mai un sorriso"
    ],
    "fonti": [
     "Echoes · New Orleans 1920",
     "Echoes · Nel paese dei Farlocchi",
     "Manuale · Sinkapore",
     "Echoes · La prima fiaccola",
     "Echoes · La svastica sulla luna",
     "Manuale · Red Creek"
    ]
   },
   {
    "id": "criminale",
    "nome": "Criminale",
    "archetipi": [
     "Gangster",
     "Truffatore",
     "Contrabbandiere",
     "Baro"
    ],
    "qualita": [
     "Corrotto",
     "Ambizioso",
     "Uomo di mondo",
     "Svelto di mano",
     "Convincente"
    ],
    "abilita": [
     "Corrompere",
     "Contrattare",
     "Combattimento scorretto",
     "Droghe",
     "Ingannare",
     "Gioco d'azzardo"
    ],
    "alt": [
     "Anarchia!"
    ],
    "fonti": [
     "Echoes · New Orleans 1920",
     "Echoes · La prima fiaccola",
     "Manuale · Sinkapore",
     "Manuale · Red Creek",
     "Echoes · La porta sull'infinito",
     "Echoes · 1722",
     "Manuale · La tavola rotonda"
    ]
   },
   {
    "id": "ragazzo",
    "nome": "Ragazzo",
    "archetipi": [
     "Monello",
     "Secchiona",
     "Tipa tosta",
     "Asso del basket",
     "Mangione",
     "Ballerina",
     "Figlio di papà",
     "Nerd",
     "Cantante",
     "Amico degli animali"
    ],
    "qualita": [
     "Imprevedibile",
     "Strambo",
     "Scontroso",
     "Innamorato",
     "Egoista",
     "Coraggioso",
     "Figlio di papà"
    ],
    "abilita": [
     "Cacciarsi nei guai",
     "Attirare attenzione",
     "Nascondersi",
     "Parkour",
     "Sfuggire all'ultimo"
    ],
    "alt": [
     "Battuta spiazzante",
     "Contatto importante",
     "Compagno animale"
    ],
    "fonti": [
     "Echoes · Nel paese dei Farlocchi",
     "Manuale · Sinkapore",
     "Echoes · Kill'em all",
     "Manuale · Knights of the Round",
     "Manuale · La tavola rotonda",
     "Echoes · La porta sull'infinito",
     "Echoes · La prima fiaccola",
     "Echoes · New Orleans 1920",
     "Manuale · Red Creek",
     "Echoes · Il branco assetato"
    ]
   }
  ]
 },
 {
  "id": "storico",
  "nome": "Storico",
  "descrizione": "Epoche vere, a volte con un tocco di magia.",
  "nomi": [
   {
    "titolo": "Far West",
    "nomi": [
     "Jack Barrister",
     "Sam Houston",
     "William Hoss",
     "Miguel Duerte",
     "Jefferson Vance",
     "Roger Knapp",
     "Billie Watson",
     "Eva Jacobsen",
     "Rebecca Longabaugh",
     "Wilhelmina Baker",
     "Alice Meade",
     "Tahoma",
     "Hashkeh Naabah",
     "Toh Yah",
     "Haseya",
     "Yanaha"
    ]
   },
   {
    "titolo": "Giappone feudale",
    "nomi": [
     "Daisuke",
     "Goemon",
     "Junichiro",
     "Koji",
     "Tetsuya",
     "Akane",
     "Erina",
     "Fujiko",
     "Misato",
     "Sayaka"
    ]
   },
   {
    "titolo": "Mediterraneo del Rinascimento",
    "nomi": [
     "Jacopo",
     "Astorre",
     "Niccolò",
     "Tancredi",
     "Federigo",
     "Filippo",
     "Prospero",
     "Marcantonio",
     "Marsilia",
     "Miranda",
     "Lucia",
     "Lucrezia",
     "Juliana",
     "Agnese",
     "Alì",
     "Mehmet",
     "Murat",
     "Sciraq",
     "Pialì",
     "Fatma",
     "Levent",
     "Mustafa",
     "Faida",
     "Hessa"
    ]
   },
   {
    "titolo": "Antico Egitto",
    "nomi": [
     "Abykhy",
     "Amenofi",
     "Ankhenet",
     "Huriyyah",
     "Iy-Meru",
     "Inune",
     "Ka-aper",
     "Kaemimen",
     "Kheruef",
     "Khu-uiu",
     "Maysahrak",
     "Maskhutah",
     "Mereruka",
     "Merseankh",
     "Nakhtamon",
     "Nakhtimen",
     "Ptahhotep",
     "Raherka",
     "Senmut",
     "Ursu",
     "Zakariyya"
    ]
   },
   {
    "titolo": "New Orleans 1920",
    "nomi": [
     "Elmore Monreale",
     "Dusty White",
     "Armando Agnini",
     "Clem Robineaux",
     "Epiphanie Camille Williams",
     "Aristides Agramonte",
     "Gaia Allemand",
     "Gus Bailey",
     "Pierre de Beauregard",
     "Ernest Josephine Bellocq",
     "Antoine Blanc",
     "Rezin Bowie",
     "Gwen Bristow",
     "Tom Dempsey",
     "Lee Dorsey",
     "Ellie Perkins",
     "Harold Vosburgh",
     "Reverie W. Tilton"
    ]
   },
   {
    "titolo": "Isola del 1722",
    "nomi": [
     "Miruti",
     "Manutara",
     "Mokoi",
     "Akaranga",
     "Tiaua",
     "Akita",
     "Enkara",
     "Timo",
     "Arikipaca",
     "Eki",
     "Tupa",
     "Caomea",
     "Bunatea",
     "Inaioio",
     "Pukatike",
     "Oroi",
     "Tepeu",
     "Nau nau"
    ]
   },
   {
    "titolo": "Messico, seconda guerra mondiale",
    "nomi": [
     "Pancho",
     "Alonso",
     "Fernando",
     "Roberto",
     "Delfina",
     "Cruz",
     "Isabel",
     "Reyna",
     "Ocelotl",
     "Xochitl",
     "Matlalihuitl",
     "Yaotl",
     "Lukas",
     "Karl",
     "Julian",
     "Wolfgang",
     "Olga",
     "Rautgundis",
     "Andrea",
     "Susanne"
    ]
   }
  ],
  "raccoglitori": [
   {
    "id": "guerriero",
    "nome": "Guerriero",
    "archetipi": [
     "Bushi",
     "Ronin",
     "Giannizzero",
     "Soldato di ventura",
     "Cavaliere degli Ordini",
     "Guerriero Giaguaro",
     "Arciere",
     "Porta vessillo",
     "Ex-militare"
    ],
    "qualita": [
     "Coraggio",
     "Dovere",
     "Implacabile",
     "Leale",
     "Polso di ferro",
     "Veterano",
     "Prestante",
     "Impetuoso",
     "Eroe di guerra"
    ],
    "abilita": [
     "Kenjutsu",
     "Spadaccino",
     "Tenere la posizione",
     "Uno contro tutti",
     "Tiratore scelto",
     "Esperto di arma bianca",
     "Combattere",
     "Sollevare pesi",
     "Senso tattico"
    ],
    "alt": [
     "Sorreggere lo stendardo",
     "Mai più schiavo",
     "Corazzetta slacciabile"
    ],
    "fonti": [
     "Echoes · Uragiri: il tradimento",
     "Echoes · Palentos: fiamme sul mare",
     "Echoes · La svastica sulla luna",
     "Echoes · La porta sull'infinito",
     "Manuale · Lothar, Lilian ed Etienne",
     "Echoes · 1722",
     "Echoes · New Orleans 1920",
     "Manuale · Red Creek",
     "Manuale · La tavola rotonda",
     "Echoes · La prima fiaccola",
     "Echoes · Kill'em all"
    ]
   },
   {
    "id": "marinaio",
    "nome": "Marinaio",
    "archetipi": [
     "Corsaro",
     "Marinaio",
     "Galeotto",
     "Ammiraglio",
     "Lupo di mare",
     "Navigatore"
    ],
    "qualita": [
     "Lupo di mare",
     "Scavezzacollo",
     "Funambolico",
     "Sfuggente",
     "Impetuoso"
    ],
    "abilita": [
     "Navigare",
     "Timoniere",
     "Nuotatore",
     "Nuotare",
     "Cercare sentieri",
     "Pistolero"
    ],
    "alt": [
     "La Grappa dell'Eroe",
     "Ammazzasette"
    ],
    "fonti": [
     "Echoes · Palentos: fiamme sul mare",
     "Echoes · New Orleans 1920",
     "Echoes · 1722",
     "Manuale · Red Creek"
    ]
   },
   {
    "id": "pistolero",
    "nome": "Pistolero",
    "archetipi": [
     "Cowboy",
     "Sceriffo",
     "Bandito",
     "Baro",
     "Pistolero"
    ],
    "qualita": [
     "Svelto",
     "Integerrimo",
     "Impetuoso",
     "Genuino",
     "Svelto di mano",
     "Eroe di guerra"
    ],
    "abilita": [
     "Sparare",
     "Estrazione rapida",
     "Cavalcare",
     "Seguire tracce",
     "Attaccare briga",
     "Fare rissa",
     "Cavarsela da solo",
     "Balistica"
    ],
    "alt": [
     "L'ultimo proiettile",
     "Il Winchester di mio padre",
     "Nato sulla frontiera",
     "Fiuto per il pericolo"
    ],
    "fonti": [
     "Manuale · Red Creek",
     "Echoes · Palentos: fiamme sul mare",
     "Echoes · La svastica sulla luna"
    ]
   },
   {
    "id": "studioso",
    "nome": "Studioso",
    "archetipi": [
     "Scriba",
     "Agrimensore",
     "Insegnante",
     "Disegnatore",
     "Portatore di rotolo",
     "Studioso di lingue antiche",
     "Antropologo",
     "Archeologo forense"
    ],
    "qualita": [
     "Istruito",
     "Analista",
     "Alfabetizzato",
     "Osservatore",
     "Attento",
     "Determinato"
    ],
    "abilita": [
     "Leggere e scrivere geroglifici",
     "Matematica",
     "Astronomia",
     "Filosofia",
     "Memoria",
     "Risolvere enigmi",
     "Poliglotta",
     "Storia locale"
    ],
    "alt": [],
    "fonti": [
     "Echoes · Uragiri: il tradimento",
     "Echoes · La porta sull'infinito",
     "Echoes · New Orleans 1920",
     "Echoes · La svastica sulla luna",
     "Manuale · Red Creek",
     "Echoes · Kill'em all",
     "Manuale · Lothar, Lilian ed Etienne"
    ]
   },
   {
    "id": "mercante",
    "nome": "Mercante",
    "archetipi": [
     "Mercante",
     "Commesso viaggiatore",
     "Esattore",
     "Sarto",
     "Imbonitore"
    ],
    "qualita": [
     "Ambizioso",
     "Scaltro",
     "Contrattatore",
     "Ricco",
     "Di buona famiglia",
     "Convincente"
    ],
    "abilita": [
     "Contrattare",
     "Corrompere",
     "Provocare",
     "Attirare attenzione"
    ],
    "alt": [],
    "fonti": [
     "Echoes · Uragiri: il tradimento",
     "Echoes · La porta sull'infinito",
     "Echoes · New Orleans 1920",
     "Manuale · Red Creek",
     "Manuale · Sinkapore",
     "Echoes · La prima fiaccola",
     "Echoes · 1722"
    ]
   },
   {
    "id": "religioso",
    "nome": "Religioso",
    "archetipi": [
     "Bonzo",
     "Yamabushi",
     "Suora",
     "Predicatore",
     "Santone",
     "Oracolo",
     "Uomo della medicina",
     "Sciamano Coyote",
     "Veggente"
    ],
    "qualita": [
     "Devoto",
     "Credente",
     "Benedetto",
     "Spirituale",
     "Superstizioso",
     "Umiltà"
    ],
    "abilita": [
     "Zen",
     "Preghiere di guerra",
     "Premonizione",
     "Visioni oniriche",
     "Voodoo",
     "Conoscenza riti funebri",
     "Tatuare"
    ],
    "alt": [
     "Discendente di una Sibilla",
     "Il mio prezioso gris-gris"
    ],
    "fonti": [
     "Echoes · Uragiri: il tradimento",
     "Echoes · Palentos: fiamme sul mare",
     "Manuale · Red Creek",
     "Echoes · New Orleans 1920",
     "Echoes · La porta sull'infinito",
     "Echoes · La svastica sulla luna",
     "Echoes · 1722"
    ]
   },
   {
    "id": "fuorilegge",
    "nome": "Fuorilegge",
    "archetipi": [
     "Bandito",
     "Gangster",
     "Ronin",
     "Shinobi",
     "Corsaro",
     "Traditore"
    ],
    "qualita": [
     "Disonorevole",
     "Corrotto",
     "Sfuggente",
     "Svelto di mano",
     "Senza remore",
     "Vendicativo"
    ],
    "abilita": [
     "Ninjutsu",
     "Corrompere",
     "Gioco d'azzardo",
     "Estrazione rapida",
     "Attaccare briga",
     "Sosia"
    ],
    "alt": [
     "Apostata",
     "Mai più schiavo"
    ],
    "fonti": [
     "Manuale · Red Creek",
     "Echoes · New Orleans 1920",
     "Echoes · Uragiri: il tradimento",
     "Echoes · Palentos: fiamme sul mare",
     "Manuale · Knights of the Round",
     "Manuale · La tavola rotonda",
     "Echoes · 1722",
     "Echoes · La porta sull'infinito"
    ]
   },
   {
    "id": "legge",
    "nome": "Uomo di legge",
    "archetipi": [
     "Sceriffo",
     "Pinkerton",
     "Guardiano",
     "Ufficiale di collegamento statunitense"
    ],
    "qualita": [
     "Integerrimo",
     "Tutto d'un pezzo",
     "Giustizia",
     "Incorruttibile",
     "Giusto"
    ],
    "abilita": [
     "Sparare",
     "Seguire tracce",
     "Interrogare",
     "Calmare gli animi",
     "Tiratore scelto"
    ],
    "alt": [
     "Viva il IX reggimento cavalleria!"
    ],
    "fonti": [
     "Manuale · Red Creek",
     "Echoes · New Orleans 1920",
     "Manuale · La tavola rotonda",
     "Echoes · 1722",
     "Echoes · La svastica sulla luna",
     "Echoes · Uragiri: il tradimento",
     "Manuale · Knights of the Round",
     "Manuale · Lothar, Lilian ed Etienne"
    ]
   }
  ]
 },
 {
  "id": "horror",
  "nome": "Horror",
  "descrizione": "Mostri, fantasmi, cacciatori e paure.",
  "nomi": [
   {
    "titolo": "Il sole nero",
    "nomi": [
     "Candis",
     "Effie",
     "Sofia",
     "Raine",
     "Malin",
     "Lucas",
     "Alexa",
     "Snow",
     "Ivory",
     "Blair"
    ]
   },
   {
    "titolo": "Il sole nero: vampiri",
    "nomi": [
     "Meyer",
     "Belladonna",
     "Le Fevre",
     "Zilla",
     "Van Hamstel"
    ]
   },
   {
    "titolo": "New Orleans 1920",
    "nomi": [
     "Elmore Monreale",
     "Dusty White",
     "Clem Robineaux",
     "Gaia Allemand",
     "Antoine Blanc",
     "Ellie Perkins",
     "Reverie W. Tilton"
    ]
   }
  ],
  "raccoglitori": [
   {
    "id": "cacciatore",
    "nome": "Cacciatore di mostri",
    "archetipi": [
     "Cacciatore di mostri",
     "Cacciatore silenzioso",
     "Miliziano in crisi di fede",
     "Scudiero predestinato"
    ],
    "qualita": [
     "Senza paura",
     "Estremamente silenzioso",
     "Maestro d'armi",
     "Implacabile",
     "Spaventoso",
     "Volto amichevole"
    ],
    "abilita": [
     "Spadaccino imbattuto",
     "Ultimo a cadere",
     "Stoico",
     "Agilità sovrumana",
     "Esperto di arma bianca",
     "Tiratore scelto"
    ],
    "alt": [
     "L'ultimo proiettile",
     "Tornato dagli inferi"
    ],
    "fonti": [
     "Manuale · La tavola rotonda",
     "Echoes · La svastica sulla luna",
     "Echoes · Il sole nero",
     "Manuale · Lothar, Lilian ed Etienne",
     "Echoes · Palentos: fiamme sul mare",
     "Echoes · La porta sull'infinito",
     "Echoes · 1722",
     "Manuale · Red Creek"
    ]
   },
   {
    "id": "medium",
    "nome": "Medium",
    "archetipi": [
     "Medium",
     "Santone",
     "Occultista",
     "Sciamano Coyote",
     "Veggente"
    ],
    "qualita": [
     "Superstizioso",
     "Credente",
     "Psichico",
     "Iniziato ai misteri",
     "Spirituale"
    ],
    "abilita": [
     "Voodoo",
     "Visioni oniriche",
     "Maledire",
     "Telepatia",
     "Premonizione",
     "Folklore"
    ],
    "alt": [
     "Il mio prezioso gris-gris",
     "Lo spirito del mio antenato"
    ],
    "fonti": [
     "Echoes · New Orleans 1920",
     "Echoes · La svastica sulla luna",
     "Echoes · 1722",
     "Manuale · Die Koeniger Akademie",
     "Echoes · Palentos: fiamme sul mare"
    ]
   },
   {
    "id": "investigatore",
    "nome": "Investigatore dell'occulto",
    "archetipi": [
     "Giornalista",
     "Pinkerton",
     "Archeologo forense",
     "Studioso di lingue antiche",
     "Antropologo"
    ],
    "qualita": [
     "Alfabetizzato",
     "Progressista",
     "Volto amichevole",
     "Inquisitorio",
     "Ambizioso"
    ],
    "abilita": [
     "Ficcanasare",
     "Interrogare",
     "Storia locale",
     "Investigare",
     "Poliglotta",
     "Risolvere enigmi"
    ],
    "alt": [
     "Ferisce più la penna",
     "Le mie origini lontane"
    ],
    "fonti": [
     "Echoes · New Orleans 1920",
     "Echoes · La svastica sulla luna",
     "Echoes · Il sole nero",
     "Echoes · La porta sull'infinito",
     "Manuale · Lothar, Lilian ed Etienne"
    ]
   },
   {
    "id": "mostro",
    "nome": "Mostro redento",
    "archetipi": [
     "Servo dei Vampiri rinnegato",
     "Costrutto alchemico",
     "Esperimento antropomorfo",
     "Licantropo redento",
     "Redivivo",
     "Vampiro",
     "Lupo Mannaro"
    ],
    "qualita": [
     "Ammaliante",
     "Creato per combattere",
     "Non-morto",
     "Mutaforma",
     "Inquietante",
     "Possente",
     "Occhi nel buio",
     "Pelle maculata",
     "Richiamo del sangue"
    ],
    "abilita": [
     "Agilità sovrumana",
     "Artigli squarcia acciaio",
     "Richiamo terrificante",
     "Intimidire",
     "Forza bruta",
     "Incorporeità"
    ],
    "alt": [
     "Tornato dagli inferi",
     "Esperimento di laboratorio",
     "Volto sfigurato"
    ],
    "fonti": [
     "Echoes · Il sole nero",
     "Echoes · La svastica sulla luna",
     "Manuale · Lothar, Lilian ed Etienne",
     "Manuale · Die Koeniger Akademie",
     "Manuale · Knights of the Round",
     "Echoes · Il branco assetato",
     "Echoes · La porta sull'infinito"
    ]
   }
  ]
 },
 {
  "id": "fiaba",
  "nome": "Fiaba",
  "descrizione": "Animali parlanti, ragazzini e mondi surreali.",
  "nomi": [],
  "raccoglitori": [
   {
    "id": "animale",
    "nome": "Animale",
    "archetipi": [
     "Suricato",
     "Tasso del miele",
     "Ghepardo",
     "Struzzo",
     "Serpente",
     "Gnu",
     "Zebra",
     "Mamba nero",
     "Facocero",
     "Pitone delle rocce"
    ],
    "qualita": [
     "Aggressivo",
     "Pronto all'agguato",
     "Maratoneta",
     "Possente",
     "Imperturbabile",
     "Saggio",
     "Gregario",
     "Sibillino",
     "Senso del pericolo",
     "«È meglio starmi alla larga»"
    ],
    "abilita": [
     "Terrorizzare",
     "Tendere trappole",
     "Nascondersi",
     "Sgattaiolare",
     "Svolazzare",
     "Testa dura",
     "Onnivoro estremo",
     "Sfuggire all'ultimo",
     "Scavare",
     "«Sono più grosso di te»"
    ],
    "alt": [
     "Lunghe corna",
     "Proboscide",
     "Pelle corazzata",
     "Tantissimi denti aguzzi",
     "Ali",
     "Odore pungente",
     "Piume colorate",
     "Veleno",
     "Pelliccia mimetica",
     "Vista notturna"
    ],
    "fonti": [
     "Echoes · Il branco assetato",
     "Manuale · Lothar, Lilian ed Etienne",
     "Manuale · Die Koeniger Akademie"
    ]
   },
   {
    "id": "ragazzino",
    "nome": "Ragazzino con un potere",
    "archetipi": [
     "Monello",
     "Secchiona",
     "Tipa tosta",
     "Asso del basket",
     "Mangione",
     "Ballerina",
     "Figlio di papà",
     "Nerd",
     "Cantante",
     "Amico degli animali"
    ],
    "qualita": [],
    "abilita": [
     "Cacciarsi nei guai",
     "Attirare attenzione",
     "Nascondersi",
     "Sgattaiolare",
     "Sfuggire all'ultimo",
     "Spiare"
    ],
    "alt": [
     "Graffiti animati",
     "Occhiali della realtà",
     "Battuta spiazzante",
     "Prevedere disastri",
     "Super salto",
     "Contatto importante",
     "Voce della Verità",
     "Compagno animale",
     "Nel fumetto accade che..."
    ],
    "fonti": [
     "Echoes · Nel paese dei Farlocchi",
     "Manuale · Sinkapore",
     "Echoes · Kill'em all",
     "Echoes · New Orleans 1920",
     "Manuale · Red Creek",
     "Echoes · Il branco assetato",
     "Manuale · Die Koeniger Akademie"
    ]
   }
  ]
 }
];
