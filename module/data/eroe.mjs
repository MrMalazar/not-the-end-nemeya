import { NUMERO, vuoto } from "../logic/alveare.mjs";

/** Dati dell'eroe. */
export class EroeData extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const f = foundry.data.fields;
    const testo = () => new f.StringField({ required: true, blank: true, initial: "" });
    const flag = () => new f.BooleanField({ required: true, initial: false });
    return {
      frase: testo(),
      rischio: testo(),
      colore: testo(),
      alveare: new f.ArrayField(new f.SchemaField({
        testo: testo(),
        alt: testo(),
        rafforzato: flag(),
        simbolo: testo(),
        coloreSimbolo: testo(),
        colore: testo()
      }), { initial: () => Array.from({ length: NUMERO }, vuoto) }),
      risorse: new f.ArrayField(new f.SchemaField({
        nome: testo(),
        rara: flag()
      }), { initial: () => Array.from({ length: 5 }, () => ({ nome: "", rara: false })) }),
      sventure: new f.ArrayField(new f.SchemaField({
        nome: testo(),
        gettoni: new f.NumberField({ required: true, nullable: false, integer: true, min: 1, initial: 1 })
      })),
      adrenalina: flag(),
      confusione: flag(),
      cicatrici: new f.ArrayField(new f.SchemaField({ nome: testo() }))
    };
  }
}
