import { TIPI, DIFFICOLTA, DIFFICOLTA_ECCEZIONE } from "../logic/sfida.mjs";

/** Dati della sfida: i cinque passi della sezione «Dare vita alle sfide», più le regole speciali e la fonte. */
export class SfidaData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const f = foundry.data.fields;
    const testo = () => new f.StringField({ required: true, blank: true, initial: "" });
    const difficolta = (choices, initial) => new f.StringField({ required: true, blank: false, initial, choices });
    const pericolo = initial => new f.NumberField({ required: true, nullable: false, integer: true, initial });
    const elenco = () => new f.ArrayField(new f.SchemaField({ testo: testo() }));
    return {
      tipo: new f.StringField({ required: true, blank: false, initial: "persona", choices: TIPI }),
      descrizione: testo(),
      difficolta: difficolta(DIFFICOLTA, "3"),
      pericolo: pericolo(0),
      eccezioni: new f.ArrayField(new f.SchemaField({ prova: testo(), difficolta: difficolta(DIFFICOLTA_ECCEZIONE, "3"), pericolo: pericolo(-1) })),
      sventure: elenco(),
      complicazioni: elenco(),
      approfondimenti: new f.ArrayField(new f.SchemaField({ domanda: testo(), risposta: testo() })),
      regole: testo(),
      fonte: testo()
    };
  }
}
