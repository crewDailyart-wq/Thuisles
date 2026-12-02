/**
 * S86 (Sara, 2 december 2026): zinnen die bij elkaar horen staan samen op 1 scherm, hooguit 3 korte zinnen (zoals
 * Synthesis). Sommige gouden lessen zeiden zulke zinnen 1 voor 1 op een eigen scherm, omdat bij elke zin iets anders
 * oplicht (15.61, 15.67). Deze helper houdt dat licht per zin, maar laat de zinnen op 1 scherm staan: Bliepo zegt zin 1;
 * die blijft staan en zin 2 komt eronder (l.zegBijOpdracht), enzovoort. De pijl staat erbij als snelkoppeling, zoals bij
 * zegDoor. Zijn het samen meer dan 3 zinnen (of kan het lesscherm dit niet), dan zoals vroeger: elke zin een eigen stuk.
 *
 * Alleen gebruikt door de gouden lessen Rekenmix 2, 3, 4, Tellen, Rekentaal, Tijd en Vormen.
 */
import type { Lesgids } from "../soort";

export const MAX_ZINNEN_SAMEN = 3;
const zonderKleur = (z: string) => z.replace(/\{([^}:]+):[a-zA-Z]+\}/g, "$1");
/** Hoeveel zinnen samen op 1 scherm komen. */
export const telZinnen = (zinnen: readonly string[]) => zonderKleur(zinnen.filter(Boolean).join(" ")).split(/(?<=[.!?])\s+/).filter(Boolean).length;

export type ZegSamenHulp = {
  /** De zeg van de les (met de naam-vervanging van die les). */
  zeg: (l: Lesgids, ...zinnen: string[]) => Promise<void>;
  /** De zegDoor van de les (voor de terugval: elke zin een eigen stuk). */
  zegDoor: (l: Lesgids, ...zinnen: string[]) => Promise<boolean>;
  /** Zet het licht voor deze zin (en `null` = licht uit). */
  licht: (zin: string | null, i: number) => void;
  log: (l: Lesgids, wat: string, data?: Record<string, unknown>) => void;
  doorNaMs: number;
};

export async function zegSamenMetLicht(l: Lesgids, zinnen: string[], h: ZegSamenHulp): Promise<boolean> {
  const z = zinnen.filter(Boolean);
  if (!z.length) return false;
  if (z.length === 1 || !l.zegBijOpdracht || telZinnen(z) > MAX_ZINNEN_SAMEN) {
    let tik = false;
    for (const [i, zin] of z.entries()) {
      h.licht(zin, i);
      tik = await h.zegDoor(l, zin);
    }
    h.licht(null, -1);
    return tik;
  }
  h.log(l, "pijl-door", { zin: z.join(" ") });
  /* Net als vroeger met losse stukken: een tik op de pijl stopt alleen de zin die Bliepo nu zegt; de volgende zin komt er
     dan meteen onder (er valt niets weg). Na de laatste zin gaat de les ±0,7 s later vanzelf door. */
  for (let i = 0; i < z.length; i++) {
    h.licht(z[i], i);
    const p = l.verder();
    const spreek = i === 0 ? h.zeg(l, z[0]) : l.zegBijOpdracht!(z.slice(0, i), z[i]);
    spreek.catch(() => {});
    const wie = await Promise.race([spreek.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
    if (wie === "getikt") {
      h.log(l, "pijl-getikt");
      if (i === z.length - 1) {
        h.licht(null, -1);
        return true;
      }
      continue;
    }
    if (i < z.length - 1) continue;
    h.licht(null, -1);
    h.log(l, "zin-klaar");
    const tik = await Promise.race([l.wacht(h.doorNaMs).then(() => false), p.then(() => true)]);
    if (tik) h.log(l, "pijl-getikt");
    return tik;
  }
  return false;
}
