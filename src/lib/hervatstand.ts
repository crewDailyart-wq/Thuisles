/**
 * Verdergaan waar je was (BOUWREGELS 15.53, besluit Sara 28 november 2026): wat er van een niet-afgemaakte speelbeurt bewaard
 * wordt. Alleen de les en de stap (welke vragen al gemaakt zijn en hoe), de denkfouten (voor het resultaat aan het eind) en
 * zo nodig een eigen keuze van de les die nodig is om dezelfde stap terug te vinden. Geen andere gegevens.
 */
export type HervatUitkomst = "goed" | "naFout" | "samen";

export type Hervatstand = {
  antwoorden: [string, HervatUitkomst][];
  denkfouten: string[];
  extra: Record<string, string | number>;
};

/** Maakt van onbekende invoer een nette stand, of null. */
export function netteStand(x: unknown): Hervatstand | null {
  if (!x || typeof x !== "object") return null;
  const s = x as Partial<Hervatstand>;
  if (!Array.isArray(s.antwoorden)) return null;
  const antwoorden = s.antwoorden
    .filter((a): a is [string, HervatUitkomst] => Array.isArray(a) && typeof a[0] === "string" && /^[A-Za-z0-9_.:-]{1,80}$/.test(a[0]) && ["goed", "naFout", "samen"].includes(a[1] as string))
    .slice(0, 80)
    .map((a) => [a[0], a[1]] as [string, HervatUitkomst]);
  if (!antwoorden.length) return null;
  const denkfouten = Array.isArray(s.denkfouten) ? s.denkfouten.slice(0, 200).map((d) => String(d).slice(0, 80)) : [];
  const extra: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(s.extra && typeof s.extra === "object" ? s.extra : {}).slice(0, 30))
    if (typeof v === "number" || (typeof v === "string" && v.length <= 120)) extra[k.slice(0, 40)] = v;
  return { antwoorden, denkfouten, extra };
}

/**
 * Een vraag uit de uitleg, waar het kind nog met hulp oefent (besluit Sara, 30 november 2026; BOUWREGELS 15.75). Die telt
 * nergens mee: niet voor de kleur van het halve rondje en niet voor het resultaat. Afspraak voor de id: begint met
 * "uitleg-" (Splitsen "uitleg-totaal-5", Klok "uitleg-eigen-getal"); de Klok noemt de vragen van zijn uitleg "stapN-…".
 */
export const isUitlegVraag = (id: string): boolean => id.startsWith("uitleg-") || /^stap\d/.test(id);

/**
 * Goed in 1 keer (%) van wat tot nu gemaakt is: de kleur van het rondje. Zonder de vragen uit de uitleg (15.75). Is er nog
 * geen gewone vraag gemaakt (alleen de uitleg), dan is er nog geen kleur: null.
 */
export const goedTotNu = (s: Hervatstand): number | null => {
  const tellen = s.antwoorden.filter((a) => !isUitlegVraag(a[0]));
  if (!tellen.length) return null;
  return Math.round((tellen.filter((a) => a[1] === "goed").length / tellen.length) * 100);
};
