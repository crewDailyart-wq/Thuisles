/**
 * Het scherm van Bliepo kleurt mee met het antwoord (Sara, 8 november 2026, besluit 2):
 * rood bij een fout, groen bij goed. Op de keuze van het kind zelf komt bij een fout
 * geen rood. De les meldt het hier; Bliepo (3D of filmpje) kijkt mee en kleurt zijn scherm.
 */
export type BliepoSchermSoort = "goed" | "fout";
export type BliepoSchermMelding = { soort: BliepoSchermSoort; n: number };

let huidig: BliepoSchermMelding | null = null;
const luisteraars = new Set<() => void>();

/** Meld dat het antwoord goed of fout was: Bliepo's scherm kleurt groen of rood. */
export function bliepoScherm(soort: BliepoSchermSoort): void {
  huidig = { soort, n: (huidig?.n ?? 0) + 1 };
  luisteraars.forEach((l) => l());
}

export function abonneerBliepoScherm(l: () => void): () => void {
  luisteraars.add(l);
  return () => {
    luisteraars.delete(l);
  };
}

export function huidigeBliepoScherm(): BliepoSchermMelding | null {
  return huidig;
}

/*
  Hoe lang het scherm gekleurd blijft (keurder A, 1 december 2026; BOUWREGELS 5.3, besluit 2 van Sara op 8 november 2026:
  "rood 1,5 seconde, groen 1 seconde"; CONTROLELIJST S48). Het scherm bleef 3 s groen en 4,5 s rood. Alleen de gouden lessen
  zetten de korte tijden aan (opt-in via het lesscherm); alle andere lessen houden precies hun oude 3 s en 4,5 s.
*/
let kort = false;
export function zetKorteSchermkleur(waarde: boolean): void {
  kort = waarde;
}
/** Seconden dat het scherm groen (goed) of rood (fout) blijft. */
export function schermkleurDuur(soort: BliepoSchermSoort): number {
  if (kort) return soort === "goed" ? 1 : 1.5;
  return soort === "goed" ? 3 : 4.5;
}
