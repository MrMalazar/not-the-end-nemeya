# Not the End · Nemeya

Sistema per Foundry VTT (versione 13) per **Not the End**, il gioco di ruolo di Claudio Pustorino pubblicato da Fumble GDR.
Non è un prodotto ufficiale. Versione 0.1.0, prima prova.

## Installazione

In Foundry: **Sistemi di gioco → Installa sistema**, incolla nel campo «URL del manifest»:

```
https://github.com/MrMalazar/not-the-end-nemeya/releases/latest/download/system.json
```

A mano: scarica `system.zip` dall'ultimo rilascio ed estrailo in `Data/systems/not-the-end-nemeya`.

## Contenuto

| Parte | Cosa fa |
| --- | --- |
| Scheda dell'eroe | Alveare di 19 esagoni, frase, per cosa rischia, colore, ritratto, risorse, sventure, adrenalina, confusione, cicatrici, tratti rafforzati |
| Modi | Gioco: un clic su un tratto lo mette nella prova. Modifica: si scrive direttamente negli esagoni |
| Creazione guidata | Bottone nell'intestazione della scheda: guida, elenco di quel che manca, varianti, compendio con esempi, ambientazioni e schede da confrontare |
| Prova | Obiettivo, difficoltà, pericolo, tratti, sventure e cicatrici in gioco, aiuti e ostacoli, prova di gruppo, estrazione da 1 a 4, rischio fino a 5, spesa dei gettoni, riepilogo in chat |
| Sacchetto libero | Estrazione a mano con il rischio, visibile a tutti, al narratore o solo a sé |
| Gettoni del narratore | I ● del rischio e delle complicazioni, da spendere sugli eroi |

Sacchetto libero e gettoni del narratore si aprono dai controlli dei token, a sinistra.
Da una macro: `game.nte.sacchetto()`, `game.nte.gettoni()`.

## Sviluppo

- Le regole stanno in `module/logic/` e non dipendono da Foundry: si provano con `node --test`.
- Un rilascio su GitHub con un tag tipo `v0.1.1` prepara da solo `system.json` e `system.zip` (`.github/workflows/release.yml`).

## Licenze

Testi ed esempi tratti dal manuale: CC BY-NC-SA 3.0 IT, vedi [ATTRIBUZIONI.md](ATTRIBUZIONI.md).
La licenza del codice è ancora da scegliere.
