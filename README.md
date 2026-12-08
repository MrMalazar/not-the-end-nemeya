# Not the End · Nemeya

Sistema per Foundry VTT (versioni 13 e 14) per **Not the End**, il gioco di ruolo di Claudio Pustorino pubblicato da Fumble GDR.
Non è un prodotto ufficiale. Versione 0.15.0, in prova.

## Installazione

In Foundry: **Sistemi di gioco → Installa sistema**, incolla nel campo «URL del manifest»:

```
https://github.com/MrMalazar/not-the-end-nemeya/releases/latest/download/system.json
```

A mano: scarica `system.zip` dall'ultimo rilascio ed estrailo in `Data/systems/not-the-end-nemeya`.

## Contenuto

| Parte | Cosa fa |
| --- | --- |
| Scheda dell'eroe | Alveare di 19 esagoni, frase, per cosa rischia, ritratto, risorse, sventure, adrenalina, confusione, cicatrici, tratti rafforzati (bollino «○ +1», dal menu del tasto destro); qualità tinte con doppio bordo, abilità a contorno; il colore scelto tinge tutta la scheda, che si adatta alla larghezza della finestra |
| Simboli | Sotto la parola di ogni tratto un simbolo (62 icone di Game Icons), staccato dalla parola, trovato dalle parole: verbi per le abilità, nomi per gli archetipi, aggettivi per le qualità. Il colore viene da quello dell'eroe, smorzato; il tasto destro su un tratto, voce «Cambia il simbolo», apre la scelta: dalle parole, nessuno o uno dei 62, divisi per parola di «Come te la cavi?», e il colore, per quel tratto o per tutti, con l'anteprima dell'esagono. Se il tratto cambia e vuol dire altro, il simbolo torna quello trovato dalle parole. Su un tratto scritto si vedono parola e simbolo; col mouse sopra, al posto della parola compare il tipo (archetipo, qualità, abilità). Con Foundry 14 la finestra riceve il suo contenuto già pronto, così i simboli si vedono |
| Colore della cella | Tasto destro su un tratto, voce «Cambia il colore»: quella sola cella prende un colore suo (otto campioni o un colore libero), le altre restano col colore dell'eroe. L'esagono tiene le regole del suo tipo (archetipo pieno, qualità tinta, abilità tenue) e il testo resta leggibile, chiaro o scuro secondo il fondo. «Colore dell'eroe» la riporta come le altre; riscrivere il tratto tiene il colore, svuotarlo lo toglie |
| Modi | Ogni esagono è un solo bottone: un clic, un'azione, ovunque si clicchi. Gioco: il clic mette il tratto nella prova (e la apre nella scheda) o lo toglie. Modifica: il clic apre il tratto per scriverlo. Il tasto destro su un tratto, in Gioco e in Modifica, apre il menu di Foundry: modifica il tratto, rafforza o togli il +1, cambia il simbolo, cambia il colore, svuota il tratto (con una conferma) |
| Ricomincia | Svuota le parti scelte della scheda (alveare, frase e rischio, risorse, segni, aspetto) per rifarla, con annulla subito dopo; dalla creazione guidata, dal bottone accanto a Gioco e Modifica o dal menu della finestra |
| Creazione guidata | Bottone nell'intestazione della scheda. In alto tre sezioni: Creazione, Eroi d'esempio, Glossario. Creazione: sei fasi una sotto l'altra (che storia giocate, cosa vuoi fare, come te la cavi, il tuo ruolo, l'alveare, frase risorse e nome) e la fine con Concludi. Ogni fase mostra una riga, cosa fare: cliccandola si apre il come e il perché. In «Come te la cavi?» solo le parole, e sotto il significato di quelle scelte. Mentre si scrive un tratto la guida dà il titolo e una riga; il resto (domande, note, «se sei indeciso») sta in «Altri spunti». Parole del manuale, ambientazioni e varianti restano chiusi nella loro fase; nella fase del ruolo un collegamento porta agli eroi d'esempio. In cima la ricerca: con due lettere le fasi lasciano il posto ai risultati, divisi in fasi e regole, glossario, consigli per la scheda, parole di «Come», parole del manuale (di tutte le categorie del genere), ruoli (anche dalle parole dei loro tratti) ed eroi d'esempio; senza accenti va bene. Un clic su un risultato fa quello che farebbe nella guida: scrive la parola, apre il ruolo, porta alla fase con la spiegazione aperta, apre l'eroe o la voce del glossario. Esc o la crocetta chiudono la ricerca. Sotto la ricerca la mappa delle fasi con quello che hai scelto o scritto in ognuna; un clic porta alla fase |
| Eroi d'esempio | Sezione della guida: i quindici eroi del manuale e delle sue ambientazioni, divisi per ambientazione, prima quelli del genere scelto. Un clic su un nome lo mostra sotto come sulla scheda: alveare con le parole e i simboli, frase, risorse, e «Usa come base», che copia nome, frase, tratti e risorse (con Annulla subito dopo) |
| Glossario | Sezione della guida: 54 elementi del gioco in sei gruppi (al tavolo, momenti di gioco, l'eroe, gettoni e sacchetto, prove, sfide). Ogni gruppo è una riga con i suoi termini; aperto, una o due frasi per termine, con i gettoni disegnati. Le definizioni vengono dal manuale, riscritte in breve. La ricerca della guida trova anche queste voci e porta alla voce, che si accende per un attimo |
| Ruoli | Sei generi (fantasy, fantascienza, mondo reale, storico, horror, fiaba), dieci categorie di una parola per genere, una decina di ruoli base per categoria (785 in tutto, come cuoco, mago, hacker, pirata) e le loro sfumature: 5851 ruoli. Ogni sfumatura è un eroe di base (archetipo, 3 qualità, 4 abilità) da usare intero, con annulla, o parola per parola. I ruoli che valgono per tutti hanno due forme (Borsaiolo / Borsaiola) e la forma scelta decide nome e qualità. Nella fase 3 «Come te la cavi?» (Forza, Astuzia, Testa, Parole, Mani, Dono, Istinto) lascia i ruoli base che usano le parole scelte, prima quelli che le usano di più; nella fase 4 la ricerca su tutto il genere mostra le sfumature trovate sotto il loro ruolo base; nella fase 5 «Somiglia a» propone i ruoli vicini a quello che c'è già nell'alveare, con i tratti per completarli. I ruoli sono proposte scritte per il sistema; le parole del manuale e di Echoes restano accanto, con le fonti |
| Dimensione | Tre misure per giocatore, piccola, media e grande, dalle tre A nell'intestazione di ogni finestra o dalle impostazioni; i bottoni crescono con il testo, così con la A grande niente si schiaccia. Con la finestra ridotta (doppio clic sulla barra) le tre A e «Creazione guidata» spariscono e nella barra restano titolo e comandi di Foundry |
| Prova | Dentro la scheda, al posto della colonna, senza finestre: la compone chi gioca in tre passi. 1. Tratti: un clic sugli esagoni (ognuno mostra il suo gettone), più sventure e cicatrici; aiuti, ostacoli e prova di gruppo sempre in vista, ognuno con il gettone che mette nel sacchetto. 2. Difficoltà con un clic; pericolo a parole, come nella scheda della sfida (per niente, poco, abbastanza, molto, estremamente), con quanti ● fanno uscire di scena; prova cruciale come interruttore. 3. Estrai: il sacchetto disegnato, il numero di gettoni da 1 a 4 e il bottone «Estrai N gettoni», che resta in fondo alla vista. Poi cosa è uscito: i gettoni escono dal sacchetto uno alla volta, fanno un arco, si girano e mostrano il colore; quando l'ultimo è girato arrivano l'esito e i passi dopo (con «Rischia» si muovono solo i nuovi; chi ha chiesto al sistema meno movimento li vede subito). Poi rischio fino a 5 e la spesa, con ogni scelta una volta sola: i ○ in più stanno su «Migliora l'esito» finché non si sceglie un tratto da rafforzare, i ● su «Complica la scena» finché non si spostano con − e + su sventura, adrenalina o confusione. I gettoni sono bianchi e neri con un esagono inciso, come monete, anche dentro i testi. L'obiettivo si scrive nel titolo |
| Sfida (PNG) | Scheda del narratore. Gioco: prove con gettoni di difficoltà e bollino del pericolo, «Usa» su ogni prova, sventure e complicazioni, regole speciali, fonte. Modifica: creazione guidata in sette passi (le domande del manuale), con esempi cliccabili presi dalle sfide raccolte dello stesso tipo |
| Libreria delle sfide | 81 sfide dal manuale e da Echoes, divise per tipo, filtrabili per genere e con la ricerca; «Usa» manda una prova in chat, «Crea la sfida» la mette tra gli attori, oppure la copia nella scheda da cui si è aperta |
| Prova in chat | In alto cosa si tentava, sotto Successo o Fallimento (e l'uscita di scena, se c'è); tratti, difficoltà, pericolo, sacchetto, gettoni estratti ed effetti stanno in una tendina che si apre con un clic |
| Richiesta di prova | «Usa» manda la prova in chat; con «Affronta» chi gioca apre la scheda del suo eroe con la prova già compilata (obiettivo, difficoltà, pericolo) e sceglie i tratti |
| Sacchetto libero | Estrazione a mano con il rischio, visibile a tutti, al narratore o solo a sé |
| Gettoni del narratore | I ● del rischio e delle complicazioni, da spendere sugli eroi |

Nella barra dei controlli in alto a sinistra c'è il gruppo **Nemeya**, con il marchio come icona: prova del mio eroe, sacchetto libero e, per il narratore, i gettoni del narratore e la libreria delle sfide.
Da una macro: `game.nte.prova(attore)` (apre la scheda con la prova), `game.nte.sacchetto()`, `game.nte.gettoni()`, `game.nte.sfide()`.

## Sviluppo

- Le regole stanno in `module/logic/` e non dipendono da Foundry: si provano con `node --test`.
- I simboli stanno in `module/data/simboli.mjs` (concetti, radici delle parole, icone), generato dalle liste di lavoro: non va modificato a mano.
- I ruoli proposti stanno in `module/data/ruoli/<genere>.mjs`, un file per genere, e il compendio carica solo quello del genere aperto (`module/data/carica.mjs`). Ogni categoria ha i suoi ruoli base (`{nome, come, ruoli}`), ogni sfumatura è `[nome, 3 qualità, 4 abilità]` più `{f, q}` quando vale per tutti; i file si generano dalle liste di lavoro e non vanno modificati a mano.
- Un rilascio su GitHub con un tag tipo `v0.1.1` prepara da solo `system.json` e `system.zip` (`.github/workflows/release.yml`).

## Licenze

Testi ed esempi tratti dal manuale e da Echoes: CC BY-NC-SA 3.0 IT. Icone dei simboli: Game Icons, CC BY 3.0. Vedi [ATTRIBUZIONI.md](ATTRIBUZIONI.md).
La licenza del codice è ancora da scegliere.
