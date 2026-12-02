/**
 * HOOGUIT 3 ZINNEN OP 1 SCHERM (Sara, 2 december 2026; CONTROLELIJST-SARA S86, zoals Synthesis).
 *
 * Zinnen die bij elkaar horen staan samen op 1 scherm, maar nooit meer dan 3 tegelijk. Is een stuk tekst langer
 * (bijvoorbeeld "wat je deed" + een hint van 2 zinnen + "Kom, we tellen samen."), dan komt eerst de eerste zin (wat het
 * kind deed) en daarna de rest, steeds hooguit 3 zinnen per scherm. Dat is hoe Splitsen het doet (`zegInStukken`, door
 * Sara goedgekeurd op 2 december 2026). De zinnen zelf veranderen niet.
 * Zuiver: geen koppeling met het lesscherm, zodat ook de fouttabel-scripts dit kunnen laden.
 */

/** Zonder kleurcode: {12:rood} wordt 12. */
const kaal = (z: string) => z.replace(/\{([^}:]+):[a-zA-Z]+\}/g, "$1");

/** De losse zinnen in een stuk tekst (met de kleurcodes). "6?" telt als een zin, net als "Hoi Sam!". */
export const losseZinnen = (t: string): string[] => t.split(/(?<=[.!?])\s+/).map((z) => z.trim()).filter(Boolean);

/** Hoeveel zinnen deze delen samen hebben. */
export const zinTal = (...delen: string[]): number => delen.filter(Boolean).reduce((n, d) => n + losseZinnen(kaal(d)).length, 0);

/** Het grootste aantal zinnen dat samen op 1 scherm mag. */
export const MAX_ZINNEN_SCHERM = 3;

/**
 * Verdeel de delen van 1 stuk tekst over schermen van hooguit `max` zinnen. Past alles, dan blijft het 1 scherm. Anders
 * staat het eerste deel (wat het kind deed) apart en komen de andere delen erna, zo veel mogelijk samen. Een deel dat
 * zelf meer dan `max` zinnen heeft, wordt in zinnen gesplitst.
 */
export function inStukken(zinnen: readonly string[], max = MAX_ZINNEN_SCHERM): string[][] {
  const z = zinnen.filter(Boolean);
  if (!z.length) return [];
  if (zinTal(...z) <= max) return [z];
  const delen = z.flatMap((d) => (zinTal(d) > max ? losseZinnen(d) : [d]));
  const uit: string[][] = [[delen[0]]];
  let nu: string[] = [];
  for (const d of delen.slice(1)) {
    if (nu.length && zinTal(...nu, d) > max) {
      uit.push(nu);
      nu = [];
    }
    nu.push(d);
  }
  if (nu.length) uit.push(nu);
  return uit;
}
