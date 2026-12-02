/**
 * Esempi per la creazione guidata, tratti dal manuale di Not the End
 * (Claudio Pustorino, Fumble GDR), rilasciato in CC BY-NC-SA 3.0 IT.
 * Questi testi restano sotto la stessa licenza.
 */

/** Esempi del capitolo sulla creazione dell'eroe. */
export const ESEMPI = {
  "frasi": [
    "Un vigilante mascherato che vuole riportare la giustizia nel suo quartiere",
    "Un cronista di corte con il pallino per il mistero",
    "Uno schiavo liberato che ha visto l'inferno"
  ],
  "archetipi": [
    "Hacker",
    "Samurai",
    "Truffatore",
    "Mercante",
    "Elfo",
    "Pilota",
    "Occultista",
    "Guerriero nanico",
    "Eletto",
    "Vampiro",
    "Lupo Mannaro",
    "Cavaliere Jedi"
  ],
  "qualita": [
    "Intelligente",
    "Possente",
    "Agile",
    "Inquisitorio",
    "Astuto",
    "Marziale",
    "Terrificante",
    "Intrepido",
    "Glaciale",
    "Attraente",
    "Acculturato",
    "Amichevole"
  ],
  "abilita": [
    "Nascondersi",
    "Hackerare",
    "Interrogare",
    "Meditare",
    "Contrattare",
    "Armi leggere",
    "Combattimento scorretto",
    "Folklore"
  ],
  "alt": [
    {
      "k": "modo",
      "label": "Modi di fare",
      "items": [
        "Agisce prima di pensare",
        "Non sa dire di no",
        "Non nega mai un sorriso",
        "Ha i nervi a fior di pelle",
        "È un cortigiano nato"
      ]
    },
    {
      "k": "oggetto",
      "label": "Oggetti",
      "items": [
        "La mia fidata frusta",
        "Excalibur",
        "Il corno spezzato di mio padre",
        "Il cuore di drago che mi batte nel petto",
        "L'Anello di cui sono il custode"
      ]
    },
    {
      "k": "legame",
      "label": "Legami",
      "items": [
        "I guerrieri della mia tribù",
        "Le strade di Red Creek",
        "Il mio saggio mentore",
        "Lo spirito del mio antenato",
        "I bastardi che hanno ucciso mio marito",
        "Il quartiere che voglio proteggere"
      ]
    },
    {
      "k": "origine",
      "label": "Origini",
      "items": [
        "Figlio della fiamma",
        "Mezzo sangue",
        "Elfo di Bosco Atro",
        "Cherokee",
        "Trovatello",
        "Intoccabile"
      ]
    },
    {
      "k": "trauma",
      "label": "Traumi",
      "items": [
        "Esperimento di laboratorio",
        "Ho visto mia figlia morire",
        "Volto sfigurato",
        "Tornato dagli inferi"
      ]
    }
  ]
};

