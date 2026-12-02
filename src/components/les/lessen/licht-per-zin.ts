/**
 * WAT BLIEPO NOEMT, LICHT OP. EN ALLEEN DAT. (Sara, 2 december 2026; CONTROLELIJST-SARA S89.)
 *
 * Een stuk tekst wordt verdeeld in delen die elk precies hetzelfde aanwijzen ("hier", "daar", "die kaart", een rij, of
 * niets). Elk deel zegt de les met zijn eigen licht; na het laatste deel gaat het licht uit. Wijzen de zinnen van 1
 * tekst iets anders aan, dan wordt die tekst in losse zinnen gesplitst; anders blijft hij heel. De zinnen zelf
 * veranderen niet. Zo doet Plus bakkerij het ook (`lichtVan` en `zegDoor` in squla-plussommen-gouden.tsx).
 * Zuiver: geen koppeling met het lesscherm.
 */

import { losseZinnen } from "./hooguit-3-zinnen";

const los = (z: string) => {
  const l = losseZinnen(z);
  return l.length ? l : [z];
};
const sleutel = (x: unknown) => JSON.stringify(x ?? null);

/** De delen van een stuk tekst, elk met het licht dat bij die zinnen hoort (null = niets licht op). */
export function perLicht<T>(zinnen: readonly string[], licht: (zin: string) => T | null): { licht: T | null; zinnen: string[] }[] {
  const delen: { licht: T | null; zinnen: string[] }[] = [];
  for (const z of zinnen.filter(Boolean)) {
    const stukjes = new Set(los(z).map((x) => sleutel(licht(x)))).size > 1 ? los(z) : [z];
    for (const s of stukjes) {
      const lz = licht(los(s)[0]) ?? null;
      const laatste = delen.at(-1);
      if (laatste && sleutel(laatste.licht) === sleutel(lz)) laatste.zinnen.push(s);
      else delen.push({ licht: lz, zinnen: [s] });
    }
  }
  return delen;
}

/** Zegt de delen na elkaar met `zegDoor` van de les; `aan` zet het licht van een deel (ook null = uit). Daarna is het licht uit. */
export async function zegPerLicht<T>(zinnen: readonly string[], licht: (zin: string) => T | null, aan: (x: T | null) => void, zegDoor: (...z: string[]) => Promise<boolean>): Promise<boolean> {
  let tik = false;
  try {
    for (const d of perLicht(zinnen, licht)) {
      aan(d.licht);
      tik = (await zegDoor(...d.zinnen)) || tik;
    }
  } finally {
    aan(null);
  }
  return tik;
}
