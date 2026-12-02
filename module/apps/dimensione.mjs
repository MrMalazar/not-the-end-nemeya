import { SISTEMA, t } from "../config.mjs";

/**
 * Dimensione delle finestre del sistema: piccola, media o grande.
 * È un'impostazione di ogni giocatore: ingrandisce testo e spazi dentro la finestra
 * e la misura con cui la finestra si apre.
 */
export const DIMENSIONI = ["piccola", "media", "grande"];
export const FATTORI = { piccola: 1, media: 1.15, grande: 1.3 };
const BORDO = 24;
const MINIMO = 320;

export function dimensioneAttuale() {
  try {
    const v = game.settings.get(SISTEMA, "dimensione");
    return FATTORI[v] ? v : "media";
  } catch {
    return "media";
  }
}

export const fattore = (d = dimensioneAttuale()) => FATTORI[d] ?? 1;

/** Una misura della finestra scalata, senza uscire dallo schermo. "auto" e i valori non numerici restano come sono. */
export function misura(base, asse = "w", f = fattore()) {
  if (typeof base !== "number" || !Number.isFinite(base)) return base;
  const schermo = asse === "w" ? globalThis.innerWidth : globalThis.innerHeight;
  const massimo = Number.isFinite(schermo) && schermo > 0 ? schermo - BORDO : Infinity;
  return Math.round(Math.max(Math.min(MINIMO, massimo), Math.min(base * f, massimo)));
}

function aggiornaBottoni(app, d) {
  for (const b of app.element?.querySelectorAll(".nte-dim") ?? []) b.setAttribute("aria-pressed", String(b.dataset.dimensione === d));
}

function inserisciControlli(app) {
  const ancora = app.window?.controls ?? app.window?.close;
  if (!ancora || ancora.parentElement?.querySelector(".nte-dimensioni")) return;
  const d = dimensioneAttuale();
  const gruppo = document.createElement("div");
  gruppo.className = "nte-dimensioni";
  gruppo.setAttribute("role", "group");
  gruppo.setAttribute("aria-label", t("NTE.Dimensione.Gruppo"));
  for (const k of DIMENSIONI) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `header-control nte-dim nte-dim-${k}`;
    b.dataset.action = "nteDimensione";
    b.dataset.dimensione = k;
    b.dataset.tooltip = t(`NTE.Dimensione.${k}`);
    b.setAttribute("aria-label", t(`NTE.Dimensione.${k}`));
    b.setAttribute("aria-pressed", String(k === d));
    b.textContent = "A";
    gruppo.append(b);
  }
  ancora.before(gruppo);
}

async function scegli(event, target) {
  const d = target?.dataset?.dimensione;
  if (!FATTORI[d] || d === dimensioneAttuale()) return;
  await game.settings.set(SISTEMA, "dimensione", d);
}

/** Mixin per tutte le finestre del sistema: controlli nell'intestazione, misura iniziale e zoom del contenuto. */
export const ConDimensione = Base => class extends Base {
  static DEFAULT_OPTIONS = { actions: { nteDimensione: scegli } };

  _nteFattore = null;

  _initializeApplicationOptions(options) {
    const o = super._initializeApplicationOptions ? super._initializeApplicationOptions(options) : options;
    if (o?.position) {
      o.position.width = misura(o.position.width, "w");
      o.position.height = misura(o.position.height, "h");
    }
    return o;
  }

  async _renderFrame(options) {
    const frame = await super._renderFrame(options);
    inserisciControlli(this);
    return frame;
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const d = dimensioneAttuale();
    this._nteFattore ??= fattore(d);
    this.element.dataset.nteDimensione = d;
    aggiornaBottoni(this, d);
  }

  /** Cambia la dimensione di una finestra già aperta, in proporzione a quella che aveva. */
  nteCambiaDimensione(d) {
    if (!this.rendered || !this.element) return;
    const nuovo = fattore(d);
    const rapporto = nuovo / (this._nteFattore || 1);
    this._nteFattore = nuovo;
    this.element.dataset.nteDimensione = d;
    aggiornaBottoni(this, d);
    const p = this.position ?? {};
    const w = typeof p.width === "number" ? misura(p.width * rapporto, "w", 1) : p.width;
    const h = typeof p.height === "number" ? misura(p.height * rapporto, "h", 1) : p.height;
    this.setPosition?.({ width: w, height: h });
  }
};

/** Chiamata quando l'impostazione cambia: aggiorna tutte le finestre del sistema aperte. */
export function aggiornaDimensioni(d) {
  const istanze = foundry.applications?.instances;
  const elenco = istanze?.values ? [...istanze.values()] : Object.values(globalThis.ui?.windows ?? {});
  for (const app of elenco) if (typeof app?.nteCambiaDimensione === "function") app.nteCambiaDimensione(d);
}
