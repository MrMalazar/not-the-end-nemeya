import { TIPI, DIFFICOLTA } from "../logic/sfida.mjs";

/** Dati della sfida: i cinque passi della sezione «Dare vita alle sfide», più le regole speciali. */
export class SfidaData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const f = foundry.data.fields;
    const testo = () => new f.StringField({ required: true, blank: true, initial: "" });
    const difficolta = () => new f.StringField({ required: true, blank: false, initial: "3", choices: DIFFICOLTA });
    const pericolo = initial => new f.NumberField({ required: true, nullable: false, integer: true, initial });
    const elenco = () => new f.ArrayField(new f.SchemaField({ testo: testo() }));
    return {
      tipo: new f.StringField({ required: true, blank: false, initial: "persona", choices: TIPI }),
      descrizione: testo(),
      difficolta: difficolta(),
      pericolo: pericolo(0),
      eccezioni: new f.ArrayField(new f.SchemaField({ prova: testo(), difficolta: difficolta(), pericolo: pericolo(-1) })),
      sventure: elenco(),
      complicazioni: elenco(),
      approfondimenti: new f.ArrayField(new f.SchemaField({ domanda: testo(), risposta: testo() })),
      regole: testo()
    };
  }
}