/** Le cinque ambientazioni del manuale: tratti, risorse e nomi. */
export const AMBIENTAZIONI = [
  {
    "id": "akademie",
    "nome": "Die Koeniger Akademie",
    "archetipi": [
      "Drago",
      "Vampiro",
      "Fantasma",
      "Cervello in un automa a vapore",
      "Nipote di Thor",
      "Erede di Nostradamus",
      "Nano forgiatore",
      "Esploratore marziano",
      "Golem",
      "Principe mummificato"
    ],
    "qualita": [
      "Fuoco nelle vene",
      "Psichico",
      "Iniziato ai misteri",
      "Costrutto",
      "Enorme",
      "Etereo",
      "Geniale",
      "Nobile",
      "Non-morto",
      "Mutaforma"
    ],
    "abilita": [
      "Telepatia",
      "Sputare fiamme",
      "Comprendere il nemico",
      "Distruggere",
      "Linguaggi segreti",
      "Alchimia",
      "Maledire",
      "Incidere rune",
      "Spiare",
      "Levitare"
    ],
    "alt": [
      "Il grimorio del nonno",
      "La corona di argento",
      "Le genti di Nidavellir",
      "È mio di diritto",
      "Scienza folle!",
      "Non funziona così!",
      "Ultimo della mia specie"
    ],
    "risorse": {
      "comuni": [
        "Razioni alimentari",
        "Boccale di birra",
        "Semplice reagente alchemico",
        "Divisa da cadetto",
        "Munizioni per Mauser C96",
        "La chiave di uno sgabuzzino",
        "Una candela eterna",
        "Tanica di gasolio",
        "Un anello di rame",
        "Carta, penna e inchiostro"
      ],
      "rare": [
        "Grappolo di granate a manico",
        "Fulmine in bottiglia",
        "Un rubino puro",
        "Armatura cerimoniale del Duca di Svevia",
        "Lasciapassare K09",
        "Motociclo",
        "Proiettili d'argento",
        "Un pizzico di polvere fatata",
        "Credenza da farmacista",
        "Incantesimo di lettura mentale"
      ],
      "eccezionali": [
        "Una fiala di sangue di un dio norreno",
        "La pietra filosofale",
        "Il codice dello studio di Otto von Bismarck",
        "Un bombardiere Staaken R.VI",
        "Il cervello sotto spirito dell'architetto dell'Accademia"
      ]
    },
    "nomi": [
      "Helmut Heirsch",
      "Konrad Muller",
      "Fritz Grohl",
      "Lucas Heichmann",
      "Denis Zimmermann",
      "Johann von Berenberg",
      "Mathilde Ludendorff",
      "Hanna Gossler",
      "Heinz Pernet",
      "Wilhelm"
    ]
  },
  {
    "id": "sinkapore",
    "nome": "Sinkapore",
    "archetipi": [
      "Hacker",
      "Contrabbandiere",
      "Pilota di Hoverbike",
      "Tecno-marine",
      "Androide da compagnia",
      "Maestro di Muay Thai",
      "Chirurgo",
      "Ingegnere",
      "B-ver",
      "Squalo della finanza"
    ],
    "qualita": [
      "Intuitivo",
      "Smanettone",
      "Imprevedibile",
      "Fulmineo",
      "Uomo di mondo",
      "Distaccato",
      "Figlio di papà",
      "Empatico",
      "Letale",
      "Bio-ingegnerizzato"
    ],
    "abilita": [
      "Assemblare",
      "Immersioni",
      "Sabotare",
      "Assassinare",
      "Armi di precisione",
      "Convincere",
      "Esplosivi",
      "Droghe",
      "Parkour",
      "Strutture aziendali"
    ],
    "alt": [
      "Coscienza dissolta nella rete",
      "Synthomuscoli potenziati",
      "Occhi bioelettronici FocusPlus X5",
      "Più freddo di un robot",
      "Meglio le macchine che gli uomini",
      "I clienti di Mama Lee",
      "Gli infami della K.E.N.G. Korps",
      "Anarchia!",
      "Disumano"
    ],
    "risorse": {
      "comuni": [
        "Beni di consumo recapitabili via drone",
        "Hoverbike di seconda mano",
        "Smart-eye",
        "Cibo sintetico",
        "Pistola registrata",
        "Una dose di droga tagliata (male)",
        "Una molotov",
        "Arto meccanico",
        "Documento falso",
        "Passaggio su chiatta a motore"
      ],
      "rare": [
        "Fucile da cecchino non registrato",
        "Chirurgia subdermale d'avanguardia",
        "Inviti al party dell'anno",
        "Un chilo di stimolante Exta-6 purissimo",
        "Un appartamento spazioso",
        "Teslamborghini HT2 “Firestorm”",
        "Smoking in fibra di kevlar firmato da Sabatini",
        "Milioni di followers",
        "Drone da spionaggio",
        "Foto compromettenti di un pezzo grosso"
      ],
      "eccezionali": [
        "Il virus “Oblivion” che ti cancella dalla rete",
        "Una testata nucleare",
        "Il cuore di una A.I.",
        "L'algoritmo di volo della Dragonfly Express",
        "L'atto di proprietà di un grattacielo"
      ]
    },
    "nomi": [
      "Tarini Ninjabi",
      "Jackie Zheng",
      "Darren Tehko",
      "Nor Hafiz",
      "Gabriel Quan",
      "dott. Ming-Jo Zhi",
      "Kelly Pahat",
      "Dominic Tan Jun",
      "Mei Peterson",
      "Kevin Kapoor",
      "“Strawb3rry”",
      "“Log4n”",
      "“BrightGuy”"
    ]
  },
  {
    "id": "knights",
    "nome": "Knights of the Round",
    "archetipi": [
      "Figlio del Drago",
      "Condottiero",
      "Paladino",
      "Cercatore",
      "Pilota",
      "Stratega",
      "Scienziato",
      "Stregone",
      "Fatato",
      "Nobile"
    ],
    "qualita": [
      "Onorevole",
      "Coraggioso",
      "Magia elementale",
      "Resistente",
      "Affidabile",
      "Competitivo",
      "Calmo",
      "Corazzato",
      "Arrogante",
      "Cupo"
    ],
    "abilita": [
      "Difendere i deboli",
      "Pilotare",
      "Trovare la via",
      "Incenerire",
      "Mutaforma",
      "Sopportare",
      "Illusioni",
      "Spronare",
      "Combattere allo stremo",
      "Soppesare le parole"
    ],
    "alt": [
      "Holy Grail",
      "Infinite Joust",
      "Burning Cutter",
      "Linea di sangue",
      "Traditore",
      "Respiro del Drago",
      "Armi ad attivazione vocale",
      "Uniamoci!"
    ],
    "risorse": {
      "comuni": [
        "Spade",
        "Armature",
        "Cavalcature",
        "Corde",
        "Cristalli di luce",
        "Bacchette",
        "Attrezzi per riparare",
        "Erbe curative"
      ],
      "rare": [
        "Sensori per le radiazioni del Respiro",
        "Sfere di cristallo",
        "Catalizzatori magici",
        "Comunicatori",
        "Anello con sigillo reale",
        "Lance alchemiche"
      ],
      "eccezionali": [
        "Knight",
        "Castello volante",
        "Scaglie di Drago",
        "Sangue di Drago"
      ]
    },
    "nomi": [
      "Anna",
      "Bors",
      "Elaine",
      "Gareth",
      "Hector",
      "Hisolde",
      "Lionel",
      "Morgause"
    ],
    "knight": [
      "Armorak",
      "Belveder",
      "Burner",
      "Key",
      "Leo the Grand",
      "Tris Tran",
      "Uriel"
    ]
  },
  {
    "id": "redcreek",
    "nome": "Red Creek",
    "archetipi": [
      "Sceriffo",
      "Medico",
      "Cacciatore",
      "Scout Navajo",
      "Predicatore",
      "Pioniere",
      "Uomo della medicina",
      "Vedova",
      "Imbonitore",
      "Bandito"
    ],
    "qualita": [
      "Rispettabile",
      "Istruito",
      "Eroe di guerra",
      "Sangue Navajo",
      "Integerrimo",
      "Convincente",
      "Ricco",
      "Devoto",
      "Contrattatore",
      "Svelto"
    ],
    "abilita": [
      "Sparare",
      "Seguire tracce",
      "Le riserve indiane",
      "Calmare gli animi",
      "Attaccare briga",
      "Il deserto roccioso",
      "Provocare",
      "Esplosivi",
      "Attirare attenzione",
      "Cavalcare"
    ],
    "alt": [
      "Fiuto per il pericolo",
      "Nato sulla frontiera",
      "L'ultimo proiettile",
      "Il Winchester di mio padre",
      "Il mio fido destriero Smokey",
      "La terra dei miei avi",
      "Il villaggio di Copper Hill",
      "La banda di Black Hoff",
      "Viva il IX reggimento cavalleria!",
      "Troverò la vena madre!"
    ],
    "risorse": {
      "comuni": [
        "Lanterna a petrolio",
        "Carne essiccata",
        "Ronzino",
        "Pistola",
        "Lasso",
        "Branda da campo",
        "Tabacco",
        "Piccone",
        "Canoa",
        "Cane addestrato"
      ],
      "rare": [
        "Accampamento segreto nel canyon",
        "Dinamite",
        "Mitragliatrice Gatling",
        "Cavallo purosangue",
        "Borsa da medico",
        "Indicazioni per il covo dei Dalton",
        "Pepita d'oro",
        "Abito di alta sartoria",
        "Ufficio telegrafico",
        "Motore a scoppio"
      ],
      "eccezionali": [
        "Una cassaforte della Western Union",
        "Una raccomandazione del Governatore",
        "L'atto di proprietà di una miniera",
        "Una promessa di sangue di Capo Hok'ee",
        "Un treno blindato"
      ]
    },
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
    "id": "tavola",
    "nome": "La tavola rotonda",
    "archetipi": [
      "Re di Britannia",
      "Stregone",
      "Cavaliere",
      "Fata",
      "Giullare",
      "Cercatore",
      "Guardiano",
      "Cacciatore di mostri",
      "Campione",
      "Cantastorie"
    ],
    "qualita": [
      "Nobile",
      "Traditore",
      "Puro",
      "Coraggioso",
      "Onorevole",
      "Spadaccino",
      "Stratega",
      "Onesto",
      "Valoroso",
      "Fedele"
    ],
    "abilita": [
      "Guidare gli altri",
      "Conoscenze proibite",
      "Ingannare",
      "Duellare",
      "Mantenere la parola",
      "Trovare tracce",
      "Profetizzare",
      "Mutare forma",
      "Resistere alla tentazione",
      "Combattere"
    ],
    "alt": [
      "Excalibur",
      "Figlio di una fata",
      "Respiro del Drago",
      "Pendragon",
      "Uno contro cento"
    ],
    "risorse": {
      "comuni": [
        "Spada",
        "Armatura",
        "Cavallo da guerra",
        "Scudo",
        "Lancia"
      ],
      "rare": [
        "Sfera di cristallo",
        "Castello",
        "Pietre fatate",
        "Scacchiera",
        "Stendardo reale",
        "Pegno di una dama"
      ],
      "eccezionali": [
        "Excalibur",
        "Anello di Nimue",
        "Sangue di drago",
        "Graal",
        "Ciocca di una fata"
      ]
    },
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
  }
];

