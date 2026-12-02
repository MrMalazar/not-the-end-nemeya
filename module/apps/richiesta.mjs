import { SISTEMA, percorso, t, renderizza } from "../config.mjs";

/** Manda in chat una richiesta di prova: chi gioca la apre con «Affronta». r: { sfida, prova, obiettivo, difficolta, pericolo }. */
export async function mandaRichiesta(r) {
  if (!r) return null;
  const dati = Object.assign({}, r, {
    etichettaDifficolta: t(`NTE.Difficolta.${r.difficolta}`),
    etichettaPericolo: r.pericolo ? t("NTE.Sfida.Esci", { n: r.pericolo }) : t("NTE.Sfida.PerNiente")
  });
  return ChatMessage.create({
    speaker: ChatMessage.getSpeaker(),
    content: await renderizza(percorso("templates/chat/richiesta.hbs"), dati),
    flags: { [SISTEMA]: { richiesta: { obiettivo: r.obiettivo, difficolta: r.difficolta, pericolo: r.pericolo, sfida: r.sfida } } }
  });
}
