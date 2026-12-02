/**
 * S90 (Sara, 2 dec 2026): wat Bliepo zegt als het kind NEE kiest bij de vraag aan het begin ("Kun jij dit al?").
 * Rustig en geruststellend, nooit blij of lovend. 34 zinnen van Sara. Elke keer een andere:
 *   - nooit dezelfde als eerder in dezelfde les;
 *   - zo mogelijk niet een van de laatste 10 die dit kind kreeg (bewaard in de browser; lukt dat niet, dan geldt alleen de les).
 * `voor` = Bliepo zegt dat hij het voordoet/uitlegt/laat zien. Zo'n zin mag ALLEEN als Bliepo na Nee echt eerst zelf
 * voordoet; geef dan `doetVoor: true` mee. Nu doet geen van de 3 lessen (Getallenlijn, Klok, Splitsen) dat in die zin
 * zo, dus staat het overal uit.
 */
const Z = (t: string, voor = false) => ({ t, voor });
export const NEE_ZINNEN = [
  Z("Geeft niks, we doen het samen."),
  Z("Dat is niet erg. Ik help je."),
  Z("Geen probleem, ik leg het uit.", true),
  Z("Dat geeft helemaal niks. Kom, we beginnen."),
  Z("Oké, dan doen we het stap voor stap."),
  Z("Geeft niks. Ik laat het je zien.", true),
  Z("Niet erg, daar ben ik voor."),
  Z("Dan gaan we het samen leren."),
  Z("Geeft niks. Kijk maar met me mee."),
  Z("Dat mag. Ik help je op weg."),
  Z("Dan oefenen we het samen."),
  Z("Geen zorgen, je leert het zo."),
  Z("Dat is helemaal oké. We beginnen rustig."),
  Z("Niet erg. Samen lukt het wel."),
  Z("Oké, ik doe het eerst voor.", true),
  Z("Dat geeft niks. Ik laat zien hoe het gaat.", true),
  Z("Dan beginnen we bij het begin."),
  Z("Goed dat je het zegt. Ik help je."),
  Z("Geeft niks, daar gaan we aan werken."),
  Z("Niet erg. We doen het rustig aan."),
  Z("Oké, dan kijken we samen."),
  Z("Geen probleem. Let maar goed op."),
  Z("Dat is niet erg. We leren het nu."),
  Z("Dan leg ik het eerst uit.", true),
  Z("Dat geeft niet. We proberen het samen."),
  Z("Niet erg, we gaan stap voor stap."),
  Z("Niet erg, iedereen moet het eerst leren."),
  Z("Geen zorgen. Ik laat je zien hoe het moet.", true),
  Z("Geeft niks, zo leer je het."),
  Z("Dan zoeken we het samen uit."),
  Z("Niet erg. We nemen er de tijd voor."),
  Z("Geen probleem, we gaan het rustig bekijken."),
  Z("Dat geeft niks. Dan leer je vandaag iets nieuws."),
  Z("Geeft niks, ik help je een handje."),
];

const SLEUTEL = "thuisles-nee-recent";
const LAATSTE = 10;
const dezeLes = new Set<string>();

/** Kies een Nee-zin die nog niet in deze les en niet in de laatste 10 van dit kind viel. */
export function kiesNee(kind = "", doetVoor = false): string {
  let recent: string[] = [];
  const sl = `${SLEUTEL}:${kind}`;
  try {
    recent = JSON.parse(globalThis.localStorage?.getItem(sl) ?? "[]");
  } catch {}
  const pool = NEE_ZINNEN.filter((z) => doetVoor || !z.voor).map((z) => z.t);
  let kan = pool.filter((t) => !dezeLes.has(t) && !recent.includes(t));
  if (!kan.length) kan = pool.filter((t) => !dezeLes.has(t));
  if (!kan.length) kan = pool;
  const t = kan[Math.floor(Math.random() * kan.length)];
  dezeLes.add(t);
  try {
    globalThis.localStorage?.setItem(sl, JSON.stringify([...recent, t].slice(-LAATSTE)));
  } catch {}
  return t;
}
