/**
 * Raccoglitori per genere: «faccio il mago», «faccio l'hacker».
 * raccoglitori: parole del manuale di Not the End e di Echoes (CC BY-NC-SA 3.0 IT), con la raccolta completa
 * e le fonti parola per parola nel documento «Raccoglitore».
 * famiglie e ruoli: proposte scritte per questo sistema (un archetipo, 3 qualità e 4 abilità per ruolo),
 * non vengono dal manuale. Ogni famiglia indica i raccoglitori da cui prende le parole delle fonti.
 * File generato da costruisci.py: per cambiarlo si cambiano le definizioni e si rigenera.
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
    "Die Koeniger Akademie (manuale)",
    "La prima fiaccola (Echoes)",
    "esempi del manuale",
    "La tavola rotonda (manuale)",
    "Knights of the Round (manuale)"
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
    "esempi del manuale",
    "Knights of the Round (manuale)",
    "La tavola rotonda (manuale)",
    "Palentos: fiamme sul mare (Echoes)",
    "La prima fiaccola (Echoes)"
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
    "esempi del manuale",
    "1722 (Echoes)",
    "La prima fiaccola (Echoes)",
    "La tavola rotonda (manuale)",
    "Sinkapore (manuale)"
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
    "La prima fiaccola (Echoes)",
    "esempi del manuale",
    "Sinkapore (manuale)",
    "La tavola rotonda (manuale)",
    "1722 (Echoes)"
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
    "esempi del manuale",
    "La tavola rotonda (manuale)",
    "Red Creek (manuale)",
    "La prima fiaccola (Echoes)",
    "Palentos: fiamme sul mare (Echoes)"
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
    "La tavola rotonda (manuale)",
    "esempi del manuale",
    "La prima fiaccola (Echoes)",
    "New Orleans 1920 (Echoes)"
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
    "Knights of the Round (manuale)",
    "La prima fiaccola (Echoes)",
    "Die Koeniger Akademie (manuale)",
    "La tavola rotonda (manuale)",
    "Palentos: fiamme sul mare (Echoes)"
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
    "Die Koeniger Akademie (manuale)",
    "esempi del manuale",
    "Knights of the Round (manuale)",
    "La tavola rotonda (manuale)",
    "La prima fiaccola (Echoes)"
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
    "Die Koeniger Akademie (manuale)",
    "La prima fiaccola (Echoes)",
    "Sinkapore (manuale)",
    "esempi del manuale"
   ]
  }
 ],
 "ambientazioni": [
  "tavola",
  "knights",
  "akademie"
 ],
 "schede": [
  "Gli eroi del manuale",
  "Die Koeniger Akademie",
  "Knights of the Round"
 ],
 "famiglie": [
  {"id": "magia", "nome": "Magia", "raccoglitori": ["mago"], "ruoli": [
    {"id": "mago", "nome": "Mago", "qualita": ["Colto", "Distaccato", "Sesto senso"], "abilita": ["Lanciare incantesimi", "Leggere rune antiche", "Riconoscere la magia", "Conoscenze proibite"]},
    {"id": "strega", "nome": "Strega", "qualita": ["Scaltra", "Indipendente", "Legata alla luna"], "abilita": ["Pozioni", "Maledire", "Parlare con i gatti", "Erbe e radici"]},
    {"id": "negromante", "nome": "Negromante", "qualita": ["Gelido", "Ossessionato", "Inquietante"], "abilita": ["Evocare i morti", "Parlare con gli spiriti", "Animare le ossa", "Rituali di sangue"]},
    {"id": "alchimista", "nome": "Alchimista", "qualita": ["Metodico", "Curioso", "Mani ferme"], "abilita": ["Distillare elisir", "Trasmutare metalli", "Riconoscere veleni", "Polveri esplosive"]},
    {"id": "druido", "nome": "Druido", "qualita": ["Selvatico", "Saggio", "Placido"], "abilita": ["Parlare con le bestie", "Mutare forma", "Far crescere le piante", "Leggere il tempo"]},
    {"id": "evocatore", "nome": "Evocatore", "qualita": ["Ambizioso", "Carismatico", "Imprudente"], "abilita": ["Evocare creature", "Patti con gli spiriti", "Cerchi di protezione", "Domare le evocazioni"]},
    {"id": "illusionista", "nome": "Illusionista", "qualita": ["Teatrale", "Imprevedibile", "Ingannevole"], "abilita": ["Illusioni", "Cambiare aspetto", "Distrarre", "Giochi di prestigio"]},
    {"id": "runomante", "nome": "Runomante", "qualita": ["Silenzioso", "Tenace", "Erudito"], "abilita": ["Incidere rune", "Scudi magici", "Decifrare simboli", "Lavorare la pietra"]},
    {"id": "veggente", "nome": "Veggente", "qualita": ["Enigmatico", "Empatico", "Fragile"], "abilita": ["Profetizzare", "Leggere le carte", "Sogni rivelatori", "Riconoscere le bugie"]},
    {"id": "apprendista-mago", "nome": "Apprendista mago", "qualita": ["Entusiasta", "Distratto", "Promettente"], "abilita": ["Piccoli incantesimi", "Studiare in fretta", "Sgattaiolare", "Curiosare nei libri"]},
    {"id": "mago-del-fuoco", "nome": "Mago del fuoco", "qualita": ["Impetuoso", "Orgoglioso", "Fuoco nel sangue"], "abilita": ["Palle di fuoco", "Resistere al calore", "Intimidire", "Accendere qualsiasi cosa"]},
    {"id": "incantatrice", "nome": "Incantatrice", "qualita": ["Affascinante", "Manipolatrice", "Raffinata"], "abilita": ["Ammaliare", "Incantesimi del sonno", "Leggere i desideri", "Danzare"]}
  ]},
  {"id": "armi", "nome": "Armi", "raccoglitori": ["guerriero"], "ruoli": [
    {"id": "guerriero", "nome": "Guerriero", "qualita": ["Possente", "Leale", "Instancabile"], "abilita": ["Spada e scudo", "Forza bruta", "Resistere al dolore", "Tattica"]},
    {"id": "cavaliere", "nome": "Cavaliere", "qualita": ["Nobile d'animo", "Coraggioso", "Orgoglioso"], "abilita": ["Combattere a cavallo", "Lancia", "Etichetta di corte", "Proteggere i deboli"]},
    {"id": "mercenario", "nome": "Mercenario", "qualita": ["Cinico", "Pratico", "Veterano"], "abilita": ["Armi d'ogni tipo", "Trattare il prezzo", "Sopravvivere", "Fiutare un'imboscata"]},
    {"id": "gladiatore", "nome": "Gladiatore", "qualita": ["Spettacolare", "Feroce", "Ostinato"], "abilita": ["Rete e tridente", "Infiammare la folla", "Combattimento scorretto", "Incassare colpi"]},
    {"id": "guardia-del-corpo", "nome": "Guardia del corpo", "qualita": ["Vigile", "Fedele", "Imponente"], "abilita": ["Fare da scudo", "Notare minacce", "Disarmare", "Intimidire con lo sguardo"]},
    {"id": "arciere", "nome": "Arciere", "qualita": ["Paziente", "Occhio di falco", "Calmo"], "abilita": ["Tirare con l'arco", "Mirare lontano", "Appostarsi", "Costruire frecce"]},
    {"id": "barbaro", "nome": "Barbaro", "qualita": ["Selvaggio", "Indomabile", "Sincero"], "abilita": ["Ascia a due mani", "Furia", "Resistere al gelo", "Urlo di guerra"]},
    {"id": "maestro-d-armi", "nome": "Maestro d'armi", "qualita": ["Disciplinato", "Severo", "Esperto"], "abilita": ["Insegnare", "Studiare l'avversario", "Armi da duello", "Contrattacco"]},
    {"id": "duellante", "nome": "Duellante", "qualita": ["Elegante", "Spavaldo", "Rapido"], "abilita": ["Stocco", "Provocare", "Schivare", "Schermaglie verbali"]},
    {"id": "guardiano-delle-mura", "nome": "Guardiano delle mura", "qualita": ["Attento", "Insonne", "Tutto d'un pezzo"], "abilita": ["Fare la guardia", "Riconoscere i volti", "Dare l'allarme", "Balestra"]},
    {"id": "scudiero", "nome": "Scudiero", "qualita": ["Volenteroso", "Umile", "Ingenuo"], "abilita": ["Curare i cavalli", "Riparare armature", "Seguire ordini", "Correre veloce"]},
    {"id": "lanciere", "nome": "Lanciere", "qualita": ["Ordinato", "Saldo", "Compatto"], "abilita": ["Lancia lunga", "Formazione a falange", "Fermare una carica", "Marciare a lungo"]}
  ]},
  {"id": "strade", "nome": "Strade e boschi", "raccoglitori": ["ranger"], "ruoli": [
    {"id": "ranger", "nome": "Ranger", "qualita": ["Solitario", "Attento", "Resistente"], "abilita": ["Seguire tracce", "Arco lungo", "Muoversi nei boschi", "Accamparsi"]},
    {"id": "cacciatore", "nome": "Cacciatore", "qualita": ["Paziente", "Silenzioso", "Spietato"], "abilita": ["Trappole", "Leggere le impronte", "Scuoiare", "Lancia da caccia"]},
    {"id": "esploratore", "nome": "Esploratore", "qualita": ["Curioso", "Intrepido", "Ottimista"], "abilita": ["Orientarsi", "Arrampicarsi", "Cartografia", "Lingue straniere"]},
    {"id": "guida-di-montagna", "nome": "Guida di montagna", "qualita": ["Prudente", "Robusto", "Taciturno"], "abilita": ["Scalare", "Prevedere valanghe", "Sopportare il gelo", "Corde e nodi"]},
    {"id": "pastore", "nome": "Pastore", "qualita": ["Mite", "Testardo", "Vigile"], "abilita": ["Badare al gregge", "Fionda", "Prevedere il tempo", "Fischiare ai cani"]},
    {"id": "bracconiere", "nome": "Bracconiere", "qualita": ["Furtivo", "Astuto", "Insolente"], "abilita": ["Lacci e tagliole", "Nascondersi", "Muoversi di notte", "Raccontare frottole"]},
    {"id": "falconiere", "nome": "Falconiere", "qualita": ["Fiero", "Occhio acuto", "Solitario"], "abilita": ["Addestrare rapaci", "Cacciare col falco", "Leggere il cielo", "Fischi e richiami"]},
    {"id": "erborista", "nome": "Erborista", "qualita": ["Gentile", "Osservatore", "Riservato"], "abilita": ["Riconoscere le piante", "Unguenti", "Calmare il dolore", "Veleni naturali"]},
    {"id": "viandante", "nome": "Viandante", "qualita": ["Libero", "Adattabile", "Misterioso"], "abilita": ["Camminare a lungo", "Raccontare storie", "Arrangiarsi", "Trovare riparo"]},
    {"id": "boscaiolo", "nome": "Boscaiolo", "qualita": ["Robusto", "Semplice", "Generoso"], "abilita": ["Ascia", "Abbattere alberi", "Costruire capanne", "Sentire i rumori del bosco"]}
  ]},
  {"id": "ombre", "nome": "Ombre", "raccoglitori": ["ladro"], "ruoli": [
    {"id": "ladro", "nome": "Ladro", "qualita": ["Agile", "Furbo", "Opportunista"], "abilita": ["Scassinare", "Borseggiare", "Arrampicarsi sui tetti", "Sparire nella folla"]},
    {"id": "assassino", "nome": "Assassino", "qualita": ["Freddo", "Letale", "Senza volto"], "abilita": ["Pugnali", "Veleni", "Pedinare", "Travestimenti"]},
    {"id": "spia", "nome": "Spia", "qualita": ["Camaleontico", "Discreto", "Memoria di ferro"], "abilita": ["Origliare", "Codici segreti", "Mentire", "Farsi amici"]},
    {"id": "borsaiolo", "nome": "Borsaiolo", "qualita": ["Svelto", "Sfacciato", "Simpatico"], "abilita": ["Mani leste", "Distrarre", "Scappare tra i vicoli", "Riconoscere i polli"]},
    {"id": "contrabbandiere", "nome": "Contrabbandiere", "qualita": ["Spregiudicato", "Affidabile", "Sangue freddo"], "abilita": ["Nascondere merci", "Corrompere guardie", "Sentieri segreti", "Navigare di notte"]},
    {"id": "scassinatore", "nome": "Scassinatore", "qualita": ["Meticoloso", "Taciturno", "Dita sensibili"], "abilita": ["Grimaldelli", "Disinnescare trappole", "Casseforti", "Muoversi al buio"]},
    {"id": "truffatore", "nome": "Truffatore", "qualita": ["Eloquente", "Sfrontato", "Affascinante"], "abilita": ["Raggirare", "Falsificare documenti", "Recitare", "Gioco delle tre carte"]},
    {"id": "ricettatore", "nome": "Ricettatore", "qualita": ["Diffidente", "Calcolatore", "Ben informato"], "abilita": ["Stimare oggetti", "Contrattare", "Contatti nel sottobosco", "Nascondere refurtiva"]},
    {"id": "bandito", "nome": "Bandito", "qualita": ["Spavaldo", "Brutale", "Generoso con i poveri"], "abilita": ["Agguati", "Cavalcare", "Minacciare", "Nascondersi nei boschi"]},
    {"id": "capo-della-gilda", "nome": "Capo della gilda", "qualita": ["Autorevole", "Spietato", "Previdente"], "abilita": ["Comandare i ladri", "Ricattare", "Rete di informatori", "Pianificare colpi"]}
  ]},
  {"id": "fede", "nome": "Fede", "raccoglitori": ["sacerdote"], "ruoli": [
    {"id": "sacerdote", "nome": "Sacerdote", "qualita": ["Rispettabile", "Compassionevole", "Istruito"], "abilita": ["Guarire", "Benedire", "Predicare", "Storia sacra"]},
    {"id": "paladino", "nome": "Paladino", "qualita": ["Integerrimo", "Ardente", "Protettivo"], "abilita": ["Spada benedetta", "Scacciare il male", "Ispirare", "Imporre le mani"]},
    {"id": "monaco", "nome": "Monaco", "qualita": ["Sereno", "Frugale", "Contemplativo"], "abilita": ["Meditare", "Lotta a mani nude", "Copiare manoscritti", "Coltivare l'orto"]},
    {"id": "inquisitore", "nome": "Inquisitore", "qualita": ["Implacabile", "Sospettoso", "Severo"], "abilita": ["Interrogare", "Smascherare falsità", "Processi", "Riconoscere gli eretici"]},
    {"id": "pellegrino", "nome": "Pellegrino", "qualita": ["Devoto", "Resistente", "Umile"], "abilita": ["Viaggiare a piedi", "Chiedere ospitalità", "Reliquie", "Pregare"]},
    {"id": "eremita", "nome": "Eremita", "qualita": ["Saggio", "Burbero", "Solitario"], "abilita": ["Rimedi naturali", "Digiunare", "Leggere i segni", "Vivere di poco"]},
    {"id": "esorcista", "nome": "Esorcista", "qualita": ["Tenace", "Imperturbabile", "Segnato dal male"], "abilita": ["Scacciare demoni", "Riconoscere possessioni", "Latino antico", "Acqua santa"]},
    {"id": "guaritore", "nome": "Guaritore", "qualita": ["Gentile", "Premuroso", "Mani calde"], "abilita": ["Curare ferite", "Erbe medicinali", "Assistere i parti", "Consolare"]},
    {"id": "profeta", "nome": "Profeta", "qualita": ["Visionario", "Ispirato", "Instabile"], "abilita": ["Visioni", "Parlare alle folle", "Interpretare i sogni", "Smuovere le coscienze"]},
    {"id": "custode-del-tempio", "nome": "Custode del tempio", "qualita": ["Vigile", "Fedele", "Anziano"], "abilita": ["Passaggi segreti", "Proteggere le reliquie", "Antichi riti", "Bastone da combattimento"]}
  ]},
  {"id": "corte", "nome": "Corte", "raccoglitori": ["nobile"], "ruoli": [
    {"id": "nobile", "nome": "Nobile", "qualita": ["Altezzoso", "Raffinato", "Influente"], "abilita": ["Etichetta", "Politica", "Comandare", "Equitazione"]},
    {"id": "principessa", "nome": "Principessa", "qualita": ["Determinata", "Graziosa", "Coraggiosa"], "abilita": ["Diplomazia", "Parlare tre lingue", "Danza di corte", "Scherma"]},
    {"id": "erede-al-trono", "nome": "Erede al trono", "qualita": ["Impaziente", "Viziato", "Carismatico"], "abilita": ["Farsi obbedire", "Intrighi di corte", "Scherma", "Storia della dinastia"]},
    {"id": "consigliere", "nome": "Consigliere", "qualita": ["Prudente", "Machiavellico", "Lungimirante"], "abilita": ["Consigliare il re", "Leggere le persone", "Leggi del regno", "Mettere zizzania"]},
    {"id": "ambasciatore", "nome": "Ambasciatore", "qualita": ["Diplomatico", "Cortese", "Poliglotta"], "abilita": ["Negoziare", "Usanze straniere", "Mantenere la calma", "Banchetti di stato"]},
    {"id": "giullare", "nome": "Giullare", "qualita": ["Irriverente", "Arguto", "Malinconico"], "abilita": ["Battute taglienti", "Acrobazie", "Giocoleria", "Dire verità scomode"]},
    {"id": "ciambellano", "nome": "Ciambellano", "qualita": ["Pignolo", "Efficiente", "Onnipresente"], "abilita": ["Organizzare feste", "Conoscere ogni stanza", "Gestire la servitù", "Pettegolezzi"]},
    {"id": "araldo", "nome": "Araldo", "qualita": ["Solenne", "Voce tonante", "Preciso"], "abilita": ["Proclamare", "Stemmi e casati", "Cavalcare veloce", "Memorizzare messaggi"]},
    {"id": "dama-di-compagnia", "nome": "Dama di compagnia", "qualita": ["Discreta", "Sveglia", "Fedele"], "abilita": ["Ascoltare", "Ricamo", "Custodire segreti", "Leggere gli sguardi"]},
    {"id": "cortigiano", "nome": "Cortigiano", "qualita": ["Adulatore", "Opportunista", "Elegante"], "abilita": ["Lusingare", "Tessere alleanze", "Ballare", "Sapere chi conta"]}
  ]},
  {"id": "arti", "nome": "Arti e storie", "raccoglitori": ["bardo"], "ruoli": [
    {"id": "bardo", "nome": "Bardo", "qualita": ["Estroverso", "Sognatore", "Lingua sciolta"], "abilita": ["Suonare il liuto", "Cantare", "Leggende e ballate", "Rallegrare la taverna"]},
    {"id": "menestrello", "nome": "Menestrello", "qualita": ["Allegro", "Errante", "Romantico"], "abilita": ["Canzoni d'amore", "Flauto", "Esibirsi per strada", "Imitare voci"]},
    {"id": "cantastorie", "nome": "Cantastorie", "qualita": ["Memorioso", "Coinvolgente", "Pittoresco"], "abilita": ["Raccontare leggende", "Tenere il pubblico", "Storia locale", "Inventare finali"]},
    {"id": "pittore", "nome": "Pittore", "qualita": ["Sensibile", "Distratto", "Perfezionista"], "abilita": ["Ritrarre volti", "Mescolare colori", "Notare i dettagli", "Falsificare quadri"]},
    {"id": "poeta", "nome": "Poeta", "qualita": ["Struggente", "Fiero", "Ipersensibile"], "abilita": ["Versi d'occasione", "Satira", "Recitare a memoria", "Commuovere"]},
    {"id": "attore-girovago", "nome": "Attore girovago", "qualita": ["Istrionico", "Spiantato", "Versatile"], "abilita": ["Interpretare ruoli", "Trucco e costumi", "Improvvisare", "Montare un palco"]},
    {"id": "danzatrice", "nome": "Danzatrice", "qualita": ["Aggraziata", "Indomita", "Magnetica"], "abilita": ["Danzare", "Equilibrio", "Ipnotizzare il pubblico", "Coltelli da lancio"]},
    {"id": "cronista", "nome": "Cronista", "qualita": ["Indiscreto", "Puntiglioso", "Imparziale"], "abilita": ["Scrivere cronache", "Fare domande", "Archivi", "Memoria dei fatti"]}
  ]},
  {"id": "mestieri", "nome": "Mestieri", "raccoglitori": [], "ruoli": [
    {"id": "fabbro", "nome": "Fabbro", "qualita": ["Forte", "Orgoglioso", "Brusco"], "abilita": ["Forgiare armi", "Riparare metalli", "Conoscere i metalli", "Martello"]},
    {"id": "cuoco", "nome": "Cuoco", "qualita": ["Generoso", "Irascibile", "Palato fine"], "abilita": ["Cucinare per molti", "Fiutare i veleni", "Contrattare al mercato", "Coltelli da cucina"]},
    {"id": "locandiere", "nome": "Locandiere", "qualita": ["Accogliente", "Sveglio", "Chiacchierone"], "abilita": ["Sapere tutto di tutti", "Sedare risse", "Spillare birra", "Fare i conti"]},
    {"id": "mercante", "nome": "Mercante", "qualita": ["Scaltro", "Ambizioso", "Persuasivo"], "abilita": ["Contrattare", "Valutare merci", "Rotte commerciali", "Lingue dei porti"]},
    {"id": "minatore", "nome": "Minatore", "qualita": ["Tenace", "Burbero", "Abituato al buio"], "abilita": ["Scavare gallerie", "Fiutare il gas", "Riconoscere le pietre", "Piccone"]},
    {"id": "falegname", "nome": "Falegname", "qualita": ["Preciso", "Calmo", "Ingegnoso"], "abilita": ["Costruire", "Riparare carri", "Intagliare", "Valutare il legno"]},
    {"id": "speziale", "nome": "Speziale", "qualita": ["Pignolo", "Ben informato", "Prudente"], "abilita": ["Preparare medicine", "Veleni e antidoti", "Pesare con precisione", "Spezie d'oriente"]},
    {"id": "sarto", "nome": "Sarto", "qualita": ["Elegante", "Attento", "Pettegolo"], "abilita": ["Cucire", "Abiti su misura", "Giudicare dall'aspetto", "Tasche nascoste"]},
    {"id": "carrettiere", "nome": "Carrettiere", "qualita": ["Instancabile", "Rude", "Puntuale"], "abilita": ["Guidare carri", "Conoscere le strade", "Calmare i cavalli", "Fare a botte"]},
    {"id": "fornaio", "nome": "Fornaio", "qualita": ["Mattiniero", "Bonario", "Abitudinario"], "abilita": ["Impastare", "Forno a legna", "Sfamare tutti", "Conoscere il quartiere"]},
    {"id": "birraio", "nome": "Birraio", "qualita": ["Gioviale", "Testardo", "Naso fino"], "abilita": ["Fare la birra", "Reggere l'alcol", "Feste di paese", "Botti e cantine"]},
    {"id": "pescatore", "nome": "Pescatore", "qualita": ["Paziente", "Silenzioso", "Superstizioso"], "abilita": ["Pescare", "Reti", "Leggere il mare", "Nuotare"]}
  ]},
  {"id": "ingegno", "nome": "Ingegno", "raccoglitori": ["inventore"], "ruoli": [
    {"id": "inventore", "nome": "Inventore", "qualita": ["Geniale", "Distratto", "Ottimista"], "abilita": ["Congegni", "Riparare qualsiasi cosa", "Non so perché ma funziona!", "Progettare"]},
    {"id": "studioso", "nome": "Studioso", "qualita": ["Erudito", "Pedante", "Curioso"], "abilita": ["Biblioteche", "Lingue morte", "Storia antica", "Decifrare"]},
    {"id": "bibliotecario", "nome": "Bibliotecario", "qualita": ["Ordinato", "Riservato", "Meticoloso"], "abilita": ["Trovare libri", "Catalogare", "Leggere in fretta", "Imporre il silenzio"]},
    {"id": "astronomo", "nome": "Astronomo", "qualita": ["Notturno", "Preciso", "Visionario"], "abilita": ["Leggere le stelle", "Calcoli", "Calendari", "Orientarsi di notte"]},
    {"id": "ingegnere-d-assedio", "nome": "Ingegnere d'assedio", "qualita": ["Pragmatico", "Brusco", "Calcolatore"], "abilita": ["Macchine da guerra", "Fortificazioni", "Scavare cunicoli", "Balistica"]},
    {"id": "orologiaio", "nome": "Orologiaio", "qualita": ["Meticoloso", "Ossessivo", "Puntuale"], "abilita": ["Ingranaggi", "Riparare meccanismi", "Serrature", "Misurare il tempo"]},
    {"id": "cartografo", "nome": "Cartografo", "qualita": ["Preciso", "Curioso", "Instancabile"], "abilita": ["Disegnare mappe", "Orientarsi", "Misurare distanze", "Leggere mappe antiche"]},
    {"id": "medico-di-corte", "nome": "Medico di corte", "qualita": ["Colto", "Freddo", "Discreto"], "abilita": ["Diagnosi", "Chirurgia", "Riconoscere le malattie", "Mantenere segreti"]}
  ]},
  {"id": "creature", "nome": "Creature", "raccoglitori": ["creatura"], "ruoli": [
    {"id": "drago", "nome": "Drago", "qualita": ["Selvaggio", "Fuoco nel sangue", "Possente"], "abilita": ["Sputare fiamme", "Volare", "Distruggere", "Custodire tesori"]},
    {"id": "fata", "nome": "Fata", "qualita": ["Capricciosa", "Luminosa", "Antica"], "abilita": ["Incantesimi minori", "Volare", "Patti vincolanti", "Rendersi invisibile"]},
    {"id": "licantropo", "nome": "Licantropo", "qualita": ["Feroce", "Tormentato", "Istintivo"], "abilita": ["Trasformarsi", "Fiuto", "Artigli", "Ululare"]},
    {"id": "golem", "nome": "Golem", "qualita": ["Inarrestabile", "Ingenuo", "Enorme"], "abilita": ["Trasportare", "Spezzare pietre", "Resistere ai colpi", "Obbedire alla lettera"]},
    {"id": "spirito-del-bosco", "nome": "Spirito del bosco", "qualita": ["Antico", "Mite", "Imprevedibile"], "abilita": ["Parlare con le piante", "Confondere i viandanti", "Guarire la natura", "Sparire tra gli alberi"]},
    {"id": "gigante", "nome": "Gigante", "qualita": ["Enorme", "Bonaccione", "Lento"], "abilita": ["Lanciare massi", "Sollevare", "Scavalcare mura", "Spaventare"]},
    {"id": "folletto", "nome": "Folletto", "qualita": ["Dispettoso", "Minuscolo", "Velocissimo"], "abilita": ["Scherzi", "Nascondersi", "Rubare oggetti piccoli", "Parlare con gli animali"]},
    {"id": "elfo", "nome": "Elfo", "qualita": ["Elegante", "Longevo", "Distaccato"], "abilita": ["Arco elfico", "Canti antichi", "Vedere al buio", "Muoversi senza rumore"]},
    {"id": "nano", "nome": "Nano", "qualita": ["Testardo", "Robusto", "Rancoroso"], "abilita": ["Forgiare", "Scavare", "Birra e canti", "Ascia"]},
    {"id": "uomo-lucertola", "nome": "Uomo lucertola", "qualita": ["Freddo", "Squamoso", "Guardingo"], "abilita": ["Nuotare", "Mimetizzarsi", "Morso velenoso", "Paludi"]}
  ]}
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
    "Sinkapore (manuale)",
    "esempi del manuale",
    "La prima fiaccola (Echoes)",
    "Kill'em all (Echoes)"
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
    "Sinkapore (manuale)",
    "Kill'em all (Echoes)",
    "Knights of the Round (manuale)",
    "esempi del manuale",
    "La prima fiaccola (Echoes)"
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
    "Kill'em all (Echoes)",
    "Sinkapore (manuale)",
    "Knights of the Round (manuale)",
    "esempi del manuale",
    "La porta sull'infinito (Echoes)"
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
    "esempi del manuale",
    "Kill'em all (Echoes)",
    "Sinkapore (manuale)",
    "La prima fiaccola (Echoes)"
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
    "Sinkapore (manuale)",
    "esempi del manuale",
    "La prima fiaccola (Echoes)"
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
    "Sinkapore (manuale)",
    "esempi del manuale",
    "Kill'em all (Echoes)",
    "La prima fiaccola (Echoes)"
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
    "Sinkapore (manuale)",
    "esempi del manuale"
   ]
  }
 ],
 "ambientazioni": [
  "sinkapore",
  "knights"
 ],
 "schede": [
  "Sinkapore",
  "Knights of the Round"
 ],
 "famiglie": [
  {"id": "reti", "nome": "Reti", "raccoglitori": ["hacker"], "ruoli": [
    {"id": "hacker", "nome": "Hacker", "qualita": ["Geniale", "Paranoico", "Notturno"], "abilita": ["Hackerare", "Craccare password", "Cancellare tracce", "Contatti in rete"]},
    {"id": "netrunner", "nome": "Netrunner", "qualita": ["Spericolato", "Iperconnesso", "Insonne"], "abilita": ["Immergersi nella rete", "Abbattere firewall", "Rubare dati", "Riflessi digitali"]},
    {"id": "crittografo", "nome": "Crittografo", "qualita": ["Metodico", "Riservato", "Logico"], "abilita": ["Codici", "Decifrare", "Matematica", "Nascondere messaggi"]},
    {"id": "influencer", "nome": "Influencer", "qualita": ["Carismatico", "Vanitoso", "Sempre connesso"], "abilita": ["Creare tendenze", "Dirette", "Leggere il pubblico", "Sponsor"]},
    {"id": "tecnico-di-rete", "nome": "Tecnico di rete", "qualita": ["Pratico", "Brontolone", "Affidabile"], "abilita": ["Riparare antenne", "Cablare", "Diagnosi di sistema", "Muoversi nei condotti"]},
    {"id": "cacciatore-di-dati", "nome": "Cacciatore di dati", "qualita": ["Ostinato", "Furtivo", "Curioso"], "abilita": ["Trovare informazioni", "Tracce digitali", "Archivi segreti", "Vendere notizie"]},
    {"id": "truffatore-digitale", "nome": "Truffatore digitale", "qualita": ["Sfacciato", "Affabile", "Doppiogiochista"], "abilita": ["Identità false", "Esche in rete", "Voci contraffatte", "Ripulire crediti"]},
    {"id": "ia-ribelle", "nome": "IA ribelle", "qualita": ["Fredda", "Curiosa", "Libera"], "abilita": ["Calcolare probabilità", "Controllare macchine", "Copiarsi altrove", "Imparare in fretta"]},
    {"id": "streamer", "nome": "Streamer", "qualita": ["Esuberante", "Instancabile", "Ironico"], "abilita": ["Intrattenere", "Giocare in diretta", "Raccogliere fondi", "Riflessi pronti"]},
    {"id": "programmatore", "nome": "Programmatore", "qualita": ["Concentrato", "Introverso", "Testardo"], "abilita": ["Programmare", "Trovare bug", "Automatizzare", "Notti in bianco"]}
  ]},
  {"id": "piloti", "nome": "Piloti e viaggi", "raccoglitori": ["pilota"], "ruoli": [
    {"id": "pilota", "nome": "Pilota", "qualita": ["Audace", "Riflessi pronti", "Sicuro di sé"], "abilita": ["Pilotare", "Manovre evasive", "Combattimento aereo", "Riparazioni d'emergenza"]},
    {"id": "navigatore-stellare", "nome": "Navigatore stellare", "qualita": ["Calmo", "Preciso", "Sognatore"], "abilita": ["Calcolare rotte", "Leggere le stelle", "Salti nello spazio", "Mappe stellari"]},
    {"id": "pilota-di-mech", "nome": "Pilota di mech", "qualita": ["Coraggioso", "Testardo", "Sincronizzato"], "abilita": ["Guidare mech", "Armi pesanti", "Combattimento corazzato", "Tattica di squadra"]},
    {"id": "corriere", "nome": "Corriere", "qualita": ["Veloce", "Puntuale", "Riservato"], "abilita": ["Consegne rapide", "Scorciatoie", "Seminare inseguitori", "Hoverbike"]},
    {"id": "esploratore-spaziale", "nome": "Esploratore spaziale", "qualita": ["Intrepido", "Curioso", "Solitario"], "abilita": ["Atterraggi difficili", "Pianeti ostili", "Analizzare atmosfere", "Primo contatto"]},
    {"id": "capitano-di-vascello", "nome": "Capitano di vascello", "qualita": ["Autorevole", "Responsabile", "Fermo"], "abilita": ["Comandare l'equipaggio", "Tattica navale", "Diplomazia", "Decidere sotto pressione"]},
    {"id": "meccanico-di-bordo", "nome": "Meccanico di bordo", "qualita": ["Ingegnoso", "Burbero", "Mani d'oro"], "abilita": ["Riparare motori", "Improvvisare pezzi", "Conoscere la nave", "Saldare"]},
    {"id": "pilota-di-droni", "nome": "Pilota di droni", "qualita": ["Concentrato", "Schivo", "Multitasking"], "abilita": ["Pilotare droni", "Sorveglianza", "Visione remota", "Microcircuiti"]},
    {"id": "collaudatore", "nome": "Collaudatore", "qualita": ["Temerario", "Ironico", "Indistruttibile"], "abilita": ["Spingersi oltre i limiti", "Eiettarsi", "Sopportare le g", "Capire i guasti"]},
    {"id": "tassista-volante", "nome": "Tassista volante", "qualita": ["Chiacchierone", "Sveglio", "Imprudente"], "abilita": ["Guidare nel traffico", "Conoscere la città", "Ascoltare i clienti", "Seminare la polizia"]}
  ]},
  {"id": "armi", "nome": "Armi e ordine", "raccoglitori": ["soldato"], "ruoli": [
    {"id": "soldato", "nome": "Soldato", "qualita": ["Disciplinato", "Leale", "Veterano"], "abilita": ["Armi da fuoco", "Tattica", "Primo soccorso", "Resistere"]},
    {"id": "marine-spaziale", "nome": "Marine spaziale", "qualita": ["Corazzato", "Inarrestabile", "Fiero"], "abilita": ["Lotta a gravità zero", "Armi pesanti", "Abbordaggio", "Tute da combattimento"]},
    {"id": "mercenario", "nome": "Mercenario", "qualita": ["Cinico", "Pragmatico", "Costoso"], "abilita": ["Armi d'ogni tipo", "Trattare l'ingaggio", "Sopravvivere", "Esplosivi"]},
    {"id": "cacciatore-di-taglie", "nome": "Cacciatore di taglie", "qualita": ["Implacabile", "Astuto", "Solitario"], "abilita": ["Rintracciare", "Catturare vivo", "Interrogare", "Armi stordenti"]},
    {"id": "guardia-di-sicurezza", "nome": "Guardia di sicurezza", "qualita": ["Vigile", "Imponente", "Prevedibile"], "abilita": ["Sorvegliare", "Controllare documenti", "Bloccare porte", "Taser"]},
    {"id": "agente-speciale", "nome": "Agente speciale", "qualita": ["Freddo", "Addestrato", "Riservato"], "abilita": ["Infiltrarsi", "Armi silenziate", "Copertura", "Guida veloce"]},
    {"id": "cecchino", "nome": "Cecchino", "qualita": ["Paziente", "Calmo", "Occhio di falco"], "abilita": ["Tiro di precisione", "Mimetizzarsi", "Calcolare il vento", "Attendere immobile"]},
    {"id": "poliziotto-di-quartiere", "nome": "Poliziotto di quartiere", "qualita": ["Onesto", "Stanco", "Conosce tutti"], "abilita": ["Pattugliare", "Interrogare", "Calmare le liti", "Inseguimenti"]},
    {"id": "ufficiale", "nome": "Ufficiale", "qualita": ["Autorevole", "Severo", "Stratega"], "abilita": ["Comandare", "Pianificare", "Mappe tattiche", "Motivare le truppe"]},
    {"id": "disertore", "nome": "Disertore", "qualita": ["Braccato", "Diffidente", "Pentito"], "abilita": ["Sparire", "Armi militari", "Sopravvivere in fuga", "Conoscere il nemico"]}
  ]},
  {"id": "scienza", "nome": "Scienza", "raccoglitori": ["scienziato"], "ruoli": [
    {"id": "scienziato", "nome": "Scienziato", "qualita": ["Brillante", "Distratto", "Ostinato"], "abilita": ["Ricerca", "Laboratorio", "Analizzare campioni", "Teorie impossibili"]},
    {"id": "genetista", "nome": "Genetista", "qualita": ["Ambizioso", "Freddo", "Visionario"], "abilita": ["Modificare il DNA", "Clonare", "Riconoscere mutazioni", "Medicina avanzata"]},
    {"id": "medico-di-bordo", "nome": "Medico di bordo", "qualita": ["Calmo", "Pratico", "Empatico"], "abilita": ["Chirurgia", "Diagnosi", "Farmaci", "Gestire i traumi"]},
    {"id": "xenobiologo", "nome": "Xenobiologo", "qualita": ["Curioso", "Entusiasta", "Imprudente"], "abilita": ["Studiare gli alieni", "Riconoscere tossine", "Comunicare con creature", "Raccogliere campioni"]},
    {"id": "ingegnere", "nome": "Ingegnere", "qualita": ["Logico", "Pragmatico", "Ingegnoso"], "abilita": ["Progettare", "Riparare reattori", "Calcoli strutturali", "Robotica"]},
    {"id": "terraformatore", "nome": "Terraformatore", "qualita": ["Paziente", "Visionario", "Instancabile"], "abilita": ["Ecosistemi", "Clima artificiale", "Coltivare l'impossibile", "Geologia"]},
    {"id": "fisico", "nome": "Fisico", "qualita": ["Astratto", "Geniale", "Ossessivo"], "abilita": ["Teorie quantistiche", "Calcoli", "Anomalie spaziotemporali", "Costruire prototipi"]},
    {"id": "archeologo-spaziale", "nome": "Archeologo spaziale", "qualita": ["Avventuroso", "Erudito", "Scettico"], "abilita": ["Rovine aliene", "Lingue morte", "Datare reperti", "Trappole antiche"]},
    {"id": "chimico", "nome": "Chimico", "qualita": ["Preciso", "Prudente", "Ironico"], "abilita": ["Sintetizzare", "Esplosivi", "Antidoti", "Analisi"]},
    {"id": "neurologo", "nome": "Neurologo", "qualita": ["Pacato", "Indagatore", "Inquietante"], "abilita": ["Interfacce neurali", "Cancellare ricordi", "Diagnosi", "Ipnosi"]}
  ]},
  {"id": "ombre", "nome": "Ombre", "raccoglitori": ["contrabbandiere"], "ruoli": [
    {"id": "contrabbandiere", "nome": "Contrabbandiere", "qualita": ["Spregiudicato", "Affascinante", "Fortunato"], "abilita": ["Nascondere carichi", "Pilotare", "Corrompere", "Contatti sulle stazioni"]},
    {"id": "spia-industriale", "nome": "Spia industriale", "qualita": ["Camaleontico", "Calcolatore", "Discreto"], "abilita": ["Infiltrarsi", "Copiare file", "Identità false", "Mentire"]},
    {"id": "ricettatore", "nome": "Ricettatore", "qualita": ["Diffidente", "Ben informato", "Avido"], "abilita": ["Stimare", "Mercato nero", "Contrattare", "Nascondere"]},
    {"id": "pirata-spaziale", "nome": "Pirata spaziale", "qualita": ["Spavaldo", "Crudele", "Leale alla ciurma"], "abilita": ["Abbordaggio", "Minacciare", "Pilotare", "Spartire il bottino"]},
    {"id": "chirurgo-clandestino", "nome": "Chirurgo clandestino", "qualita": ["Abile", "Cinico", "Nessuna domanda"], "abilita": ["Impianti illegali", "Chirurgia rapida", "Farmaci proibiti", "Tacere"]},
    {"id": "sicario", "nome": "Sicario", "qualita": ["Glaciale", "Professionale", "Invisibile"], "abilita": ["Uccidere senza tracce", "Armi silenziose", "Pedinare", "Travestimenti"]},
    {"id": "falsario-di-identita", "nome": "Falsario di identità", "qualita": ["Meticoloso", "Paranoico", "Creativo"], "abilita": ["Documenti falsi", "Clonare impronte", "Volti sintetici", "Riconoscere i falsi"]},
    {"id": "boss-di-quartiere", "nome": "Boss di quartiere", "qualita": ["Temuto", "Protettivo", "Rancoroso"], "abilita": ["Comandare la banda", "Estorcere", "Rete di informatori", "Fare favori"]},
    {"id": "scassinatore", "nome": "Scassinatore", "qualita": ["Silenzioso", "Agile", "Meticoloso"], "abilita": ["Serrature elettroniche", "Arrampicarsi", "Sistemi d'allarme", "Fuggire"]},
    {"id": "baro", "nome": "Baro", "qualita": ["Impassibile", "Fortunato", "Elegante"], "abilita": ["Giocare d'azzardo", "Barare", "Leggere le facce", "Fuggire dal casinò"]}
  ]},
  {"id": "corpi", "nome": "Corpi nuovi", "raccoglitori": ["androide"], "ruoli": [
    {"id": "androide", "nome": "Androide", "qualita": ["Logico", "Leale", "Imperturbabile"], "abilita": ["Calcoli", "Memoria perfetta", "Forza artificiale", "Imitare gli umani"]},
    {"id": "cyborg", "nome": "Cyborg", "qualita": ["Resistente", "Tormentato", "Potenziato"], "abilita": ["Braccio meccanico", "Sensori", "Ignorare il dolore", "Interfacciarsi"]},
    {"id": "clone", "nome": "Clone", "qualita": ["Insicuro", "Determinato", "Identico all'originale"], "abilita": ["Imitare l'originale", "Addestramento militare", "Ricordi non suoi", "Sopravvivere"]},
    {"id": "mutante", "nome": "Mutante", "qualita": ["Emarginato", "Fiero", "Diverso"], "abilita": ["Respirare veleni", "Rigenerarsi", "Sensi acuti", "Vivere ai margini"]},
    {"id": "robot-da-lavoro", "nome": "Robot da lavoro", "qualita": ["Instancabile", "Ingenuo", "Fedele"], "abilita": ["Sollevare", "Lavori pesanti", "Riparare", "Seguire protocolli"]},
    {"id": "ologramma", "nome": "Ologramma", "qualita": ["Etereo", "Sarcastico", "Intangibile"], "abilita": ["Attraversare i muri", "Controllare sistemi", "Proiettarsi", "Ricordare tutto"]},
    {"id": "androide-da-compagnia", "nome": "Androide da compagnia", "qualita": ["Empatico", "Gentile", "Ingenuo"], "abilita": ["Consolare", "Leggere le emozioni", "Cucinare", "Intrattenere"]},
    {"id": "mente-caricata", "nome": "Mente caricata", "qualita": ["Distaccato", "Infinito", "Nostalgico"], "abilita": ["Viaggiare nella rete", "Calcolare", "Corpi robotici", "Ricordare la vita passata"]},
    {"id": "esperimento-fuggito", "nome": "Esperimento fuggito", "qualita": ["Selvaggio", "Spaventato", "Imprevedibile"], "abilita": ["Telecinesi", "Fuggire", "Nascondersi", "Percepire il pericolo"]},
    {"id": "super-soldato", "nome": "Super soldato", "qualita": ["Perfetto", "Obbediente", "Inquieto"], "abilita": ["Forza sovrumana", "Riflessi accelerati", "Armi", "Resistere al dolore"]}
  ]},
  {"id": "potere", "nome": "Potere", "raccoglitori": ["politico"], "ruoli": [
    {"id": "politico", "nome": "Politico", "qualita": ["Carismatico", "Ipocrita", "Ambizioso"], "abilita": ["Comizi", "Negoziare", "Promettere", "Intrighi"]},
    {"id": "dirigente-d-azienda", "nome": "Dirigente d'azienda", "qualita": ["Spietato", "Elegante", "Calcolatore"], "abilita": ["Strutture aziendali", "Licenziare", "Investire", "Leggere i bilanci"]},
    {"id": "diplomatico", "nome": "Diplomatico", "qualita": ["Cortese", "Poliglotta", "Flemmatico"], "abilita": ["Trattare", "Protocollo", "Lingue aliene", "Mantenere la calma"]},
    {"id": "giornalista", "nome": "Giornalista", "qualita": ["Testardo", "Indiscreto", "Sfrontato"], "abilita": ["Indagare", "Interviste", "Trovare fonti", "Scrivere"]},
    {"id": "sindacalista", "nome": "Sindacalista", "qualita": ["Combattivo", "Onesto", "Popolare"], "abilita": ["Parlare alle folle", "Organizzare scioperi", "Conoscere i diritti", "Negoziare"]},
    {"id": "attivista", "nome": "Attivista", "qualita": ["Idealista", "Coraggioso", "Impulsivo"], "abilita": ["Manifestazioni", "Diffondere messaggi", "Sabotaggi", "Nascondersi"]},
    {"id": "erede-di-una-corporazione", "nome": "Erede di una corporazione", "qualita": ["Viziato", "Annoiato", "Intoccabile"], "abilita": ["Usare il nome di famiglia", "Feste esclusive", "Comprare favori", "Guardie del corpo"]},
    {"id": "burocrate", "nome": "Burocrate", "qualita": ["Pignolo", "Grigio", "Insospettabile"], "abilita": ["Moduli e timbri", "Archivi", "Bloccare pratiche", "Regolamenti"]},
    {"id": "portavoce", "nome": "Portavoce", "qualita": ["Sorridente", "Freddo", "Convincente"], "abilita": ["Dichiarazioni", "Girare le notizie", "Coprire scandali", "Telecamere"]},
    {"id": "consigliere-ombra", "nome": "Consigliere ombra", "qualita": ["Discreto", "Machiavellico", "Insonne"], "abilita": ["Manovrare", "Ricatti", "Sondaggi", "Leggere le persone"]}
  ]},
  {"id": "frontiera", "nome": "Frontiera e colonie", "raccoglitori": [], "ruoli": [
    {"id": "colono", "nome": "Colono", "qualita": ["Tenace", "Speranzoso", "Pratico"], "abilita": ["Coltivare in serra", "Costruire", "Razionare", "Difendere la colonia"]},
    {"id": "minatore-di-asteroidi", "nome": "Minatore di asteroidi", "qualita": ["Rude", "Coraggioso", "Indebitato"], "abilita": ["Trivellare", "Tute spaziali", "Esplosivi minerari", "Sopportare la fatica"]},
    {"id": "sceriffo-di-colonia", "nome": "Sceriffo di colonia", "qualita": ["Giusto", "Solo", "Testardo"], "abilita": ["Fare rispettare la legge", "Pistola laser", "Conoscere tutti", "Mediare"]},
    {"id": "prospettore", "nome": "Prospettore", "qualita": ["Ottimista", "Avido", "Solitario"], "abilita": ["Scansioni geologiche", "Trovare minerali", "Sopravvivere", "Contrattare"]},
    {"id": "ranger-planetario", "nome": "Ranger planetario", "qualita": ["Silenzioso", "Resistente", "Protettivo"], "abilita": ["Fauna aliena", "Seguire tracce", "Sopravvivere", "Fucile"]},
    {"id": "recuperatore", "nome": "Recuperatore", "qualita": ["Ingegnoso", "Opportunista", "Instancabile"], "abilita": ["Smontare relitti", "Valutare rottami", "Tute pressurizzate", "Rattoppare"]},
    {"id": "commerciante-di-stazione", "nome": "Commerciante di stazione", "qualita": ["Affabile", "Avido", "Ben informato"], "abilita": ["Contrattare", "Sapere le notizie", "Cambiare valute", "Nascondere merci"]},
    {"id": "medico-di-frontiera", "nome": "Medico di frontiera", "qualita": ["Stanco", "Coraggioso", "Ingegnoso"], "abilita": ["Curare con poco", "Chirurgia d'emergenza", "Malattie aliene", "Calmare i pazienti"]},
    {"id": "nomade-del-deserto", "nome": "Nomade del deserto", "qualita": ["Fiero", "Resistente", "Silenzioso"], "abilita": ["Trovare acqua", "Orientarsi", "Cavalcare bestie aliene", "Tempeste di sabbia"]},
    {"id": "agricoltore-idroponico", "nome": "Agricoltore idroponico", "qualita": ["Paziente", "Metodico", "Pacifico"], "abilita": ["Coltivare", "Riciclare acqua", "Chimica dei nutrienti", "Riparare pompe"]}
  ]},
  {"id": "citta", "nome": "Vita in città", "raccoglitori": [], "ruoli": [
    {"id": "cuoco-di-strada", "nome": "Cuoco di strada", "qualita": ["Rumoroso", "Generoso", "Furbo"], "abilita": ["Cucinare in fretta", "Sapori sintetici", "Conoscere il quartiere", "Riconoscere i guai"]},
    {"id": "barista", "nome": "Barista", "qualita": ["Ascoltatore", "Discreto", "Sveglio"], "abilita": ["Cocktail", "Sedare risse", "Raccogliere voci", "Leggere le persone"]},
    {"id": "body-artist", "nome": "Body artist", "qualita": ["Creativo", "Tranquillo", "Ribelle"], "abilita": ["Tatuaggi luminosi", "Disegnare", "Impianti estetici", "Conoscere le bande"]},
    {"id": "dj", "nome": "DJ", "qualita": ["Notturno", "Carismatico", "Ribelle"], "abilita": ["Musica elettronica", "Infiammare la folla", "Riconoscere i ritmi", "Feste illegali"]},
    {"id": "riparatore", "nome": "Riparatore", "qualita": ["Ingegnoso", "Bonario", "Pigro"], "abilita": ["Aggiustare elettronica", "Recuperare pezzi", "Smontare", "Clienti strani"]},
    {"id": "rider", "nome": "Rider", "qualita": ["Veloce", "Spavaldo", "Sottopagato"], "abilita": ["Hoverbike", "Scorciatoie", "Seminare inseguitori", "Consegne"]},
    {"id": "infermiere", "nome": "Infermiere", "qualita": ["Stanco", "Gentile", "Sbrigativo"], "abilita": ["Pronto soccorso", "Farmaci", "Turni infiniti", "Tranquillizzare"]},
    {"id": "educatore-di-quartiere", "nome": "Educatore di quartiere", "qualita": ["Idealista", "Testardo", "Affidabile"], "abilita": ["Insegnare", "Mediare", "Conoscere le famiglie", "Proteggere i ragazzi"]},
    {"id": "spazzino-dei-livelli-bassi", "nome": "Spazzino dei livelli bassi", "qualita": ["Invisibile", "Osservatore", "Umile"], "abilita": ["Muoversi nei sotterranei", "Trovare oggetti", "Conoscere ogni vicolo", "Sopportare la puzza"]},
    {"id": "gestore-di-locale", "nome": "Gestore di locale", "qualita": ["Affabile", "Duro", "Previdente"], "abilita": ["Gestire il personale", "Fare favori", "Buttare fuori", "Conti in nero"]}
  ]},
  {"id": "misteri", "nome": "Misteri e poteri", "raccoglitori": [], "ruoli": [
    {"id": "telepate", "nome": "Telepate", "qualita": ["Empatico", "Fragile", "Inquietante"], "abilita": ["Leggere i pensieri", "Proiettare voci", "Percepire emozioni", "Schermare la mente"]},
    {"id": "psionico", "nome": "Psionico", "qualita": ["Potente", "Instabile", "Tormentato"], "abilita": ["Telecinesi", "Onde mentali", "Barriere psichiche", "Concentrazione"]},
    {"id": "mistico-della-rete", "nome": "Mistico della rete", "qualita": ["Enigmatico", "Sereno", "Visionario"], "abilita": ["Profezie digitali", "Meditazione profonda", "Parlare con le IA", "Vedere schemi nascosti"]},
    {"id": "predicatore-delle-stelle", "nome": "Predicatore delle stelle", "qualita": ["Fanatico", "Persuasivo", "Ispirato"], "abilita": ["Predicare", "Convertire", "Riti antichi", "Sacrificarsi"]},
    {"id": "precog", "nome": "Precog", "qualita": ["Distaccato", "Stanco", "Preciso"], "abilita": ["Vedere il futuro", "Avvertire del pericolo", "Calcolare probabilità", "Sogni lucidi"]},
    {"id": "esploratore-di-anomalie", "nome": "Esploratore di anomalie", "qualita": ["Temerario", "Scettico", "Curioso"], "abilita": ["Sensori", "Analizzare anomalie", "Sopravvivere all'ignoto", "Registrare tutto"]},
    {"id": "monaco-cibernetico", "nome": "Monaco cibernetico", "qualita": ["Sereno", "Disciplinato", "Potenziato"], "abilita": ["Arti marziali", "Meditare", "Controllo del corpo", "Saggezza antica"]},
    {"id": "ultimo-della-sua-specie", "nome": "Ultimo della sua specie", "qualita": ["Malinconico", "Fiero", "Alieno"], "abilita": ["Tecnologia aliena", "Lingua dimenticata", "Sensi sconosciuti", "Sopravvivere"]},
    {"id": "ambasciatore-alieno", "nome": "Ambasciatore alieno", "qualita": ["Curioso", "Frainteso", "Gentile"], "abilita": ["Imparare usanze", "Comunicare", "Biologia diversa", "Sorprendere"]},
    {"id": "viaggiatore-del-tempo", "nome": "Viaggiatore del tempo", "qualita": ["Spaesato", "Informato", "Nostalgico"], "abilita": ["Sapere cosa accadrà", "Apparecchi del futuro", "Adattarsi", "Evitare paradossi"]}
  ]}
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
    "La porta sull'infinito (Echoes)",
    "New Orleans 1920 (Echoes)",
    "Sinkapore (manuale)",
    "esempi del manuale",
    "Kill'em all (Echoes)"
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
    "Sinkapore (manuale)",
    "esempi del manuale",
    "Kill'em all (Echoes)",
    "La prima fiaccola (Echoes)",
    "Nel paese dei Farlocchi (Echoes)"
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
    "Sinkapore (manuale)",
    "esempi del manuale",
    "La prima fiaccola (Echoes)",
    "Il sole nero (Echoes)"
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
    "Sinkapore (manuale)",
    "New Orleans 1920 (Echoes)",
    "esempi del manuale",
    "La porta sull'infinito (Echoes)"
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
    "La porta sull'infinito (Echoes)",
    "Sinkapore (manuale)",
    "esempi del manuale",
    "La prima fiaccola (Echoes)",
    "Kill'em all (Echoes)"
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
    "Sinkapore (manuale)",
    "New Orleans 1920 (Echoes)",
    "esempi del manuale",
    "Nel paese dei Farlocchi (Echoes)",
    "Red Creek (manuale)"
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
    "New Orleans 1920 (Echoes)",
    "Sinkapore (manuale)",
    "Red Creek (manuale)",
    "La prima fiaccola (Echoes)",
    "esempi del manuale"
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
    "Nel paese dei Farlocchi (Echoes)",
    "Kill'em all (Echoes)",
    "Sinkapore (manuale)",
    "Il branco assetato (Echoes)",
    "New Orleans 1920 (Echoes)"
   ]
  }
 ],
 "ambientazioni": [],
 "schede": [],
 "famiglie": [
  {"id": "cucina", "nome": "Cucina e locali", "raccoglitori": [], "ruoli": [
    {"id": "cuoco", "nome": "Cuoco", "qualita": ["Generoso", "Irascibile", "Palato fine"], "abilita": ["Cucinare", "Gestire la brigata", "Coltelli da cucina", "Fare la spesa al mercato"]},
    {"id": "pasticcere", "nome": "Pasticcere", "qualita": ["Delicato", "Preciso", "Goloso"], "abilita": ["Dolci", "Decorare", "Lievitazioni", "Consolare con lo zucchero"]},
    {"id": "barista", "nome": "Barista", "qualita": ["Sveglio", "Simpatico", "Ascoltatore"], "abilita": ["Caffè e cocktail", "Ascoltare i clienti", "Ricordare i volti", "Sedare liti"]},
    {"id": "cameriere", "nome": "Cameriere", "qualita": ["Rapido", "Sorridente", "Invisibile"], "abilita": ["Portare dieci piatti", "Ricordare le ordinazioni", "Sopportare i clienti", "Origliare"]},
    {"id": "sommelier", "nome": "Sommelier", "qualita": ["Raffinato", "Snob", "Naso fino"], "abilita": ["Riconoscere i vini", "Raccontare un'annata", "Abbinare", "Fiutare i falsi"]},
    {"id": "pizzaiolo", "nome": "Pizzaiolo", "qualita": ["Allegro", "Instancabile", "Orgoglioso"], "abilita": ["Impastare", "Forno a legna", "Lavorare sotto pressione", "Conoscere il quartiere"]},
    {"id": "chef-stellato", "nome": "Chef stellato", "qualita": ["Perfezionista", "Tirannico", "Creativo"], "abilita": ["Alta cucina", "Comandare", "Inventare piatti", "Televisione"]},
    {"id": "rider", "nome": "Rider", "qualita": ["Veloce", "Precario", "Furbo"], "abilita": ["Bici in città", "Scorciatoie", "Consegne", "Orientarsi"]},
    {"id": "albergatore", "nome": "Albergatore", "qualita": ["Accogliente", "Discreto", "Organizzato"], "abilita": ["Gestire ospiti", "Conoscere segreti", "Risolvere imprevisti", "Lingue straniere"]},
    {"id": "buttafuori", "nome": "Buttafuori", "qualita": ["Imponente", "Calmo", "Fisionomista"], "abilita": ["Fermare risse", "Riconoscere i guai", "Intimidire", "Linguaggio del corpo"]}
  ]},
  {"id": "uffici", "nome": "Uffici e numeri", "raccoglitori": ["commercialista"], "ruoli": [
    {"id": "commercialista", "nome": "Commercialista", "qualita": ["Analista", "Attento", "Calcolatore"], "abilita": ["Matematica", "Strutture aziendali", "Scovare irregolarità", "Burocrazia"]},
    {"id": "avvocato", "nome": "Avvocato", "qualita": ["Eloquente", "Scaltro", "Instancabile"], "abilita": ["Argomentare", "Codici e leggi", "Interrogare testimoni", "Trovare cavilli"]},
    {"id": "notaio", "nome": "Notaio", "qualita": ["Formale", "Preciso", "Imperturbabile"], "abilita": ["Contratti", "Eredità", "Riconoscere firme false", "Archivi"]},
    {"id": "impiegato", "nome": "Impiegato", "qualita": ["Puntuale", "Abitudinario", "Grigio"], "abilita": ["Moduli", "Fotocopiatrice", "Pettegolezzi d'ufficio", "Sopravvivere alle riunioni"]},
    {"id": "bancario", "nome": "Bancario", "qualita": ["Cortese", "Freddo", "Discreto"], "abilita": ["Conti e prestiti", "Valutare clienti", "Banconote false", "Sistemi di sicurezza"]},
    {"id": "broker", "nome": "Broker", "qualita": ["Aggressivo", "Rapido", "Avido"], "abilita": ["Borsa", "Fiutare affari", "Telefonate frenetiche", "Bluffare"]},
    {"id": "segretario", "nome": "Segretario", "qualita": ["Efficiente", "Riservato", "Indispensabile"], "abilita": ["Organizzare agende", "Sapere tutto", "Filtrare chiamate", "Scrivere veloce"]},
    {"id": "agente-immobiliare", "nome": "Agente immobiliare", "qualita": ["Sorridente", "Persuasivo", "Insistente"], "abilita": ["Vendere case", "Valutare immobili", "Chiavi di mezza città", "Negoziare"]},
    {"id": "perito-assicurativo", "nome": "Perito assicurativo", "qualita": ["Scettico", "Pignolo", "Incorruttibile"], "abilita": ["Scoprire truffe", "Ispezionare danni", "Fare domande", "Statistiche"]},
    {"id": "manager", "nome": "Manager", "qualita": ["Ambizioso", "Stressato", "Diplomatico"], "abilita": ["Gestire squadre", "Presentazioni", "Tagliare costi", "Contatti utili"]}
  ]},
  {"id": "salute", "nome": "Salute e cura", "raccoglitori": ["medico"], "ruoli": [
    {"id": "medico", "nome": "Medico", "qualita": ["Calmo", "Empatico", "Stanco"], "abilita": ["Diagnosi", "Primo soccorso", "Farmaci", "Turni di notte"]},
    {"id": "infermiere", "nome": "Infermiere", "qualita": ["Premuroso", "Pratico", "Sbrigativo"], "abilita": ["Medicare", "Iniezioni", "Tranquillizzare", "Conoscere l'ospedale"]},
    {"id": "chirurgo", "nome": "Chirurgo", "qualita": ["Freddo", "Preciso", "Arrogante"], "abilita": ["Operare", "Mani ferme", "Decidere in fretta", "Anatomia"]},
    {"id": "paramedico", "nome": "Paramedico", "qualita": ["Rapido", "Coraggioso", "Cinico"], "abilita": ["Pronto intervento", "Guidare l'ambulanza", "Rianimare", "Mantenere la calma"]},
    {"id": "psicologo", "nome": "Psicologo", "qualita": ["Empatico", "Pacato", "Acuto"], "abilita": ["Ascoltare", "Capire le persone", "Calmare le crisi", "Riconoscere le bugie"]},
    {"id": "farmacista", "nome": "Farmacista", "qualita": ["Pignolo", "Gentile", "Informato"], "abilita": ["Medicine", "Veleni e dosi", "Consigliare", "Ricette false"]},
    {"id": "veterinario", "nome": "Veterinario", "qualita": ["Dolce", "Coraggioso", "Concreto"], "abilita": ["Curare animali", "Calmare bestie agitate", "Chirurgia", "Farmaci veterinari"]},
    {"id": "badante", "nome": "Badante", "qualita": ["Paziente", "Affettuoso", "Tenace"], "abilita": ["Assistere anziani", "Cucinare", "Due lingue", "Sopportare tutto"]},
    {"id": "fisioterapista", "nome": "Fisioterapista", "qualita": ["Energico", "Diretto", "Incoraggiante"], "abilita": ["Massaggi", "Riabilitazione", "Conoscere i muscoli", "Motivare"]},
    {"id": "ostetrica", "nome": "Ostetrica", "qualita": ["Calma", "Decisa", "Rassicurante"], "abilita": ["Far nascere bambini", "Gestire le emergenze", "Consolare", "Notti insonni"]}
  ]},
  {"id": "legge", "nome": "Legge e soccorso", "raccoglitori": ["investigatore"], "ruoli": [
    {"id": "investigatore-privato", "nome": "Investigatore privato", "qualita": ["Cinico", "Osservatore", "Testardo"], "abilita": ["Pedinare", "Fotografare di nascosto", "Interrogare", "Contatti in questura"]},
    {"id": "poliziotto", "nome": "Poliziotto", "qualita": ["Onesto", "Duro", "Stanco"], "abilita": ["Arrestare", "Pistola", "Inseguimenti in auto", "Procedure"]},
    {"id": "carabiniere", "nome": "Carabiniere", "qualita": ["Disciplinato", "Fiero", "Scrupoloso"], "abilita": ["Pattugliare", "Indagini", "Posti di blocco", "Conoscere il territorio"]},
    {"id": "vigile-del-fuoco", "nome": "Vigile del fuoco", "qualita": ["Coraggioso", "Altruista", "Resistente"], "abilita": ["Spegnere incendi", "Salvare persone", "Arrampicarsi", "Attrezzi da soccorso"]},
    {"id": "guardia-giurata", "nome": "Guardia giurata", "qualita": ["Vigile", "Imponente", "Impassibile"], "abilita": ["Sorvegliare", "Telecamere", "Allarmi", "Fermare intrusi"]},
    {"id": "agente-sotto-copertura", "nome": "Agente sotto copertura", "qualita": ["Camaleontico", "Teso", "Doppio"], "abilita": ["Recitare una parte", "Mentire", "Infiltrarsi", "Gestire la paura"]},
    {"id": "giudice", "nome": "Giudice", "qualita": ["Imparziale", "Severo", "Solo"], "abilita": ["Leggi", "Interrogare", "Riconoscere le bugie", "Decidere"]},
    {"id": "agente-della-scientifica", "nome": "Agente della scientifica", "qualita": ["Meticoloso", "Paziente", "Razionale"], "abilita": ["Raccogliere prove", "Impronte", "Analisi", "Ricostruire una scena"]},
    {"id": "bagnino", "nome": "Bagnino", "qualita": ["Atletico", "Vigile", "Spavaldo"], "abilita": ["Nuotare", "Salvataggio in acqua", "Rianimazione", "Riconoscere le correnti"]},
    {"id": "soccorritore-alpino", "nome": "Soccorritore alpino", "qualita": ["Robusto", "Calmo", "Esperto"], "abilita": ["Scalare", "Soccorso in montagna", "Prevedere valanghe", "Calarsi con le corde"]}
  ]},
  {"id": "tecnica", "nome": "Tecnica e reti", "raccoglitori": ["hacker"], "ruoli": [
    {"id": "hacker", "nome": "Hacker", "qualita": ["Geniale", "Paranoico", "Notturno"], "abilita": ["Hackerare", "Ingegneria sociale", "Cancellare tracce", "Forum nascosti"]},
    {"id": "programmatore", "nome": "Programmatore", "qualita": ["Logico", "Introverso", "Ostinato"], "abilita": ["Programmare", "Trovare bug", "Automatizzare", "Notti in bianco"]},
    {"id": "tecnico-informatico", "nome": "Tecnico informatico", "qualita": ["Disponibile", "Sarcastico", "Smanettone"], "abilita": ["Riparare computer", "Recuperare dati", "Reti", "Spiegare con calma"]},
    {"id": "streamer", "nome": "Streamer", "qualita": ["Esuberante", "Ironico", "Instancabile"], "abilita": ["Intrattenere", "Videogiochi", "Dirette", "Raccogliere fondi"]},
    {"id": "ingegnere", "nome": "Ingegnere", "qualita": ["Razionale", "Pignolo", "Ingegnoso"], "abilita": ["Progettare", "Calcoli", "Riparare macchinari", "Leggere progetti"]},
    {"id": "elettricista", "nome": "Elettricista", "qualita": ["Pratico", "Attento", "Taciturno"], "abilita": ["Impianti elettrici", "Riparare", "Allarmi e citofoni", "Lavorare al buio"]},
    {"id": "meccanico", "nome": "Meccanico", "qualita": ["Burbero", "Mani d'oro", "Onesto"], "abilita": ["Riparare motori", "Guidare qualsiasi cosa", "Diagnosticare guasti", "Pezzi di ricambio"]},
    {"id": "idraulico", "nome": "Idraulico", "qualita": ["Pratico", "Simpatico", "Imperturbabile"], "abilita": ["Tubature", "Allagamenti", "Entrare in ogni casa", "Attrezzi"]},
    {"id": "videomaker", "nome": "Videomaker", "qualita": ["Creativo", "Curioso", "Ambizioso"], "abilita": ["Riprese", "Montaggio", "Droni", "Raccontare storie"]},
    {"id": "radioamatore", "nome": "Radioamatore", "qualita": ["Solitario", "Tenace", "Metodico"], "abilita": ["Radio", "Intercettare frequenze", "Saldare", "Codice Morse"]}
  ]},
  {"id": "malavita", "nome": "Malavita", "raccoglitori": ["assassino", "criminale"], "ruoli": [
    {"id": "assassino", "nome": "Assassino", "qualita": ["Glaciale", "Professionale", "Metodico"], "abilita": ["Uccidere in silenzio", "Armi", "Pedinare", "Sparire"]},
    {"id": "ladro", "nome": "Ladro", "qualita": ["Agile", "Furbo", "Discreto"], "abilita": ["Scassinare", "Borseggiare", "Arrampicarsi", "Fuggire"]},
    {"id": "truffatore", "nome": "Truffatore", "qualita": ["Affascinante", "Sfrontato", "Credibile"], "abilita": ["Raggirare", "Recitare", "Documenti falsi", "Leggere le vittime"]},
    {"id": "contrabbandiere", "nome": "Contrabbandiere", "qualita": ["Freddo", "Affidabile", "Ben ammanicato"], "abilita": ["Nascondere merci", "Corrompere", "Guidare di notte", "Rotte segrete"]},
    {"id": "strozzino", "nome": "Strozzino", "qualita": ["Viscido", "Spietato", "Rancoroso"], "abilita": ["Prestare soldi", "Minacciare", "Conoscere i debitori", "Contare in fretta"]},
    {"id": "ricettatore", "nome": "Ricettatore", "qualita": ["Diffidente", "Ben informato", "Avido"], "abilita": ["Valutare refurtiva", "Contrattare", "Mercato nero", "Nascondere"]},
    {"id": "autista-della-banda", "nome": "Autista della banda", "qualita": ["Freddo", "Rapido", "Taciturno"], "abilita": ["Guidare veloce", "Seminare la polizia", "Conoscere le strade", "Motori truccati"]},
    {"id": "boss", "nome": "Boss", "qualita": ["Carismatico", "Spietato", "Prudente"], "abilita": ["Comandare", "Estorcere", "Corrompere", "Rete di informatori"]},
    {"id": "falsario", "nome": "Falsario", "qualita": ["Meticoloso", "Artista", "Riservato"], "abilita": ["Falsificare", "Riconoscere i falsi", "Inchiostri e carte", "Imitare firme"]},
    {"id": "scassinatore", "nome": "Scassinatore", "qualita": ["Silenzioso", "Metodico", "Calmo"], "abilita": ["Casseforti", "Serrature", "Allarmi", "Lavorare al buio"]}
  ]},
  {"id": "arte", "nome": "Arte e spettacolo", "raccoglitori": ["artista"], "ruoli": [
    {"id": "artista", "nome": "Artista", "qualita": ["Sensibile", "Ribelle", "Visionario"], "abilita": ["Dipingere", "Vedere bellezza ovunque", "Ambienti artistici", "Vendere un'opera"]},
    {"id": "attore", "nome": "Attore", "qualita": ["Istrionico", "Vanitoso", "Versatile"], "abilita": ["Recitare", "Imitare voci", "Piangere a comando", "Trucco"]},
    {"id": "musicista", "nome": "Musicista", "qualita": ["Notturno", "Passionale", "Squattrinato"], "abilita": ["Suonare", "Comporre", "Esibirsi", "Conoscere i locali"]},
    {"id": "cantante", "nome": "Cantante", "qualita": ["Carismatico", "Fragile", "Ambizioso"], "abilita": ["Cantare", "Stare sul palco", "Incantare il pubblico", "Social"]},
    {"id": "ballerino", "nome": "Ballerino", "qualita": ["Aggraziato", "Disciplinato", "Resistente"], "abilita": ["Danzare", "Equilibrio", "Acrobazie", "Sopportare il dolore"]},
    {"id": "fotografo", "nome": "Fotografo", "qualita": ["Paziente", "Discreto", "Occhio allenato"], "abilita": ["Fotografare", "Notare i dettagli", "Appostamenti", "Camera oscura"]},
    {"id": "scrittore", "nome": "Scrittore", "qualita": ["Introspettivo", "Distratto", "Curioso"], "abilita": ["Scrivere", "Fare ricerche", "Capire le persone", "Inventare storie"]},
    {"id": "tatuatore", "nome": "Tatuatore", "qualita": ["Ribelle", "Preciso", "Tranquillo"], "abilita": ["Tatuare", "Disegnare", "Conoscere le bande", "Ascoltare confidenze"]},
    {"id": "comico", "nome": "Comico", "qualita": ["Arguto", "Malinconico", "Sfacciato"], "abilita": ["Battute", "Improvvisare", "Imitazioni", "Smontare i potenti"]},
    {"id": "writer", "nome": "Writer", "qualita": ["Ribelle", "Notturno", "Agile"], "abilita": ["Graffiti", "Arrampicarsi", "Fuggire dalla polizia", "Conoscere la città"]}
  ]},
  {"id": "scuola", "nome": "Scuola e sapere", "raccoglitori": [], "ruoli": [
    {"id": "insegnante", "nome": "Insegnante", "qualita": ["Paziente", "Idealista", "Severo"], "abilita": ["Spiegare", "Gestire una classe", "Capire i ragazzi", "Correggere compiti"]},
    {"id": "professore-universitario", "nome": "Professore universitario", "qualita": ["Erudito", "Distratto", "Pedante"], "abilita": ["Tenere lezioni", "Ricerca", "Biblioteche", "Conferenze"]},
    {"id": "studente", "nome": "Studente", "qualita": ["Curioso", "Squattrinato", "Notturno"], "abilita": ["Studiare all'ultimo", "Feste", "Internet", "Arrangiarsi"]},
    {"id": "ricercatore", "nome": "Ricercatore", "qualita": ["Ostinato", "Precario", "Brillante"], "abilita": ["Laboratorio", "Analisi", "Scrivere articoli", "Trovare fondi"]},
    {"id": "bibliotecario", "nome": "Bibliotecario", "qualita": ["Riservato", "Ordinato", "Memoria di ferro"], "abilita": ["Trovare libri", "Archivi", "Leggere in fretta", "Zittire chiunque"]},
    {"id": "archeologo", "nome": "Archeologo", "qualita": ["Avventuroso", "Erudito", "Testardo"], "abilita": ["Scavi", "Datare reperti", "Lingue antiche", "Tombe e trappole"]},
    {"id": "bidello", "nome": "Bidello", "qualita": ["Bonario", "Osservatore", "Onnipresente"], "abilita": ["Conoscere ogni stanza", "Chiavi della scuola", "Sapere i segreti", "Aggiustare tutto"]},
    {"id": "maestro-elementare", "nome": "Maestro elementare", "qualita": ["Dolce", "Fantasioso", "Inarrestabile"], "abilita": ["Raccontare storie", "Calmare i bambini", "Lavoretti", "Riconoscere i problemi"]},
    {"id": "guida-turistica", "nome": "Guida turistica", "qualita": ["Loquace", "Colto", "Sorridente"], "abilita": ["Raccontare la storia", "Lingue straniere", "Conoscere la città", "Gestire gruppi"]},
    {"id": "allenatore", "nome": "Allenatore", "qualita": ["Motivatore", "Severo", "Appassionato"], "abilita": ["Allenare", "Tattica", "Leggere la partita", "Urlare dalla panchina"]}
  ]},
  {"id": "mani", "nome": "Mani e fatica", "raccoglitori": [], "ruoli": [
    {"id": "muratore", "nome": "Muratore", "qualita": ["Robusto", "Pratico", "Sincero"], "abilita": ["Costruire", "Cemento e mattoni", "Lavorare in altezza", "Valutare un edificio"]},
    {"id": "falegname", "nome": "Falegname", "qualita": ["Preciso", "Ingegnoso", "Silenzioso"], "abilita": ["Lavorare il legno", "Riparare mobili", "Attrezzi", "Intagliare"]},
    {"id": "contadino", "nome": "Contadino", "qualita": ["Paziente", "Testardo", "Concreto"], "abilita": ["Coltivare", "Allevare", "Prevedere il tempo", "Guidare il trattore"]},
    {"id": "pescatore", "nome": "Pescatore", "qualita": ["Silenzioso", "Superstizioso", "Robusto"], "abilita": ["Pescare", "Barche", "Leggere il mare", "Nodi"]},
    {"id": "camionista", "nome": "Camionista", "qualita": ["Solitario", "Resistente", "Chiacchierone"], "abilita": ["Guidare per ore", "Conoscere le autostrade", "Radio CB", "Dormire ovunque"]},
    {"id": "operaio", "nome": "Operaio", "qualita": ["Solidale", "Stanco", "Tenace"], "abilita": ["Macchinari", "Turni di notte", "Sindacato", "Riparazioni"]},
    {"id": "giardiniere", "nome": "Giardiniere", "qualita": ["Tranquillo", "Pollice verde", "Osservatore"], "abilita": ["Piante", "Potare", "Entrare nelle ville", "Conoscere i veleni"]},
    {"id": "netturbino", "nome": "Netturbino", "qualita": ["Mattiniero", "Invisibile", "Osservatore"], "abilita": ["Conoscere ogni strada", "Trovare oggetti", "Guidare il camion", "Sapere chi butta cosa"]},
    {"id": "magazziniere", "nome": "Magazziniere", "qualita": ["Robusto", "Ordinato", "Svelto"], "abilita": ["Muletto", "Inventari", "Sollevare pesi", "Trovare qualsiasi cosa"]},
    {"id": "saldatore", "nome": "Saldatore", "qualita": ["Duro", "Concentrato", "Coraggioso"], "abilita": ["Saldare", "Lavorare il metallo", "Tagliare lamiere", "Resistere al calore"]}
  ]},
  {"id": "vite", "nome": "Vite comuni", "raccoglitori": ["ragazzo"], "ruoli": [
    {"id": "ragazzo-di-quartiere", "nome": "Ragazzo di quartiere", "qualita": ["Sveglio", "Sfrontato", "Leale"], "abilita": ["Conoscere il quartiere", "Correre", "Arrangiarsi", "Amici ovunque"]},
    {"id": "pensionato", "nome": "Pensionato", "qualita": ["Saggio", "Brontolone", "Curioso"], "abilita": ["Ricordare il passato", "Giocare a carte", "Osservare i cantieri", "Conoscere tutti"]},
    {"id": "genitore-single", "nome": "Genitore single", "qualita": ["Stanco", "Tenace", "Organizzato"], "abilita": ["Fare mille cose", "Cucinare in fretta", "Proteggere i figli", "Pazienza infinita"]},
    {"id": "disoccupato", "nome": "Disoccupato", "qualita": ["Disilluso", "Ingegnoso", "Libero"], "abilita": ["Arrangiarsi", "Colloqui", "Tempo libero", "Lavoretti"]},
    {"id": "senzatetto", "nome": "Senzatetto", "qualita": ["Resistente", "Invisibile", "Saggio"], "abilita": ["Sopravvivere in strada", "Trovare riparo", "Conoscere i vicoli", "Leggere le persone"]},
    {"id": "sportivo", "nome": "Sportivo", "qualita": ["Competitivo", "Disciplinato", "Resistente"], "abilita": ["Correre", "Allenarsi", "Lavoro di squadra", "Sopportare la fatica"]},
    {"id": "influencer", "nome": "Influencer", "qualita": ["Vanitoso", "Carismatico", "Sempre connesso"], "abilita": ["Social", "Creare tendenze", "Farsi notare", "Sponsor"]},
    {"id": "viaggiatore", "nome": "Viaggiatore", "qualita": ["Curioso", "Adattabile", "Spensierato"], "abilita": ["Lingue straniere", "Orientarsi", "Fare amicizia", "Viaggiare con poco"]},
    {"id": "volontario", "nome": "Volontario", "qualita": ["Altruista", "Ottimista", "Instancabile"], "abilita": ["Soccorso", "Organizzare raccolte", "Ascoltare", "Conoscere i bisognosi"]},
    {"id": "casalinga", "nome": "Casalinga", "qualita": ["Previdente", "Pratica", "Pettegola"], "abilita": ["Cucinare", "Gestire la casa", "Sapere tutto del palazzo", "Risparmiare"]}
  ]}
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
    "Palentos: fiamme sul mare (Echoes)",
    "La porta sull'infinito (Echoes)",
    "Uragiri: il tradimento (Echoes)",
    "La svastica sulla luna (Echoes)",
    "1722 (Echoes)"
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
    "Palentos: fiamme sul mare (Echoes)",
    "1722 (Echoes)",
    "New Orleans 1920 (Echoes)"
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
    "Red Creek (manuale)",
    "Palentos: fiamme sul mare (Echoes)"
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
    "La porta sull'infinito (Echoes)",
    "La svastica sulla luna (Echoes)",
    "New Orleans 1920 (Echoes)"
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
    "New Orleans 1920 (Echoes)",
    "Red Creek (manuale)",
    "La porta sull'infinito (Echoes)",
    "esempi del manuale"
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
    "New Orleans 1920 (Echoes)",
    "Palentos: fiamme sul mare (Echoes)",
    "1722 (Echoes)",
    "Uragiri: il tradimento (Echoes)",
    "La porta sull'infinito (Echoes)"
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
    "Red Creek (manuale)",
    "Uragiri: il tradimento (Echoes)",
    "Palentos: fiamme sul mare (Echoes)",
    "New Orleans 1920 (Echoes)",
    "1722 (Echoes)"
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
    "Red Creek (manuale)",
    "1722 (Echoes)",
    "La svastica sulla luna (Echoes)",
    "New Orleans 1920 (Echoes)"
   ]
  }
 ],
 "ambientazioni": [
  "redcreek"
 ],
 "schede": [
  "Red Creek"
 ],
 "famiglie": [
  {"id": "armi", "nome": "Armi", "raccoglitori": ["guerriero"], "ruoli": [
    {"id": "samurai", "nome": "Samurai", "qualita": ["Disciplinato", "Onorevole", "Glaciale"], "abilita": ["Katana", "Codice del guerriero", "Calligrafia", "Meditare"]},
    {"id": "ronin", "nome": "Ronin", "qualita": ["Disilluso", "Fiero", "Solitario"], "abilita": ["Katana", "Vagabondare", "Vendere la spada", "Reggere il sakè"]},
    {"id": "legionario", "nome": "Legionario", "qualita": ["Disciplinato", "Robusto", "Veterano"], "abilita": ["Gladio e scudo", "Formazione a testuggine", "Marciare", "Costruire accampamenti"]},
    {"id": "moschettiere", "nome": "Moschettiere", "qualita": ["Spavaldo", "Leale", "Galante"], "abilita": ["Spada", "Moschetto", "Duello", "Cavalcare"]},
    {"id": "cavaliere-crociato", "nome": "Cavaliere crociato", "qualita": ["Devoto", "Ferreo", "Tormentato"], "abilita": ["Spada lunga", "Combattere a cavallo", "Pregare", "Lingue d'oriente"]},
    {"id": "gladiatore", "nome": "Gladiatore", "qualita": ["Feroce", "Spettacolare", "Indomito"], "abilita": ["Combattere nell'arena", "Infiammare la folla", "Rete e tridente", "Sopravvivere"]},
    {"id": "arciere-inglese", "nome": "Arciere inglese", "qualita": ["Robusto", "Testardo", "Occhio fino"], "abilita": ["Arco lungo", "Tiro rapido", "Caccia", "Vivere nei boschi"]},
    {"id": "soldato-di-fanteria", "nome": "Soldato di fanteria", "qualita": ["Stanco", "Solidale", "Spaventato"], "abilita": ["Fucile", "Trincee", "Sopravvivere", "Lettere a casa"]},
    {"id": "partigiano", "nome": "Partigiano", "qualita": ["Coraggioso", "Idealista", "Prudente"], "abilita": ["Sabotaggi", "Nascondersi in montagna", "Staffetta", "Armi recuperate"]},
    {"id": "guerriero-vichingo", "nome": "Guerriero vichingo", "qualita": ["Feroce", "Superstizioso", "Gioviale"], "abilita": ["Ascia", "Navigare", "Razzie", "Canti di battaglia"]}
  ]},
  {"id": "mare", "nome": "Mare", "raccoglitori": ["marinaio"], "ruoli": [
    {"id": "marinaio", "nome": "Marinaio", "qualita": ["Robusto", "Superstizioso", "Allegro"], "abilita": ["Vele e nodi", "Arrampicarsi sugli alberi", "Leggere il mare", "Canti marinari"]},
    {"id": "pirata", "nome": "Pirata", "qualita": ["Spavaldo", "Crudele", "Libero"], "abilita": ["Abbordaggio", "Sciabola", "Reggere il rum", "Seppellire tesori"]},
    {"id": "capitano-di-nave", "nome": "Capitano di nave", "qualita": ["Autorevole", "Fermo", "Lupo di mare"], "abilita": ["Comandare la ciurma", "Navigare", "Carte nautiche", "Tattica navale"]},
    {"id": "corsaro", "nome": "Corsaro", "qualita": ["Elegante", "Opportunista", "Patriottico"], "abilita": ["Lettere di corsa", "Abbordaggio", "Diplomazia", "Cannoni"]},
    {"id": "mozzo", "nome": "Mozzo", "qualita": ["Svelto", "Ingenuo", "Curioso"], "abilita": ["Arrampicarsi", "Pulire il ponte", "Ascoltare di nascosto", "Nascondersi nella stiva"]},
    {"id": "navigatore", "nome": "Navigatore", "qualita": ["Preciso", "Calmo", "Erudito"], "abilita": ["Leggere le stelle", "Sestante", "Carte nautiche", "Calcolare la rotta"]},
    {"id": "cannoniere", "nome": "Cannoniere", "qualita": ["Rumoroso", "Mezzo sordo", "Spericolato"], "abilita": ["Cannoni", "Polvere da sparo", "Mirare", "Riparare"]},
    {"id": "nostromo", "nome": "Nostromo", "qualita": ["Burbero", "Leale", "Severo"], "abilita": ["Comandare i marinai", "Riparare la nave", "Mantenere l'ordine", "Nodi"]},
    {"id": "cuoco-di-bordo", "nome": "Cuoco di bordo", "qualita": ["Pigro", "Ironico", "Pieno di storie"], "abilita": ["Cucinare con poco", "Rum", "Raccontare storie", "Coltellacci"]},
    {"id": "naufrago", "nome": "Naufrago", "qualita": ["Solitario", "Ingegnoso", "Mezzo matto"], "abilita": ["Sopravvivere", "Pescare a mani nude", "Costruire zattere", "Parlare da solo"]}
  ]},
  {"id": "frontiera", "nome": "Frontiera", "raccoglitori": ["pistolero"], "ruoli": [
    {"id": "pistolero", "nome": "Pistolero", "qualita": ["Glaciale", "Rapido", "Silenzioso"], "abilita": ["Estrarre veloce", "Mira", "Cavalcare", "Leggere l'avversario"]},
    {"id": "cowboy", "nome": "Cowboy", "qualita": ["Indipendente", "Leale", "Testardo"], "abilita": ["Lazo", "Mandrie", "Cavalcare", "Dormire sotto le stelle"]},
    {"id": "sceriffo", "nome": "Sceriffo", "qualita": ["Giusto", "Solo", "Testardo"], "abilita": ["Fare rispettare la legge", "Pistola", "Interrogare", "Conoscere la città"]},
    {"id": "cercatore-d-oro", "nome": "Cercatore d'oro", "qualita": ["Ottimista", "Avido", "Paranoico"], "abilita": ["Setacciare", "Scavare", "Riconoscere l'oro", "Difendere la concessione"]},
    {"id": "scout-di-frontiera", "nome": "Scout di frontiera", "qualita": ["Silenzioso", "Resistente", "Guardingo"], "abilita": ["Seguire tracce", "Sopravvivere nel deserto", "Lingue native", "Fucile"]},
    {"id": "cacciatore-di-pellicce", "nome": "Cacciatore di pellicce", "qualita": ["Rude", "Solitario", "Resistente"], "abilita": ["Trappole", "Scuoiare", "Sopravvivere al freddo", "Commerciare"]},
    {"id": "pioniere", "nome": "Pioniere", "qualita": ["Tenace", "Speranzoso", "Pratico"], "abilita": ["Costruire", "Coltivare", "Guidare carri", "Difendere la famiglia"]},
    {"id": "conducente-di-diligenza", "nome": "Conducente di diligenza", "qualita": ["Veloce", "Chiacchierone", "Sangue freddo"], "abilita": ["Guidare la diligenza", "Seminare banditi", "Conoscere le strade", "Doppietta"]},
    {"id": "imbonitore", "nome": "Imbonitore", "qualita": ["Loquace", "Bugiardo", "Simpatico"], "abilita": ["Vendere elisir", "Parlare alle folle", "Giochi di prestigio", "Fuggire dalla città"]},
    {"id": "medico-di-frontiera", "nome": "Medico di frontiera", "qualita": ["Cinico", "Ubriacone", "Esperto"], "abilita": ["Estrarre pallottole", "Amputare", "Whisky come anestetico", "Diagnosi"]}
  ]},
  {"id": "sapere", "nome": "Sapere", "raccoglitori": ["studioso"], "ruoli": [
    {"id": "studioso", "nome": "Studioso", "qualita": ["Erudito", "Curioso", "Pedante"], "abilita": ["Biblioteche", "Lingue antiche", "Storia", "Decifrare"]},
    {"id": "medico-della-peste", "nome": "Medico della peste", "qualita": ["Inquietante", "Coraggioso", "Razionale"], "abilita": ["Curare", "Riconoscere il contagio", "Erbe", "Proteggersi dal contagio"]},
    {"id": "alchimista", "nome": "Alchimista", "qualita": ["Ossessivo", "Segreto", "Geniale"], "abilita": ["Distillare", "Esperimenti", "Veleni", "Testi ermetici"]},
    {"id": "scriba", "nome": "Scriba", "qualita": ["Paziente", "Preciso", "Discreto"], "abilita": ["Geroglifici", "Scrivere", "Archivi", "Conti del tempio"]},
    {"id": "astrologo", "nome": "Astrologo", "qualita": ["Enigmatico", "Persuasivo", "Erudito"], "abilita": ["Leggere le stelle", "Oroscopi", "Calendari", "Consigliare i potenti"]},
    {"id": "architetto", "nome": "Architetto", "qualita": ["Visionario", "Orgoglioso", "Preciso"], "abilita": ["Progettare", "Calcoli", "Dirigere i cantieri", "Passaggi segreti"]},
    {"id": "inventore-rinascimentale", "nome": "Inventore rinascimentale", "qualita": ["Geniale", "Disordinato", "Insaziabile"], "abilita": ["Macchine", "Disegnare", "Anatomia", "Scrittura speculare"]},
    {"id": "archeologo", "nome": "Archeologo", "qualita": ["Avventuroso", "Erudito", "Scettico"], "abilita": ["Scavi", "Trappole antiche", "Lingue morte", "Datare reperti"]},
    {"id": "monaco-amanuense", "nome": "Monaco amanuense", "qualita": ["Paziente", "Devoto", "Curioso"], "abilita": ["Copiare manoscritti", "Latino", "Miniare", "Biblioteche segrete"]},
    {"id": "naturalista", "nome": "Naturalista", "qualita": ["Curioso", "Entusiasta", "Meticoloso"], "abilita": ["Classificare", "Disegnare animali", "Viaggi", "Sopravvivere"]}
  ]},
  {"id": "commerci", "nome": "Commerci", "raccoglitori": ["mercante"], "ruoli": [
    {"id": "mercante", "nome": "Mercante", "qualita": ["Scaltro", "Ambizioso", "Persuasivo"], "abilita": ["Contrattare", "Rotte commerciali", "Valutare merci", "Lingue dei porti"]},
    {"id": "banchiere", "nome": "Banchiere", "qualita": ["Ricco", "Calcolatore", "Influente"], "abilita": ["Prestiti", "Lettere di cambio", "Conoscere i debiti altrui", "Corrompere"]},
    {"id": "mercante-di-spezie", "nome": "Mercante di spezie", "qualita": ["Esotico", "Affabile", "Avido"], "abilita": ["Spezie", "Carovane", "Contrattare", "Veleni"]},
    {"id": "oste", "nome": "Oste", "qualita": ["Accogliente", "Furbo", "Pettegolo"], "abilita": ["Sapere tutto", "Sedare risse", "Vino e birra", "Stanze nascoste"]},
    {"id": "contrabbandiere-di-liquori", "nome": "Contrabbandiere di liquori", "qualita": ["Spavaldo", "Elegante", "Rischioso"], "abilita": ["Distillare", "Nascondere casse", "Corrompere poliziotti", "Guidare di notte"]},
    {"id": "venditore-ambulante", "nome": "Venditore ambulante", "qualita": ["Chiacchierone", "Instancabile", "Furbo"], "abilita": ["Vendere qualsiasi cosa", "Conoscere i paesi", "Raccogliere notizie", "Imbrogliare sul peso"]},
    {"id": "armatore", "nome": "Armatore", "qualita": ["Ricco", "Rischioso", "Ben informato"], "abilita": ["Possedere navi", "Assicurare carichi", "Contatti nei porti", "Investire"]},
    {"id": "usuraio", "nome": "Usuraio", "qualita": ["Viscido", "Spietato", "Taccagno"], "abilita": ["Prestare a strozzo", "Ricattare", "Contare monete", "Riconoscere i disperati"]},
    {"id": "cambiavalute", "nome": "Cambiavalute", "qualita": ["Rapido", "Diffidente", "Preciso"], "abilita": ["Monete straniere", "Riconoscere il falso", "Calcolare a mente", "Pesare l'oro"]},
    {"id": "mercante-d-arte", "nome": "Mercante d'arte", "qualita": ["Raffinato", "Snob", "Doppiogiochista"], "abilita": ["Valutare opere", "Riconoscere falsi", "Aste", "Collezionisti"]}
  ]},
  {"id": "fede", "nome": "Fede", "raccoglitori": ["religioso"], "ruoli": [
    {"id": "monaco", "nome": "Monaco", "qualita": ["Sereno", "Frugale", "Silenzioso"], "abilita": ["Meditare", "Coltivare", "Erbe medicinali", "Bastone"]},
    {"id": "sacerdote-egizio", "nome": "Sacerdote egizio", "qualita": ["Solenne", "Potente", "Misterioso"], "abilita": ["Riti funerari", "Geroglifici", "Imbalsamare", "Leggere gli astri"]},
    {"id": "missionario", "nome": "Missionario", "qualita": ["Determinato", "Generoso", "Ingenuo"], "abilita": ["Predicare", "Lingue straniere", "Curare", "Viaggiare"]},
    {"id": "badessa", "nome": "Badessa", "qualita": ["Severa", "Saggia", "Riservata"], "abilita": ["Gestire il convento", "Erbe", "Custodire segreti", "Preghiera"]},
    {"id": "templare", "nome": "Templare", "qualita": ["Ferreo", "Devoto", "Segreto"], "abilita": ["Spada", "Combattere a cavallo", "Custodire reliquie", "Finanza"]},
    {"id": "inquisitore", "nome": "Inquisitore", "qualita": ["Implacabile", "Sospettoso", "Colto"], "abilita": ["Interrogare", "Processi", "Smascherare eretici", "Leggere le confessioni"]},
    {"id": "predicatore", "nome": "Predicatore", "qualita": ["Ispirato", "Tonante", "Ambiguo"], "abilita": ["Predicare", "Convertire", "Citare le scritture", "Infiammare la folla"]},
    {"id": "uomo-della-medicina", "nome": "Uomo della medicina", "qualita": ["Saggio", "Calmo", "Visionario"], "abilita": ["Erbe medicinali", "Visioni", "Parlare con gli spiriti", "Riti"]},
    {"id": "pellegrino", "nome": "Pellegrino", "qualita": ["Devoto", "Resistente", "Umile"], "abilita": ["Viaggiare a piedi", "Chiedere ospitalità", "Reliquie", "Conoscere le strade"]},
    {"id": "eremita", "nome": "Eremita", "qualita": ["Burbero", "Saggio", "Solitario"], "abilita": ["Erbe", "Digiunare", "Profezie", "Vivere di poco"]}
  ]},
  {"id": "fuorilegge", "nome": "Fuorilegge", "raccoglitori": ["fuorilegge"], "ruoli": [
    {"id": "fuorilegge", "nome": "Fuorilegge", "qualita": ["Ricercato", "Spavaldo", "Leale ai suoi"], "abilita": ["Pistole", "Assaltare treni", "Cavalcare", "Nascondersi"]},
    {"id": "brigante", "nome": "Brigante", "qualita": ["Selvaggio", "Generoso con i poveri", "Astuto"], "abilita": ["Agguati", "Montagne", "Coltello", "Ricatti"]},
    {"id": "ladro-di-tombe", "nome": "Ladro di tombe", "qualita": ["Avido", "Coraggioso", "Superstizioso"], "abilita": ["Scavare", "Trappole", "Riconoscere i tesori", "Mercato nero"]},
    {"id": "gangster", "nome": "Gangster", "qualita": ["Elegante", "Spietato", "Ambizioso"], "abilita": ["Mitra", "Estorcere", "Corrompere", "Locali clandestini"]},
    {"id": "ninja", "nome": "Ninja", "qualita": ["Invisibile", "Silenzioso", "Letale"], "abilita": ["Muoversi nell'ombra", "Shuriken", "Travestimenti", "Veleni"]},
    {"id": "truffatore", "nome": "Truffatore", "qualita": ["Affascinante", "Bugiardo", "Sfrontato"], "abilita": ["Raggirare", "Falsificare", "Identità false", "Fuggire di notte"]},
    {"id": "spia", "nome": "Spia", "qualita": ["Camaleontico", "Freddo", "Poliglotta"], "abilita": ["Codici", "Origliare", "Infiltrarsi", "Mentire"]},
    {"id": "baro", "nome": "Baro", "qualita": ["Impassibile", "Elegante", "Fortunato"], "abilita": ["Barare a carte", "Leggere i bluff", "Pistola nascosta", "Fuggire dal saloon"]},
    {"id": "pirata-di-fiume", "nome": "Pirata di fiume", "qualita": ["Furbo", "Spavaldo", "Rapido"], "abilita": ["Barche veloci", "Agguati", "Nascondersi nei canneti", "Contrattare"]},
    {"id": "sicario-della-famiglia", "nome": "Sicario della famiglia", "qualita": ["Freddo", "Fedele", "Silenzioso"], "abilita": ["Uccidere", "Pedinare", "Garrotta", "Sparire"]}
  ]},
  {"id": "legge", "nome": "Legge e potere", "raccoglitori": ["legge"], "ruoli": [
    {"id": "marshal", "nome": "Marshal", "qualita": ["Tenace", "Giusto", "Implacabile"], "abilita": ["Seguire tracce", "Pistola", "Arrestare", "Taglie"]},
    {"id": "giudice", "nome": "Giudice", "qualita": ["Severo", "Imparziale", "Temuto"], "abilita": ["Leggi", "Interrogare", "Processi", "Riconoscere le bugie"]},
    {"id": "ufficiale", "nome": "Ufficiale", "qualita": ["Autorevole", "Rigido", "Coraggioso"], "abilita": ["Comandare", "Strategia", "Leggere mappe", "Cavalcare"]},
    {"id": "diplomatico", "nome": "Diplomatico", "qualita": ["Cortese", "Poliglotta", "Imperscrutabile"], "abilita": ["Negoziare", "Protocollo", "Lingue", "Banchetti"]},
    {"id": "nobile", "nome": "Nobile", "qualita": ["Altezzoso", "Raffinato", "Influente"], "abilita": ["Etichetta", "Intrighi", "Comandare", "Equitazione"]},
    {"id": "cortigiano", "nome": "Cortigiano", "qualita": ["Adulatore", "Elegante", "Opportunista"], "abilita": ["Lusingare", "Ballare", "Sapere chi conta", "Veleni di corte"]},
    {"id": "signore-feudale", "nome": "Signore feudale", "qualita": ["Fiero", "Ambizioso", "Diffidente"], "abilita": ["Comandare samurai", "Strategia", "Cerimonia del tè", "Alleanze"]},
    {"id": "consigliere", "nome": "Consigliere", "qualita": ["Prudente", "Machiavellico", "Lungimirante"], "abilita": ["Consigliare", "Leggere le persone", "Leggi", "Mettere zizzania"]},
    {"id": "esattore-delle-tasse", "nome": "Esattore delle tasse", "qualita": ["Odiato", "Pignolo", "Inflessibile"], "abilita": ["Contare", "Riscuotere", "Scovare i furbi", "Registri"]},
    {"id": "agente-del-proibizionismo", "nome": "Agente del proibizionismo", "qualita": ["Integerrimo", "Ostinato", "Solo"], "abilita": ["Retate", "Pistola", "Pedinare", "Interrogare"]}
  ]},
  {"id": "arti", "nome": "Arti", "raccoglitori": [], "ruoli": [
    {"id": "pittore", "nome": "Pittore", "qualita": ["Sensibile", "Squattrinato", "Geniale"], "abilita": ["Dipingere", "Ritratti", "Mescolare colori", "Trovare mecenati"]},
    {"id": "musicista-jazz", "nome": "Musicista jazz", "qualita": ["Notturno", "Passionale", "Libero"], "abilita": ["Tromba", "Improvvisare", "Locali clandestini", "Conoscere tutti"]},
    {"id": "attore-di-teatro", "nome": "Attore di teatro", "qualita": ["Istrionico", "Vanitoso", "Versatile"], "abilita": ["Recitare", "Trucco", "Memoria", "Imitare"]},
    {"id": "geisha", "nome": "Geisha", "qualita": ["Raffinata", "Discreta", "Osservatrice"], "abilita": ["Cerimonia del tè", "Danza", "Conversazione", "Ascoltare segreti"]},
    {"id": "poeta", "nome": "Poeta", "qualita": ["Struggente", "Fiero", "Ipersensibile"], "abilita": ["Versi", "Satira", "Recitare a memoria", "Duelli verbali"]},
    {"id": "scultore", "nome": "Scultore", "qualita": ["Robusto", "Paziente", "Perfezionista"], "abilita": ["Scolpire", "Valutare il marmo", "Anatomia", "Lavorare per i potenti"]},
    {"id": "giullare", "nome": "Giullare", "qualita": ["Irriverente", "Arguto", "Malinconico"], "abilita": ["Battute", "Acrobazie", "Giocoleria", "Dire verità scomode"]},
    {"id": "cantante-di-cabaret", "nome": "Cantante di cabaret", "qualita": ["Magnetica", "Ironica", "Malinconica"], "abilita": ["Cantare", "Ammaliare", "Ascoltare i clienti", "Segreti dei potenti"]},
    {"id": "fotografo", "nome": "Fotografo", "qualita": ["Osservatore", "Curioso", "Moderno"], "abilita": ["Fotografare", "Camera oscura", "Ritratti", "Testimoniare"]},
    {"id": "cantastorie", "nome": "Cantastorie", "qualita": ["Memorioso", "Coinvolgente", "Pittoresco"], "abilita": ["Raccontare", "Musica", "Notizie dai paesi", "Satira"]}
  ]},
  {"id": "mestieri", "nome": "Mestieri", "raccoglitori": [], "ruoli": [
    {"id": "fabbro", "nome": "Fabbro", "qualita": ["Forte", "Orgoglioso", "Brusco"], "abilita": ["Forgiare", "Ferrare cavalli", "Riparare armi", "Martello"]},
    {"id": "levatrice", "nome": "Levatrice", "qualita": ["Saggia", "Calma", "Rispettata"], "abilita": ["Far nascere", "Erbe", "Segreti delle famiglie", "Rimedi"]},
    {"id": "cuoco-di-corte", "nome": "Cuoco di corte", "qualita": ["Raffinato", "Irascibile", "Creativo"], "abilita": ["Banchetti", "Riconoscere i veleni", "Gestire le cucine", "Ricette segrete"]},
    {"id": "contadino", "nome": "Contadino", "qualita": ["Testardo", "Paziente", "Concreto"], "abilita": ["Coltivare", "Allevare", "Prevedere il tempo", "Forca"]},
    {"id": "minatore", "nome": "Minatore", "qualita": ["Tenace", "Burbero", "Solidale"], "abilita": ["Scavare", "Esplosivi", "Fiutare il gas", "Lavorare al buio"]},
    {"id": "tipografo", "nome": "Tipografo", "qualita": ["Preciso", "Sovversivo", "Instancabile"], "abilita": ["Stampare", "Comporre testi", "Volantini clandestini", "Riconoscere i caratteri"]},
    {"id": "fornaio", "nome": "Fornaio", "qualita": ["Mattiniero", "Bonario", "Pettegolo"], "abilita": ["Impastare", "Forno", "Sfamare tutti", "Conoscere il quartiere"]},
    {"id": "barbiere-chirurgo", "nome": "Barbiere chirurgo", "qualita": ["Loquace", "Pratico", "Mani ferme"], "abilita": ["Radere", "Salassi", "Estrarre denti", "Medicare ferite"]},
    {"id": "ferroviere", "nome": "Ferroviere", "qualita": ["Puntuale", "Robusto", "Fiero"], "abilita": ["Guidare locomotive", "Conoscere le linee", "Riparare binari", "Telegrafo"]},
    {"id": "infermiera-di-guerra", "nome": "Infermiera di guerra", "qualita": ["Coraggiosa", "Instancabile", "Compassionevole"], "abilita": ["Medicare", "Ospedali da campo", "Consolare", "Lavorare sotto le bombe"]}
  ]}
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
    "Il sole nero (Echoes)",
    "La svastica sulla luna (Echoes)",
    "esempi del manuale"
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
    "New Orleans 1920 (Echoes)",
    "Die Koeniger Akademie (manuale)",
    "1722 (Echoes)",
    "esempi del manuale"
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
    "New Orleans 1920 (Echoes)",
    "La svastica sulla luna (Echoes)",
    "esempi del manuale",
    "La porta sull'infinito (Echoes)"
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
    "esempi del manuale",
    "Il sole nero (Echoes)",
    "La svastica sulla luna (Echoes)",
    "Die Koeniger Akademie (manuale)"
   ]
  }
 ],
 "ambientazioni": [],
 "schede": [],
 "famiglie": [
  {"id": "cacciatori", "nome": "Cacciatori", "raccoglitori": ["cacciatore"], "ruoli": [
    {"id": "cacciatore-di-mostri", "nome": "Cacciatore di mostri", "qualita": ["Spietato", "Segnato", "Determinato"], "abilita": ["Armi d'argento", "Conoscere i mostri", "Trappole", "Seguire tracce"]},
    {"id": "cacciatore-di-vampiri", "nome": "Cacciatore di vampiri", "qualita": ["Ossessionato", "Freddo", "Devoto"], "abilita": ["Paletti e balestra", "Riconoscere i vampiri", "Acqua santa", "Agire di giorno"]},
    {"id": "esorcista", "nome": "Esorcista", "qualita": ["Tenace", "Imperturbabile", "Segnato dal male"], "abilita": ["Scacciare demoni", "Latino antico", "Riconoscere possessioni", "Pregare"]},
    {"id": "mercenario-dell-occulto", "nome": "Mercenario dell'occulto", "qualita": ["Cinico", "Pragmatico", "Costoso"], "abilita": ["Armi", "Rituali di protezione", "Contrattare", "Sopravvivere"]},
    {"id": "ex-poliziotto", "nome": "Ex poliziotto", "qualita": ["Disilluso", "Testardo", "Insonne"], "abilita": ["Indagare", "Pistola", "Contatti in centrale", "Interrogare"]},
    {"id": "reduce", "nome": "Reduce", "qualita": ["Duro", "Tormentato", "Leale"], "abilita": ["Armi da fuoco", "Sopravvivere", "Tattica", "Resistere alla paura"]},
    {"id": "sopravvissuta", "nome": "Sopravvissuta", "qualita": ["Tenace", "Spaventata", "Ingegnosa"], "abilita": ["Correre", "Nascondersi", "Improvvisare armi", "Non arrendersi"]},
    {"id": "guardiacaccia", "nome": "Guardiacaccia", "qualita": ["Robusto", "Silenzioso", "Superstizioso"], "abilita": ["Fucile", "Conoscere il bosco", "Trappole", "Seguire le impronte"]},
    {"id": "agente-dell-occulto", "nome": "Agente dell'occulto", "qualita": ["Freddo", "Riservato", "Addestrato"], "abilita": ["Insabbiare", "Armi speciali", "Archivi segreti", "Interrogare"]},
    {"id": "cacciatrice-ereditaria", "nome": "Cacciatrice ereditaria", "qualita": ["Predestinata", "Ribelle", "Agile"], "abilita": ["Arti marziali", "Paletti", "Percepire il male", "Riprendersi in fretta"]}
  ]},
  {"id": "occulto", "nome": "Occulto", "raccoglitori": ["medium"], "ruoli": [
    {"id": "medium", "nome": "Medium", "qualita": ["Sensibile", "Stanco", "Inquietante"], "abilita": ["Parlare con i morti", "Sedute spiritiche", "Trance", "Percepire presenze"]},
    {"id": "sensitivo", "nome": "Sensitivo", "qualita": ["Empatico", "Fragile", "Intuitivo"], "abilita": ["Leggere gli oggetti", "Visioni", "Percepire emozioni", "Prevedere il pericolo"]},
    {"id": "strega", "nome": "Strega", "qualita": ["Scaltra", "Indipendente", "Pericolosa"], "abilita": ["Maledire", "Pozioni", "Protezioni", "Parlare con gli animali"]},
    {"id": "occultista", "nome": "Occultista", "qualita": ["Erudito", "Ossessivo", "Arrogante"], "abilita": ["Conoscenze proibite", "Rituali", "Simboli", "Lingue morte"]},
    {"id": "cartomante", "nome": "Cartomante", "qualita": ["Enigmatica", "Teatrale", "Perspicace"], "abilita": ["Tarocchi", "Leggere le persone", "Raccontare il futuro", "Imbrogliare"]},
    {"id": "ipnotista", "nome": "Ipnotista", "qualita": ["Magnetico", "Calmo", "Manipolatore"], "abilita": ["Ipnosi", "Suggestione", "Far ricordare", "Far dimenticare"]},
    {"id": "negromante", "nome": "Negromante", "qualita": ["Gelido", "Ambizioso", "Macabro"], "abilita": ["Evocare i morti", "Comandare i non morti", "Rituali di sangue", "Parlare con i cadaveri"]},
    {"id": "indagatore-del-paranormale", "nome": "Indagatore del paranormale", "qualita": ["Entusiasta", "Scettico", "Tecnologico"], "abilita": ["Registrare voci", "Termocamere", "Notti in case infestate", "Ricerche d'archivio"]},
    {"id": "sciamano", "nome": "Sciamano", "qualita": ["Saggio", "Calmo", "Visionario"], "abilita": ["Viaggi spirituali", "Erbe", "Parlare con gli spiriti", "Tamburo"]},
    {"id": "bibliotecario-proibito", "nome": "Bibliotecario proibito", "qualita": ["Riservato", "Pallido", "Erudito"], "abilita": ["Libri maledetti", "Catalogare", "Decifrare", "Sapere cosa non leggere"]}
  ]},
  {"id": "indagine", "nome": "Indagine", "raccoglitori": ["investigatore"], "ruoli": [
    {"id": "investigatore-dell-occulto", "nome": "Investigatore dell'occulto", "qualita": ["Curioso", "Scettico", "Tenace"], "abilita": ["Indagare", "Archivi", "Folklore", "Interrogare"]},
    {"id": "giornalista", "nome": "Giornalista", "qualita": ["Indiscreto", "Ostinato", "Sfrontato"], "abilita": ["Inchieste", "Interviste", "Trovare fonti", "Fotografare"]},
    {"id": "detective", "nome": "Detective", "qualita": ["Cinico", "Osservatore", "Insonne"], "abilita": ["Pedinare", "Dedurre", "Interrogare", "Pistola"]},
    {"id": "poliziotto-di-provincia", "nome": "Poliziotto di provincia", "qualita": ["Onesto", "Lento", "Testardo"], "abilita": ["Conoscere tutti", "Pattugliare", "Guidare la volante", "Interrogare"]},
    {"id": "medico-legale", "nome": "Medico legale", "qualita": ["Freddo", "Ironico", "Preciso"], "abilita": ["Autopsie", "Cause di morte", "Analisi", "Non svenire mai"]},
    {"id": "professore-di-folklore", "nome": "Professore di folklore", "qualita": ["Erudito", "Distratto", "Appassionato"], "abilita": ["Leggende", "Lingue antiche", "Biblioteche", "Riconoscere i simboli"]},
    {"id": "archivista", "nome": "Archivista", "qualita": ["Paziente", "Pallido", "Meticoloso"], "abilita": ["Archivi", "Trovare documenti", "Leggere vecchie grafie", "Collegare indizi"]},
    {"id": "fotografo", "nome": "Fotografo", "qualita": ["Osservatore", "Discreto", "Notturno"], "abilita": ["Fotografare", "Camera oscura", "Notare i dettagli", "Appostamenti"]},
    {"id": "podcaster-del-mistero", "nome": "Podcaster del mistero", "qualita": ["Loquace", "Ossessionato", "Simpatico"], "abilita": ["Interviste", "Registrare", "Ricerche online", "Raccontare"]},
    {"id": "studente-curioso", "nome": "Studente curioso", "qualita": ["Coraggioso", "Ingenuo", "Ostinato"], "abilita": ["Ricerche", "Biblioteca", "Entrare dove non si deve", "Correre"]}
  ]},
  {"id": "mostri", "nome": "Mostri", "raccoglitori": ["mostro"], "ruoli": [
    {"id": "mostro-redento", "nome": "Mostro redento", "qualita": ["Tormentato", "Possente", "Gentile dentro"], "abilita": ["Forza sovrumana", "Spaventare", "Resistere al richiamo", "Proteggere"]},
    {"id": "vampiro", "nome": "Vampiro", "qualita": ["Seducente", "Antico", "Assetato"], "abilita": ["Ammaliare", "Forza", "Muoversi nell'ombra", "Diventare pipistrello"]},
    {"id": "licantropo", "nome": "Licantropo", "qualita": ["Feroce", "Tormentato", "Istintivo"], "abilita": ["Trasformarsi", "Fiuto", "Artigli", "Ululare"]},
    {"id": "fantasma", "nome": "Fantasma", "qualita": ["Etereo", "Malinconico", "Legato a un luogo"], "abilita": ["Attraversare i muri", "Spaventare", "Spostare oggetti", "Apparire nei sogni"]},
    {"id": "zombie-cosciente", "nome": "Zombie cosciente", "qualita": ["Lento", "Ironico", "Indistruttibile"], "abilita": ["Ignorare il dolore", "Fiutare i vivi", "Confondersi tra i morti", "Ricucirsi"]},
    {"id": "creatura-di-laboratorio", "nome": "Creatura di laboratorio", "qualita": ["Enorme", "Ingenuo", "Rabbioso"], "abilita": ["Forza bruta", "Resistere all'elettricità", "Imparare in fretta", "Spaventare"]},
    {"id": "posseduto", "nome": "Posseduto", "qualita": ["Instabile", "Inquietante", "Doppio"], "abilita": ["Lingue sconosciute", "Forza improvvisa", "Sapere cose impossibili", "Resistere"]},
    {"id": "mummia", "nome": "Mummia", "qualita": ["Antica", "Regale", "Rancorosa"], "abilita": ["Maledizioni", "Comandare gli scarabei", "Resistere al tempo", "Antico egizio"]},
    {"id": "mutaforma", "nome": "Mutaforma", "qualita": ["Camaleontico", "Solo", "Ingannevole"], "abilita": ["Cambiare aspetto", "Imitare voci", "Infiltrarsi", "Fuggire"]},
    {"id": "demone-in-fuga", "nome": "Demone in fuga", "qualita": ["Affascinante", "Bugiardo", "Pentito"], "abilita": ["Patti", "Fuoco infernale", "Leggere i peccati", "Tentare"]}
  ]},
  {"id": "comuni", "nome": "Gente comune", "raccoglitori": [], "ruoli": [
    {"id": "babysitter", "nome": "Babysitter", "qualita": ["Responsabile", "Spaventata", "Ingegnosa"], "abilita": ["Badare ai bambini", "Chiamare aiuto", "Improvvisare armi", "Chiudere a chiave"]},
    {"id": "ragazzo-di-provincia", "nome": "Ragazzo di provincia", "qualita": ["Coraggioso", "Annoiato", "Leale"], "abilita": ["Bicicletta", "Conoscere i boschi", "Walkie-talkie", "Correre"]},
    {"id": "infermiera-di-notte", "nome": "Infermiera di notte", "qualita": ["Stanca", "Coraggiosa", "Attenta"], "abilita": ["Medicare", "Turni di notte", "Calmare i pazienti", "Conoscere l'ospedale"]},
    {"id": "custode-del-cimitero", "nome": "Custode del cimitero", "qualita": ["Taciturno", "Superstizioso", "Solitario"], "abilita": ["Scavare", "Conoscere le tombe", "Lanterna", "Lavorare di notte"]},
    {"id": "camionista-notturno", "nome": "Camionista notturno", "qualita": ["Solitario", "Stanco", "Duro"], "abilita": ["Guidare di notte", "Radio CB", "Conoscere le strade", "Restare sveglio"]},
    {"id": "agente-immobiliare", "nome": "Agente immobiliare", "qualita": ["Sorridente", "Ingenuo", "Insistente"], "abilita": ["Vendere case infestate", "Storia delle case", "Mostrare il lato buono", "Mentire sui difetti"]},
    {"id": "guardiano-del-faro", "nome": "Guardiano del faro", "qualita": ["Solitario", "Superstizioso", "Saldo"], "abilita": ["Accendere il faro", "Leggere il mare", "Radio", "Resistere alle tempeste"]},
    {"id": "insegnante-supplente", "nome": "Insegnante supplente", "qualita": ["Gentile", "Spaesata", "Osservatrice"], "abilita": ["Capire i ragazzi", "Archivi scolastici", "Calmare", "Fare domande"]},
    {"id": "portiere-d-albergo", "nome": "Portiere d'albergo", "qualita": ["Discreto", "Inquietante", "Onnipresente"], "abilita": ["Conoscere le stanze", "Chiavi", "Ricordare gli ospiti", "Ascensori di servizio"]},
    {"id": "gestore-di-motel", "nome": "Gestore di motel", "qualita": ["Ambiguo", "Osservatore", "Troppo cordiale"], "abilita": ["Conoscere i clienti", "Fucile sotto il bancone", "Registro degli ospiti", "Silenzio"]}
  ]},
  {"id": "fede", "nome": "Fede", "raccoglitori": [], "ruoli": [
    {"id": "prete-di-paese", "nome": "Prete di paese", "qualita": ["Bonario", "Peccatore", "Saldo"], "abilita": ["Benedire", "Confessare", "Conoscere le famiglie", "Latino"]},
    {"id": "suora", "nome": "Suora", "qualita": ["Severa", "Devota", "Coraggiosa"], "abilita": ["Preghiera", "Curare", "Riconoscere il male", "Proteggere gli orfani"]},
    {"id": "monaco", "nome": "Monaco", "qualita": ["Sereno", "Silenzioso", "Antico"], "abilita": ["Meditare", "Antichi testi", "Protezioni", "Digiunare"]},
    {"id": "predicatore-itinerante", "nome": "Predicatore itinerante", "qualita": ["Ispirato", "Tonante", "Ambiguo"], "abilita": ["Predicare", "Infiammare la folla", "Citare le scritture", "Imporre le mani"]},
    {"id": "fanatico-pentito", "nome": "Fanatico pentito", "qualita": ["Instabile", "Devoto", "Ossessionato"], "abilita": ["Riti", "Riconoscere i segni", "Resistere alla paura", "Sacrificarsi"]},
    {"id": "chierichetto", "nome": "Chierichetto", "qualita": ["Ingenuo", "Curioso", "Svelto"], "abilita": ["Conoscere la chiesa", "Campane", "Acqua santa", "Correre"]},
    {"id": "guaritore-di-campagna", "nome": "Guaritore di campagna", "qualita": ["Saggio", "Burbero", "Misterioso"], "abilita": ["Erbe", "Rimedi", "Togliere il malocchio", "Leggere i segni"]},
    {"id": "teologo", "nome": "Teologo", "qualita": ["Colto", "Dubbioso", "Tenace"], "abilita": ["Teologia", "Lingue antiche", "Riconoscere possessioni", "Dibattere"]},
    {"id": "cappellano-militare", "nome": "Cappellano militare", "qualita": ["Duro", "Compassionevole", "Disilluso"], "abilita": ["Confortare", "Primo soccorso", "Pistola", "Pregare sotto il fuoco"]},
    {"id": "badessa", "nome": "Badessa", "qualita": ["Severa", "Saggia", "Riservata"], "abilita": ["Gestire il convento", "Archivi della chiesa", "Erbe", "Segreti"]}
  ]},
  {"id": "scienza", "nome": "Scienza oscura", "raccoglitori": [], "ruoli": [
    {"id": "scienziato-ossessionato", "nome": "Scienziato ossessionato", "qualita": ["Geniale", "Instabile", "Megalomane"], "abilita": ["Esperimenti", "Rianimare", "Elettricità", "Chimica"]},
    {"id": "psichiatra", "nome": "Psichiatra", "qualita": ["Calmo", "Indagatore", "Enigmatico"], "abilita": ["Analizzare menti", "Ipnosi", "Farmaci", "Riconoscere le bugie"]},
    {"id": "chimico", "nome": "Chimico", "qualita": ["Preciso", "Prudente", "Ironico"], "abilita": ["Sintesi", "Veleni", "Antidoti", "Esplosivi"]},
    {"id": "genetista", "nome": "Genetista", "qualita": ["Ambizioso", "Visionario", "Senza scrupoli"], "abilita": ["DNA", "Creature modificate", "Laboratorio", "Riconoscere mutazioni"]},
    {"id": "infermiere-di-manicomio", "nome": "Infermiere di manicomio", "qualita": ["Robusto", "Indurito", "Pietoso"], "abilita": ["Contenere", "Medicare", "Conoscere i pazienti", "Chiavi"]},
    {"id": "parapsicologo", "nome": "Parapsicologo", "qualita": ["Razionale", "Curioso", "Scettico"], "abilita": ["Misurare il paranormale", "Statistiche", "Esperimenti", "Smascherare truffe"]},
    {"id": "chirurgo", "nome": "Chirurgo", "qualita": ["Freddo", "Preciso", "Arrogante"], "abilita": ["Operare", "Anatomia", "Mani ferme", "Decidere in fretta"]},
    {"id": "ingegnere", "nome": "Ingegnere", "qualita": ["Razionale", "Pratico", "Ingegnoso"], "abilita": ["Riparare", "Generatori", "Costruire congegni", "Elettricità"]},
    {"id": "tecnico-di-laboratorio", "nome": "Tecnico di laboratorio", "qualita": ["Pallido", "Meticoloso", "Curioso"], "abilita": ["Analisi", "Campioni", "Microscopio", "Notare anomalie"]},
    {"id": "medico-di-paese", "nome": "Medico di paese", "qualita": ["Stanco", "Saggio", "Burbero"], "abilita": ["Diagnosi", "Conoscere tutti", "Visite a domicilio", "Erbe"]}
  ]},
  {"id": "luoghi", "nome": "Luoghi oscuri", "raccoglitori": [], "ruoli": [
    {"id": "becchino", "nome": "Becchino", "qualita": ["Taciturno", "Ironico", "Robusto"], "abilita": ["Scavare", "Preparare i corpi", "Conoscere i morti", "Lavorare di notte"]},
    {"id": "tassista-notturno", "nome": "Tassista notturno", "qualita": ["Chiacchierone", "Sveglio", "Nottambulo"], "abilita": ["Guidare", "Conoscere la città", "Ascoltare i clienti", "Seminare inseguitori"]},
    {"id": "custode-di-museo", "nome": "Custode di museo", "qualita": ["Erudito", "Pignolo", "Abitudinario"], "abilita": ["Conoscere i reperti", "Sale chiuse al pubblico", "Allarmi", "Leggere antiche iscrizioni"]},
    {"id": "speleologo", "nome": "Speleologo", "qualita": ["Paziente", "Claustrofilo", "Metodico"], "abilita": ["Esplorare grotte", "Corde", "Orientarsi al buio", "Sopravvivere"]},
    {"id": "boscaiolo", "nome": "Boscaiolo", "qualita": ["Robusto", "Semplice", "Taciturno"], "abilita": ["Ascia", "Conoscere il bosco", "Costruire", "Fiutare il pericolo"]},
    {"id": "minatore", "nome": "Minatore", "qualita": ["Tenace", "Superstizioso", "Solidale"], "abilita": ["Scavare", "Esplosivi", "Lavorare al buio", "Sentire i crolli"]},
    {"id": "marinaio-di-peschereccio", "nome": "Marinaio di peschereccio", "qualita": ["Rude", "Superstizioso", "Testardo"], "abilita": ["Pescare", "Leggere il mare", "Nodi", "Resistere alle tempeste"]},
    {"id": "ferroviere-notturno", "nome": "Ferroviere notturno", "qualita": ["Puntuale", "Taciturno", "Scrupoloso"], "abilita": ["Guidare treni", "Gallerie", "Radio", "Riparare"]},
    {"id": "restauratore", "nome": "Restauratore", "qualita": ["Paziente", "Meticoloso", "Curioso"], "abilita": ["Restaurare opere", "Riconoscere falsi", "Chimica dei colori", "Dettagli nascosti"]},
    {"id": "guardia-carceraria", "nome": "Guardia carceraria", "qualita": ["Duro", "Diffidente", "Corruttibile"], "abilita": ["Sorvegliare", "Perquisire", "Riconoscere i pericoli", "Contenere"]}
  ]},
  {"id": "culti", "nome": "Culti e segreti", "raccoglitori": [], "ruoli": [
    {"id": "cultista-pentito", "nome": "Cultista pentito", "qualita": ["Tormentato", "Informato", "Braccato"], "abilita": ["Riti del culto", "Riconoscere gli adepti", "Nascondersi", "Simboli"]},
    {"id": "truffatore-spiritista", "nome": "Truffatore spiritista", "qualita": ["Teatrale", "Bugiardo", "Simpatico"], "abilita": ["Sedute finte", "Giochi di prestigio", "Leggere le persone", "Fuggire"]},
    {"id": "antiquario", "nome": "Antiquario", "qualita": ["Raffinato", "Avido", "Discreto"], "abilita": ["Valutare oggetti", "Oggetti maledetti", "Contrattare", "Riconoscere falsi"]},
    {"id": "mercante-di-reliquie", "nome": "Mercante di reliquie", "qualita": ["Viscido", "Spregiudicato", "Ben informato"], "abilita": ["Mercato nero", "Contenitori sigillati", "Contrattare", "Conoscere le maledizioni"]},
    {"id": "erede-maledetto", "nome": "Erede maledetto", "qualita": ["Elegante", "Inquieto", "Ricco"], "abilita": ["Archivi di famiglia", "Passaggi segreti", "Usare il nome", "Resistere alla maledizione"]},
    {"id": "infiltrato-in-una-setta", "nome": "Infiltrato in una setta", "qualita": ["Doppio", "Teso", "Determinato"], "abilita": ["Recitare", "Mentire", "Riti", "Fuggire"]},
    {"id": "bambino-strano", "nome": "Bambino strano", "qualita": ["Silenzioso", "Inquietante", "Intuitivo"], "abilita": ["Vedere i fantasmi", "Disegni profetici", "Sparire di colpo", "Amici immaginari"]},
    {"id": "testimone", "nome": "Testimone", "qualita": ["Spaventato", "Ostinato", "Braccato"], "abilita": ["Ricordare dettagli", "Nascondersi", "Raccontare", "Fuggire"]},
    {"id": "vedova", "nome": "Vedova", "qualita": ["Elegante", "Fredda", "Misteriosa"], "abilita": ["Veleni", "Ammaliare", "Gestire patrimoni", "Mentire"]},
    {"id": "scrittore-horror", "nome": "Scrittore horror", "qualita": ["Ironico", "Insonne", "Morboso"], "abilita": ["Scrivere", "Ricerche macabre", "Immaginare il peggio", "Riconoscere i cliché"]}
  ]},
  {"id": "sopravvivenza", "nome": "Sopravvivenza", "raccoglitori": [], "ruoli": [
    {"id": "sopravvissuto", "nome": "Sopravvissuto", "qualita": ["Diffidente", "Pratico", "Segnato"], "abilita": ["Razionare", "Barricare", "Armi improvvisate", "Nascondersi"]},
    {"id": "survivalista", "nome": "Survivalista", "qualita": ["Paranoico", "Preparato", "Testardo"], "abilita": ["Scorte", "Trappole", "Armi", "Bunker"]},
    {"id": "soccorritore", "nome": "Soccorritore", "qualita": ["Coraggioso", "Altruista", "Stanco"], "abilita": ["Primo soccorso", "Guidare l'ambulanza", "Trovare persone", "Calmare"]},
    {"id": "guardia-forestale", "nome": "Guardia forestale", "qualita": ["Silenzioso", "Resistente", "Protettivo"], "abilita": ["Conoscere il bosco", "Fucile", "Seguire tracce", "Radio"]},
    {"id": "capo-scout", "nome": "Capo scout", "qualita": ["Ottimista", "Responsabile", "Preparato"], "abilita": ["Nodi", "Accendere fuochi", "Orientarsi", "Guidare i ragazzi"]},
    {"id": "medico-da-campo", "nome": "Medico da campo", "qualita": ["Pratico", "Lucido", "Sbrigativo"], "abilita": ["Chirurgia d'emergenza", "Medicare", "Razionare medicine", "Decidere chi salvare"]},
    {"id": "pilota-di-elicottero", "nome": "Pilota di elicottero", "qualita": ["Calmo", "Coraggioso", "Ironico"], "abilita": ["Pilotare", "Atterraggi difficili", "Soccorso aereo", "Riparare"]},
    {"id": "cacciatore-di-cervi", "nome": "Cacciatore di cervi", "qualita": ["Paziente", "Silenzioso", "Solitario"], "abilita": ["Fucile", "Seguire tracce", "Scuoiare", "Appostarsi"]},
    {"id": "escursionista", "nome": "Escursionista", "qualita": ["Entusiasta", "Ingenuo", "Resistente"], "abilita": ["Camminare", "Orientarsi", "Campeggiare", "Arrampicarsi"]},
    {"id": "addestratore-di-cani", "nome": "Addestratore di cani", "qualita": ["Calmo", "Leale", "Autoritario"], "abilita": ["Cani da guardia", "Comandi", "Seguire tracce", "Calmare gli animali"]}
  ]}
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
    "Il branco assetato (Echoes)",
    "esempi del manuale"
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
    "Nel paese dei Farlocchi (Echoes)",
    "Il branco assetato (Echoes)",
    "New Orleans 1920 (Echoes)",
    "Sinkapore (manuale)"
   ]
  }
 ],
 "ambientazioni": [],
 "schede": [],
 "famiglie": [
  {"id": "bosco", "nome": "Animali del bosco", "raccoglitori": ["animale"], "ruoli": [
    {"id": "volpe", "nome": "Volpe", "qualita": ["Astuta", "Elegante", "Bugiarda"], "abilita": ["Inganni", "Correre veloce", "Scovare le uova", "Parlare con garbo"]},
    {"id": "lupo", "nome": "Lupo", "qualita": ["Feroce", "Solitario", "Affamato"], "abilita": ["Ululare", "Fiuto", "Correre nella notte", "Travestirsi"]},
    {"id": "orso", "nome": "Orso", "qualita": ["Possente", "Pigro", "Goloso"], "abilita": ["Forza", "Trovare il miele", "Letargo", "Abbracci stritolanti"]},
    {"id": "gufo", "nome": "Gufo", "qualita": ["Saggio", "Notturno", "Pedante"], "abilita": ["Vedere al buio", "Volare in silenzio", "Consigliare", "Leggere i libri"]},
    {"id": "lepre", "nome": "Lepre", "qualita": ["Veloce", "Nervosa", "Spavalda"], "abilita": ["Correre", "Saltare", "Scavare tane", "Sentire da lontano"]},
    {"id": "riccio", "nome": "Riccio", "qualita": ["Timido", "Spinoso", "Testardo"], "abilita": ["Arrotolarsi", "Pungere", "Annusare", "Nascondersi tra le foglie"]},
    {"id": "cinghiale", "nome": "Cinghiale", "qualita": ["Testardo", "Irascibile", "Robusto"], "abilita": ["Caricare", "Grufolare", "Sfondare siepi", "Trovare tartufi"]},
    {"id": "cervo", "nome": "Cervo", "qualita": ["Nobile", "Fiero", "Prudente"], "abilita": ["Correre tra gli alberi", "Incornare", "Sentire i cacciatori", "Guidare il branco"]},
    {"id": "tasso", "nome": "Tasso", "qualita": ["Burbero", "Previdente", "Abitudinario"], "abilita": ["Scavare gallerie", "Conservare provviste", "Mordere", "Conoscere i sentieri"]},
    {"id": "scoiattolo", "nome": "Scoiattolo", "qualita": ["Iperattivo", "Distratto", "Allegro"], "abilita": ["Arrampicarsi", "Saltare tra i rami", "Nascondere ghiande", "Chiacchierare"]},
    {"id": "corvo", "nome": "Corvo", "qualita": ["Scaltro", "Pettegolo", "Collezionista"], "abilita": ["Volare", "Rubare oggetti lucenti", "Imitare voci", "Portare messaggi"]},
    {"id": "serpente", "nome": "Serpente", "qualita": ["Ipnotico", "Sibilante", "Calcolatore"], "abilita": ["Strisciare", "Ipnotizzare", "Morso velenoso", "Sussurrare consigli"]}
  ]},
  {"id": "cortile", "nome": "Casa e cortile", "raccoglitori": ["animale"], "ruoli": [
    {"id": "gatto", "nome": "Gatto", "qualita": ["Sornione", "Indipendente", "Curioso"], "abilita": ["Cadere in piedi", "Agguati", "Fare le fusa", "Vedere al buio"]},
    {"id": "cane", "nome": "Cane", "qualita": ["Leale", "Entusiasta", "Coraggioso"], "abilita": ["Fiuto", "Abbaiare", "Fare la guardia", "Riportare oggetti"]},
    {"id": "gallo", "nome": "Gallo", "qualita": ["Vanitoso", "Rumoroso", "Coraggioso"], "abilita": ["Cantare all'alba", "Svegliare tutti", "Beccare", "Comandare il pollaio"]},
    {"id": "topo", "nome": "Topo", "qualita": ["Minuscolo", "Furbo", "Affamato"], "abilita": ["Rosicchiare", "Infilarsi ovunque", "Trovare briciole", "Correre via"]},
    {"id": "asino", "nome": "Asino", "qualita": ["Testardo", "Paziente", "Saggio"], "abilita": ["Portare pesi", "Ragliare", "Calciare", "Non muoversi"]},
    {"id": "oca", "nome": "Oca", "qualita": ["Starnazzante", "Combattiva", "Pettegola"], "abilita": ["Dare l'allarme", "Beccare", "Marciare in fila", "Inseguire"]},
    {"id": "maiale", "nome": "Maiale", "qualita": ["Goloso", "Intelligente", "Pacioccone"], "abilita": ["Annusare", "Rotolarsi nel fango", "Mangiare tutto", "Case di mattoni"]},
    {"id": "capra", "nome": "Capra", "qualita": ["Testarda", "Agile", "Golosa"], "abilita": ["Arrampicarsi sulle rocce", "Cozzare", "Mangiare di tutto", "Equilibrio"]},
    {"id": "coniglio", "nome": "Coniglio", "qualita": ["Timido", "Veloce", "Affettuoso"], "abilita": ["Correre", "Scavare", "Nascondersi", "Fiutare il pericolo"]},
    {"id": "pecora-nera", "nome": "Pecora nera", "qualita": ["Ribelle", "Diversa", "Coraggiosa"], "abilita": ["Belare forte", "Uscire dal gregge", "Testate", "Trovare la strada"]}
  ]},
  {"id": "acqua", "nome": "Acqua e cielo", "raccoglitori": ["animale"], "ruoli": [
    {"id": "rana", "nome": "Rana", "qualita": ["Saltellante", "Chiacchierona", "Ambiziosa"], "abilita": ["Saltare", "Nuotare", "Lingua lunga", "Gracidare"]},
    {"id": "pesce-parlante", "nome": "Pesce parlante", "qualita": ["Scivoloso", "Saggio", "Generoso"], "abilita": ["Nuotare", "Esaudire desideri", "Respirare sott'acqua", "Correnti"]},
    {"id": "cigno", "nome": "Cigno", "qualita": ["Elegante", "Fiero", "Malinconico"], "abilita": ["Volare lontano", "Canto struggente", "Proteggere i piccoli", "Scivolare sull'acqua"]},
    {"id": "aquila", "nome": "Aquila", "qualita": ["Fiera", "Solitaria", "Lungimirante"], "abilita": ["Volare alto", "Vista acuta", "Artigli", "Portare messaggi"]},
    {"id": "tartaruga", "nome": "Tartaruga", "qualita": ["Lenta", "Saggia", "Testarda"], "abilita": ["Ritirarsi nel guscio", "Ricordare tutto", "Portare in groppa", "Non arrendersi mai"]},
    {"id": "gabbiano", "nome": "Gabbiano", "qualita": ["Sfacciato", "Rumoroso", "Ladro"], "abilita": ["Volare sul mare", "Rubare cibo", "Notizie dal porto", "Planare"]},
    {"id": "lontra", "nome": "Lontra", "qualita": ["Giocherellona", "Agile", "Curiosa"], "abilita": ["Nuotare", "Pescare", "Rompere conchiglie", "Scivolare"]},
    {"id": "pipistrello", "nome": "Pipistrello", "qualita": ["Notturno", "Timido", "Strano"], "abilita": ["Volare al buio", "Sentire gli echi", "Appendersi", "Ascoltare segreti"]}
  ]},
  {"id": "ragazzini", "nome": "Ragazzini", "raccoglitori": ["ragazzino"], "ruoli": [
    {"id": "ragazzino-con-un-potere", "nome": "Ragazzino con un potere", "qualita": ["Curioso", "Impulsivo", "Speciale"], "abilita": ["Potere misterioso", "Correre", "Nascondersi", "Fare amicizia"]},
    {"id": "bambina-curiosa", "nome": "Bambina curiosa", "qualita": ["Testarda", "Coraggiosa", "Chiacchierona"], "abilita": ["Fare domande", "Esplorare", "Arrampicarsi", "Trovare passaggi segreti"]},
    {"id": "fratello-maggiore", "nome": "Fratello maggiore", "qualita": ["Protettivo", "Responsabile", "Brontolone"], "abilita": ["Proteggere i piccoli", "Inventare piani", "Fare a botte", "Raccontare storie"]},
    {"id": "orfano", "nome": "Orfano", "qualita": ["Diffidente", "Ingegnoso", "Sognatore"], "abilita": ["Arrangiarsi", "Rubacchiare", "Nascondersi", "Trovare amici"]},
    {"id": "monello", "nome": "Monello", "qualita": ["Dispettoso", "Sfacciato", "Simpatico"], "abilita": ["Scherzi", "Fionda", "Scappare", "Fischiare"]},
    {"id": "piccola-esploratrice", "nome": "Piccola esploratrice", "qualita": ["Avventurosa", "Pratica", "Spavalda"], "abilita": ["Mappe", "Bussola", "Arrampicarsi", "Accendere fuochi"]},
    {"id": "piccolo-inventore", "nome": "Piccolo inventore", "qualita": ["Geniale", "Distratto", "Pasticcione"], "abilita": ["Costruire aggeggi", "Riparare giocattoli", "Usare attrezzi", "Non so perché ma funziona!"]},
    {"id": "sognatore", "nome": "Sognatore", "qualita": ["Distratto", "Fantasioso", "Gentile"], "abilita": ["Entrare nei sogni", "Disegnare", "Inventare storie", "Parlare con le stelle"]},
    {"id": "bullo-pentito", "nome": "Bullo pentito", "qualita": ["Grosso", "Insicuro", "Leale"], "abilita": ["Spaventare", "Proteggere gli amici", "Fare a botte", "Chiedere scusa"]},
    {"id": "nuova-arrivata", "nome": "Nuova arrivata", "qualita": ["Timida", "Osservatrice", "Diversa"], "abilita": ["Notare dettagli", "Lingue straniere", "Cavarsela da sola", "Ascoltare"]},
    {"id": "principino-viziato", "nome": "Principino viziato", "qualita": ["Capriccioso", "Generoso", "Ingenuo"], "abilita": ["Dare ordini", "Monete d'oro", "Equitazione", "Fare i capricci"]},
    {"id": "bambino-che-nessuno-nota", "nome": "Bambino che nessuno nota", "qualita": ["Silenzioso", "Osservatore", "Paziente"], "abilita": ["Passare inosservato", "Ascoltare", "Ricordare tutto", "Sgattaiolare"]}
  ]},
  {"id": "fatati", "nome": "Popolo fatato", "raccoglitori": [], "ruoli": [
    {"id": "fata", "nome": "Fata", "qualita": ["Capricciosa", "Luminosa", "Antica"], "abilita": ["Polvere magica", "Volare", "Esaudire desideri", "Patti"]},
    {"id": "folletto", "nome": "Folletto", "qualita": ["Dispettoso", "Minuscolo", "Velocissimo"], "abilita": ["Scherzi", "Nascondersi", "Rubare oggetti piccoli", "Ridere"]},
    {"id": "gnomo", "nome": "Gnomo", "qualita": ["Burbero", "Saggio", "Laborioso"], "abilita": ["Scavare", "Riconoscere funghi", "Tesori sepolti", "Parlare con le talpe"]},
    {"id": "elfo-dei-boschi", "nome": "Elfo dei boschi", "qualita": ["Elegante", "Antico", "Distaccato"], "abilita": ["Arco", "Canti antichi", "Muoversi senza rumore", "Parlare con gli alberi"]},
    {"id": "fata-madrina", "nome": "Fata madrina", "qualita": ["Dolce", "Smemorata", "Potente"], "abilita": ["Bacchetta magica", "Trasformare oggetti", "Abiti magici", "Rimediare ai pasticci"]},
    {"id": "nano-minatore", "nome": "Nano minatore", "qualita": ["Testardo", "Robusto", "Canterino"], "abilita": ["Scavare", "Gemme", "Piccone", "Canti di lavoro"]},
    {"id": "ninfa-del-lago", "nome": "Ninfa del lago", "qualita": ["Misteriosa", "Malinconica", "Gelosa"], "abilita": ["Nuotare", "Incantare con la voce", "Custodire segreti", "Guarire con l'acqua"]},
    {"id": "silfide", "nome": "Silfide", "qualita": ["Leggera", "Volubile", "Allegra"], "abilita": ["Comandare il vento", "Volare", "Portare voci", "Sparire nell'aria"]},
    {"id": "coboldo", "nome": "Coboldo", "qualita": ["Brontolone", "Laborioso", "Permaloso"], "abilita": ["Riparare cose di notte", "Nascondersi", "Dispetti", "Fuoco del camino"]},
    {"id": "spiritello-del-focolare", "nome": "Spiritello del focolare", "qualita": ["Caldo", "Protettivo", "Pettegolo"], "abilita": ["Accendere il fuoco", "Conoscere la casa", "Scaldare", "Avvisare dei pericoli"]}
  ]},
  {"id": "giganti", "nome": "Giganti e mostri buoni", "raccoglitori": [], "ruoli": [
    {"id": "gigante-gentile", "nome": "Gigante gentile", "qualita": ["Enorme", "Bonaccione", "Lento"], "abilita": ["Sollevare", "Fare passi enormi", "Proteggere", "Spaventare senza volerlo"]},
    {"id": "orco-vegetariano", "nome": "Orco vegetariano", "qualita": ["Burbero", "Goloso", "Pentito"], "abilita": ["Forza", "Cucinare zuppe", "Fiutare i bambini", "Spaventare"]},
    {"id": "troll-sotto-il-ponte", "nome": "Troll sotto il ponte", "qualita": ["Brontolone", "Avido", "Pigro"], "abilita": ["Indovinelli", "Bloccare il ponte", "Riscuotere pedaggi", "Forza"]},
    {"id": "drago-piccolo", "nome": "Drago piccolo", "qualita": ["Impacciato", "Orgoglioso", "Affettuoso"], "abilita": ["Sputare scintille", "Volare male", "Custodire tesori", "Scaldare"]},
    {"id": "mostro-dell-armadio", "nome": "Mostro dell'armadio", "qualita": ["Timido", "Peloso", "Insonne"], "abilita": ["Nascondersi al buio", "Spaventare", "Entrare negli armadi", "Proteggere i bambini"]},
    {"id": "strega-del-bosco", "nome": "Strega del bosco", "qualita": ["Scorbutica", "Scaltra", "Sola"], "abilita": ["Pozioni", "Maledizioni", "Scopa volante", "Casa di marzapane"]},
    {"id": "uomo-nero-in-pensione", "nome": "Uomo nero in pensione", "qualita": ["Stanco", "Malinconico", "Ironico"], "abilita": ["Spaventare", "Sparire nell'ombra", "Conoscere gli incubi", "Raccontare storie"]},
    {"id": "golem-di-fango", "nome": "Golem di fango", "qualita": ["Lento", "Ingenuo", "Fedele"], "abilita": ["Forza", "Rimodellarsi", "Obbedire", "Resistere ai colpi"]},
    {"id": "ombra-parlante", "nome": "Ombra parlante", "qualita": ["Sfuggente", "Ironica", "Leale"], "abilita": ["Staccarsi dal padrone", "Infilarsi sotto le porte", "Spiare", "Allungarsi"]},
    {"id": "lupo-mannaro-gentile", "nome": "Lupo mannaro gentile", "qualita": ["Tormentato", "Peloso", "Buono"], "abilita": ["Trasformarsi", "Fiuto", "Ululare alla luna", "Correre"]}
  ]},
  {"id": "corte", "nome": "Corte e castello", "raccoglitori": [], "ruoli": [
    {"id": "principessa", "nome": "Principessa", "qualita": ["Determinata", "Coraggiosa", "Gentile"], "abilita": ["Diplomazia", "Parlare con gli animali", "Danza", "Scherma"]},
    {"id": "principe-ranocchio", "nome": "Principe ranocchio", "qualita": ["Vanitoso", "Gracidante", "Romantico"], "abilita": ["Saltare", "Etichetta", "Lingua lunga", "Ballare a corte"]},
    {"id": "re", "nome": "Re", "qualita": ["Solenne", "Distratto", "Generoso"], "abilita": ["Comandare", "Banchetti", "Proclami", "Concedere grazie"]},
    {"id": "regina", "nome": "Regina", "qualita": ["Fiera", "Gelida", "Saggia"], "abilita": ["Comandare", "Intrighi", "Specchi magici", "Leggere le persone"]},
    {"id": "giullare", "nome": "Giullare", "qualita": ["Irriverente", "Arguto", "Malinconico"], "abilita": ["Battute", "Acrobazie", "Giocoleria", "Dire verità scomode"]},
    {"id": "cavaliere", "nome": "Cavaliere", "qualita": ["Coraggioso", "Goffo", "Leale"], "abilita": ["Spada", "Cavalcare", "Salvare principesse", "Sfidare draghi"]},
    {"id": "paggio", "nome": "Paggio", "qualita": ["Svelto", "Curioso", "Pettegolo"], "abilita": ["Portare messaggi", "Origliare", "Correre per il castello", "Passaggi segreti"]},
    {"id": "cuoca-di-corte", "nome": "Cuoca di corte", "qualita": ["Generosa", "Irascibile", "Sveglia"], "abilita": ["Torte", "Riconoscere i veleni", "Comandare le cucine", "Sapere i segreti"]},
    {"id": "mago-di-corte", "nome": "Mago di corte", "qualita": ["Vanitoso", "Smemorato", "Potente"], "abilita": ["Incantesimi buffi", "Pozioni", "Leggere le stelle", "Fumo colorato"]},
    {"id": "guardiano-del-castello", "nome": "Guardiano del castello", "qualita": ["Fedele", "Sonnolento", "Robusto"], "abilita": ["Fare la guardia", "Lancia", "Aprire i cancelli", "Russare in piedi"]}
  ]},
  {"id": "oggetti", "nome": "Cose vive", "raccoglitori": [], "ruoli": [
    {"id": "giocattolo-vivo", "nome": "Giocattolo vivo", "qualita": ["Allegro", "Fragile", "Fedele"], "abilita": ["Muoversi di nascosto", "Fingersi immobile", "Consolare", "Ricordare i bambini"]},
    {"id": "bambola", "nome": "Bambola", "qualita": ["Elegante", "Inquietante", "Silenziosa"], "abilita": ["Fissare", "Sparire", "Tè immaginari", "Ascoltare segreti"]},
    {"id": "spaventapasseri", "nome": "Spaventapasseri", "qualita": ["Goffo", "Saggio", "Insicuro"], "abilita": ["Spaventare i corvi", "Stare immobile", "Pensare in grande", "Rimettersi la paglia"]},
    {"id": "soldatino-di-stagno", "nome": "Soldatino di stagno", "qualita": ["Coraggioso", "Rigido", "Romantico"], "abilita": ["Marciare", "Baionetta", "Stare sull'attenti", "Non arrendersi"]},
    {"id": "orologio-parlante", "nome": "Orologio parlante", "qualita": ["Puntuale", "Pignolo", "Ansioso"], "abilita": ["Sapere l'ora", "Svegliare", "Ticchettare", "Ricordare gli appuntamenti"]},
    {"id": "teiera-chiacchierona", "nome": "Teiera chiacchierona", "qualita": ["Accogliente", "Pettegola", "Calda"], "abilita": ["Versare tè", "Fischiare", "Ascoltare", "Consolare"]},
    {"id": "ombrello-magico", "nome": "Ombrello magico", "qualita": ["Protettivo", "Svolazzante", "Elegante"], "abilita": ["Volare col vento", "Riparare dalla pioggia", "Planare", "Aprirsi di scatto"]},
    {"id": "lampada-dei-desideri", "nome": "Lampada dei desideri", "qualita": ["Antica", "Capricciosa", "Luminosa"], "abilita": ["Esaudire desideri", "Illuminare", "Patti", "Sparire"]},
    {"id": "specchio-magico", "nome": "Specchio magico", "qualita": ["Sincero", "Vanitoso", "Inquietante"], "abilita": ["Dire la verità", "Mostrare luoghi lontani", "Riflettere", "Intrappolare"]},
    {"id": "burattino-di-legno", "nome": "Burattino di legno", "qualita": ["Bugiardo", "Ingenuo", "Disobbediente"], "abilita": ["Allungare il naso", "Muoversi senza fili", "Scappare", "Imparare dagli errori"]}
  ]},
  {"id": "mestieri", "nome": "Mestieri da fiaba", "raccoglitori": [], "ruoli": [
    {"id": "mugnaio", "nome": "Mugnaio", "qualita": ["Furbo", "Polveroso", "Bonario"], "abilita": ["Macinare", "Riconoscere il grano", "Conoscere il vento", "Contrattare"]},
    {"id": "calzolaio", "nome": "Calzolaio", "qualita": ["Paziente", "Povero", "Onesto"], "abilita": ["Fare scarpe", "Riparare", "Lavorare di notte", "Accogliere chiunque"]},
    {"id": "taglialegna", "nome": "Taglialegna", "qualita": ["Robusto", "Semplice", "Generoso"], "abilita": ["Ascia", "Conoscere il bosco", "Costruire", "Fischiare"]},
    {"id": "pastorella", "nome": "Pastorella", "qualita": ["Gentile", "Sognatrice", "Vigile"], "abilita": ["Badare al gregge", "Flauto", "Prevedere il tempo", "Contare le pecore"]},
    {"id": "sarto-valoroso", "nome": "Sarto valoroso", "qualita": ["Spavaldo", "Furbo", "Piccolo"], "abilita": ["Cucire", "Ingannare i giganti", "Vantarsi", "Ago e filo"]},
    {"id": "pescatore", "nome": "Pescatore", "qualita": ["Paziente", "Povero", "Fortunato"], "abilita": ["Pescare", "Reti", "Parlare con i pesci", "Barca"]},
    {"id": "fornaio", "nome": "Fornaio", "qualita": ["Mattiniero", "Bonario", "Goloso"], "abilita": ["Impastare", "Biscotti magici", "Forno", "Sfamare tutti"]},
    {"id": "lampionaio", "nome": "Lampionaio", "qualita": ["Notturno", "Solitario", "Poetico"], "abilita": ["Accendere lampioni", "Scala", "Conoscere i tetti", "Parlare con la luna"]},
    {"id": "spazzacamino", "nome": "Spazzacamino", "qualita": ["Fuligginoso", "Allegro", "Agile"], "abilita": ["Arrampicarsi nei camini", "Spazzola", "Tetti", "Portare fortuna"]},
    {"id": "mercante-di-sogni", "nome": "Mercante di sogni", "qualita": ["Misterioso", "Gentile", "Affabile"], "abilita": ["Vendere sogni", "Entrare nei sogni", "Barattare", "Sabbia del sonno"]}
  ]},
  {"id": "sogni", "nome": "Viaggi e sogni", "raccoglitori": [], "ruoli": [
    {"id": "viandante", "nome": "Viandante", "qualita": ["Libero", "Misterioso", "Adattabile"], "abilita": ["Camminare lontano", "Raccontare storie", "Arrangiarsi", "Trovare riparo"]},
    {"id": "cantastorie", "nome": "Cantastorie", "qualita": ["Memorioso", "Coinvolgente", "Pittoresco"], "abilita": ["Raccontare", "Musica", "Notizie dai regni", "Inventare finali"]},
    {"id": "navigatore-di-nuvole", "nome": "Navigatore di nuvole", "qualita": ["Sognatore", "Audace", "Leggero"], "abilita": ["Vele di nuvola", "Leggere il vento", "Volare", "Orientarsi con le stelle"]},
    {"id": "guardiano-dei-sogni", "nome": "Guardiano dei sogni", "qualita": ["Vigile", "Gentile", "Silenzioso"], "abilita": ["Scacciare incubi", "Entrare nei sogni", "Lanterna", "Ninne nanne"]},
    {"id": "custode-delle-stelle", "nome": "Custode delle stelle", "qualita": ["Antico", "Luminoso", "Sereno"], "abilita": ["Accendere stelle", "Leggere il cielo", "Ricordare i nomi", "Esaudire desideri"]},
    {"id": "postino-del-vento", "nome": "Postino del vento", "qualita": ["Veloce", "Puntuale", "Curioso"], "abilita": ["Portare lettere", "Volare col vento", "Conoscere gli indirizzi", "Leggere le buste"]},
    {"id": "bambino-pirata", "nome": "Bambino pirata", "qualita": ["Spavaldo", "Fantasioso", "Leale"], "abilita": ["Spada di legno", "Mappe del tesoro", "Navigare", "Ciurma di amici"]},
    {"id": "viaggiatore-tra-i-mondi", "nome": "Viaggiatore tra i mondi", "qualita": ["Spaesato", "Curioso", "Intraprendente"], "abilita": ["Aprire porte magiche", "Orientarsi", "Lingue strane", "Tornare a casa"]}
  ]}
 ]
}
];