/**
 * Schede d'esempio. Ogni tratto è [posizione nell'alveare, testo, tipo, alternativo?].
 * Le schede di Play with Pride restano fuori finché La Gilda non dà il permesso.
 */
export const SCHEDE = [
  {
    "gruppo": "Gli eroi del manuale",
    "schede": [
      {
        "id": "lothar",
        "nome": "Lothar",
        "arch": "Cacciatore di taglie",
        "frase": "Un cacciatore di taglie con un grande senso della giustizia e il cuore indurito da molte battaglie",
        "tratti": [
          [
            0,
            "Cacciatore di taglie",
            "archetipo"
          ],
          [
            1,
            "Astuto",
            "qualita"
          ],
          [
            2,
            "Veterano",
            "qualita"
          ],
          [
            3,
            "Spaventoso",
            "qualita"
          ],
          [
            7,
            "Investigare",
            "abilita"
          ],
          [
            8,
            "Passare inosservato",
            "abilita"
          ],
          [
            9,
            "Interrogare",
            "abilita"
          ],
          [
            10,
            "Tirare con l'arco",
            "abilita"
          ]
        ],
        "risorse": [
          "Manette in metallo",
          "Arco e frecce",
          "Vestiti robusti",
          "Licenza da cacciatore di taglie",
          "50 Monete"
        ]
      },
      {
        "id": "lilian",
        "nome": "Lilian",
        "arch": "Sacerdotessa",
        "frase": "Una sacerdotessa dall'animo gentile mossa dal desiderio di appellarsi alla natura migliore delle persone",
        "tratti": [
          [
            0,
            "Sacerdotessa",
            "archetipo"
          ],
          [
            1,
            "Rispettabile",
            "qualita"
          ],
          [
            2,
            "Gentile",
            "qualita"
          ],
          [
            5,
            "Istruita",
            "qualita"
          ],
          [
            8,
            "Diplomazia",
            "abilita"
          ],
          [
            12,
            "Porgi l'altra guancia",
            "abilita",
            "modo"
          ],
          [
            15,
            "Guarire",
            "abilita"
          ],
          [
            17,
            "Storia locale",
            "abilita"
          ]
        ],
        "risorse": [
          "Abiti talari",
          "Simbolo di San Galeno in argento",
          "Borsa da guaritrice",
          "Erbe medicinali",
          "Carta pregiata e inchiostro"
        ]
      },
      {
        "id": "etienne",
        "nome": "Etienne",
        "arch": "Redivivo",
        "frase": "Un redivivo tornato dalla morte per vendicare l'efferato assassinio di sua moglie",
        "tratti": [
          [
            0,
            "Redivivo",
            "archetipo"
          ],
          [
            1,
            "Possente",
            "qualita"
          ],
          [
            2,
            "Implacabile",
            "qualita"
          ],
          [
            3,
            "Inquietante",
            "qualita"
          ],
          [
            7,
            "Asce",
            "abilita"
          ],
          [
            8,
            "Forza bruta",
            "abilita"
          ],
          [
            9,
            "Intimidire",
            "abilita"
          ],
          [
            10,
            "Quei bastardi assassini",
            "abilita",
            "legame"
          ]
        ],
        "risorse": [
          "Accetta da boscaiolo",
          "Abiti consunti",
          "Lettera di Igritte",
          "Fazzoletto insanguinato",
          "Fede nuziale"
        ]
      }
    ]
  },
  {
    "gruppo": "Die Koeniger Akademie",
    "schede": [
      {
        "id": "axares",
        "nome": "Axares",
        "arch": "Drago",
        "tratti": [
          [
            0,
            "Drago",
            "archetipo"
          ],
          [
            1,
            "Selvaggia",
            "qualita"
          ],
          [
            2,
            "Fuoco nel sangue",
            "qualita"
          ],
          [
            3,
            "Possente",
            "qualita"
          ],
          [
            8,
            "Sputare fiamme",
            "abilita"
          ],
          [
            9,
            "Distruggere",
            "abilita"
          ],
          [
            11,
            "Volare",
            "abilita"
          ],
          [
            12,
            "Conoscere gli elementi",
            "abilita"
          ]
        ]
      },
      {
        "id": "goran",
        "nome": "Goran Radomir R.I.P.",
        "arch": "Fantasma",
        "tratti": [
          [
            0,
            "Fantasma",
            "archetipo"
          ],
          [
            1,
            "Psichico",
            "qualita"
          ],
          [
            2,
            "Etereo",
            "qualita"
          ],
          [
            3,
            "Empatico",
            "qualita"
          ],
          [
            7,
            "Manifestare paure",
            "abilita"
          ],
          [
            8,
            "Incorporeità",
            "abilita"
          ],
          [
            9,
            "Smascherare falsità",
            "abilita"
          ],
          [
            10,
            "Essere silenzioso",
            "abilita"
          ]
        ]
      },
      {
        "id": "heisenthal",
        "nome": "Dr. Hans Heisenthal",
        "arch": "Cervello in un automa a vapore",
        "tratti": [
          [
            0,
            "Cervello in un automa a vapore",
            "archetipo"
          ],
          [
            1,
            "Complicato",
            "qualita"
          ],
          [
            3,
            "Enorme",
            "qualita"
          ],
          [
            6,
            "Geniale",
            "qualita"
          ],
          [
            9,
            "Affrontare gruppi",
            "abilita"
          ],
          [
            11,
            "Trasportare",
            "abilita"
          ],
          [
            17,
            "Argomentare",
            "abilita"
          ],
          [
            18,
            "Non so perché ma funziona!",
            "abilita"
          ]
        ]
      }
    ]
  },
  {
    "gruppo": "Sinkapore",
    "schede": [
      {
        "id": "chingstar",
        "nome": "Chingstar",
        "arch": "Influencer",
        "tratti": [
          [
            0,
            "Influencer",
            "archetipo"
          ],
          [
            1,
            "Convincente",
            "qualita"
          ],
          [
            3,
            "Famosa",
            "qualita"
          ],
          [
            5,
            "Spericolata",
            "qualita"
          ],
          [
            8,
            "Sfruttare i social media",
            "abilita"
          ],
          [
            9,
            "Attirare l'attenzione",
            "abilita"
          ],
          [
            13,
            "Acrobazie",
            "abilita"
          ],
          [
            15,
            "Pilotare",
            "abilita"
          ]
        ]
      },
      {
        "id": "najib",
        "nome": "Detective Nicky Najib",
        "arch": "Detective privato",
        "tratti": [
          [
            0,
            "Detective privato",
            "archetipo"
          ],
          [
            1,
            "Arguto",
            "qualita"
          ],
          [
            2,
            "Occhio lungo",
            "qualita"
          ],
          [
            3,
            "Rassicurante",
            "qualita"
          ],
          [
            7,
            "Colpire dove fa male",
            "abilita"
          ],
          [
            8,
            "Trovare tracce",
            "abilita"
          ],
          [
            9,
            "Farsi degli amici",
            "abilita"
          ],
          [
            12,
            "Drone-spia 27-L",
            "abilita"
          ]
        ]
      },
      {
        "id": "korim",
        "nome": "Lee “Y1M1” Korim",
        "arch": "Hacker",
        "tratti": [
          [
            0,
            "Hacker",
            "archetipo"
          ],
          [
            1,
            "Paranoico",
            "qualita"
          ],
          [
            3,
            "Sempre connesso",
            "qualita"
          ],
          [
            6,
            "Intelligente",
            "qualita"
          ],
          [
            8,
            "Sistemi di sicurezza",
            "abilita"
          ],
          [
            9,
            "Spiare",
            "abilita"
          ],
          [
            13,
            "Intrusione",
            "abilita"
          ],
          [
            18,
            "Crittografia",
            "abilita"
          ]
        ]
      }
    ]
  },
  {
    "gruppo": "Knights of the Round",
    "schede": [
      {
        "id": "percy",
        "nome": "Percy",
        "arch": "Cercatore",
        "tratti": [
          [
            0,
            "Cercatore",
            "archetipo"
          ],
          [
            1,
            "Insicuro",
            "qualita"
          ],
          [
            2,
            "Acqua",
            "qualita"
          ],
          [
            5,
            "Puro",
            "qualita"
          ],
          [
            8,
            "Adattarsi",
            "abilita"
          ],
          [
            12,
            "Mutevole",
            "abilita"
          ],
          [
            13,
            "Difendere i deboli",
            "abilita"
          ],
          [
            15,
            "Trovare la verità",
            "abilita"
          ]
        ]
      },
      {
        "id": "lotte",
        "nome": "Lotte",
        "arch": "Rivale",
        "tratti": [
          [
            0,
            "Rivale",
            "archetipo"
          ],
          [
            1,
            "Roccia",
            "qualita"
          ],
          [
            2,
            "Incorruttibile",
            "qualita"
          ],
          [
            3,
            "Sicura",
            "qualita"
          ],
          [
            7,
            "Infinite Joust",
            "abilita"
          ],
          [
            8,
            "Resistere",
            "abilita"
          ],
          [
            9,
            "La verità non ha gradazioni",
            "abilita"
          ],
          [
            11,
            "Soppesare ogni parola",
            "abilita"
          ]
        ]
      },
      {
        "id": "arthur",
        "nome": "Arthur",
        "arch": "Leader",
        "tratti": [
          [
            0,
            "Leader",
            "archetipo"
          ],
          [
            1,
            "Paranoico",
            "qualita"
          ],
          [
            2,
            "Fuoco",
            "qualita"
          ],
          [
            6,
            "Condottiero",
            "qualita"
          ],
          [
            8,
            "Testa calda",
            "abilita"
          ],
          [
            9,
            "Combattere allo stremo",
            "abilita"
          ],
          [
            12,
            "Incenerire",
            "abilita"
          ],
          [
            18,
            "Spronare",
            "abilita"
          ]
        ]
      }
    ]
  },
  {
    "gruppo": "Red Creek",
    "schede": [
      {
        "id": "peterson",
        "nome": "Ms. Olivia Peterson",
        "arch": "Vedova",
        "tratti": [
          [
            0,
            "Vedova",
            "archetipo"
          ],
          [
            1,
            "Lavoratrice",
            "qualita"
          ],
          [
            4,
            "Rispettabile",
            "qualita"
          ],
          [
            6,
            "Amica di tutti",
            "qualita"
          ],
          [
            7,
            "Perseverare",
            "abilita"
          ],
          [
            8,
            "Vita nel ranch",
            "abilita"
          ],
          [
            16,
            "Farsi ascoltare",
            "abilita"
          ],
          [
            17,
            "Tradizioni Navajo",
            "abilita"
          ]
        ]
      },
      {
        "id": "caldwell",
        "nome": "Tommy Caldwell",
        "arch": "Cowboy",
        "tratti": [
          [
            0,
            "Cowboy",
            "archetipo"
          ],
          [
            1,
            "Nato e cresciuto a Red Creek",
            "qualita"
          ],
          [
            5,
            "Genuino",
            "qualita"
          ],
          [
            6,
            "Impetuoso",
            "qualita"
          ],
          [
            9,
            "Cavarsela da solo",
            "abilita"
          ],
          [
            13,
            "Addestrare animali",
            "abilita"
          ],
          [
            17,
            "Affrontare ingiustizie",
            "abilita"
          ],
          [
            18,
            "Fare rissa",
            "abilita"
          ]
        ]
      },
      {
        "id": "maddox",
        "nome": "William “Silvertongue” Maddox",
        "arch": "Baro",
        "tratti": [
          [
            0,
            "Baro",
            "archetipo"
          ],
          [
            4,
            "Svelto di mano",
            "qualita"
          ],
          [
            5,
            "Convincente",
            "qualita"
          ],
          [
            6,
            "Sorridente",
            "qualita"
          ],
          [
            13,
            "Farsi aiutare da chi è più grosso",
            "abilita"
          ],
          [
            14,
            "Estrazione rapida",
            "abilita"
          ],
          [
            16,
            "Gioco d'azzardo",
            "abilita"
          ],
          [
            17,
            "Sedurre",
            "abilita"
          ]
        ]
      }
    ]
  }
];
