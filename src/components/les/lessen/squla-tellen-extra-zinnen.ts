/**
 * ALLE ZINNEN VAN BLIEPO in de EXTRA les Tellen (squla-tellen-fruit-1-gouden-extra, 12 november 2026), op één plek, met
 * de FOUTTABEL. De les zelf (squla-tellen-extra-gouden.tsx) bevat geen eigen zinnen.
 *
 * Besluit Sara (12 november 2026, 20.3): de Synthesis-opdrachten uit het draaiboek Tellen die niet in de Squla-les zitten,
 * als EXTRA les naast de gouden les. Het zijn stap 5 t/m 9 van SYNTHESIS-ANALYSE/DRAAIBOEKEN-NIEUW/tellen.md, met FRUIT in
 * plaats van gekleurde vakjes (de Squla-les telt fruit), en de getallen van het draaiboek (tot en met 10):
 *   stap 5  van welk fruit zie je er N? (2 keer: 8 en 7), met de telhulp (een stipje op het fruit);
 *   stap 6  2 soorten samen tellen (peren en pruimen: 3 + 4 = 7);
 *   stap 7  "nu andersom" (de terugverwijzing);
 *   stap 8  zelf maken: maak 4 peren in het rooster;
 *   stap 9  het lijstje: 4 appels, 7 peren en 10 pruimen.
 * De rijtjes (lof, speciale momenten, naam, goed na een fout, einde, eerste zin als de denkfout niet duidelijk is) zijn die
 * van de gouden klokles (BLIEPO-KARAKTER.md). De FOUTTABEL is EIGEN INVULLING, NIET VAN SYNTHESIS (draaiboek §6: Color
 * Count benoemt de denkfout zelden; Bliepo doet dat altijd, BOUWREGELS 15.9).
 *
 * Leesbare versie: FOUTTABEL-squla-tellen-fruit-1-gouden-extra.md (maak hem opnieuw met
 * `npx tsx scripts/fouttabel-tellen-extra-gouden.ts`). {8:groen} = een getal in de kleur van het fruit; {7:wit} = een
 * getal dat naar niets bijzonders verwijst.
 */

import type { Kleurnaam, Soort } from "../vlakken/squla-tellen-tekenen";
import { VASTE_KLEUR } from "../vlakken/squla-tellen-tekenen";
import { zaad, OND_FOUT, type Fout, type Rijtje } from "./squla-extra-zuiver";
import type { ExtraCel, LijstRegel } from "../vlakken/squla-tellen-extra-vlak";

export { BEVESTIG, EINDE, LOF, MOMENT, NAAM_LOF, type Rijtje } from "./squla-extra-zuiver";
export { NAAM_GROET } from "./squla-klok-gouden-zinnen";

const rij = (zinnen: string[], robot: number[] = []): Rijtje => ({ zinnen, robot });

/* ---------- het fruit ---------- */

export type Fruit = { soort: Soort; een: string; naam: string; kleur: Kleurnaam };
const fruit = (soort: Soort, een: string, naam: string): Fruit => ({ soort, een, naam, kleur: VASTE_KLEUR[soort] });
export const APPEL = fruit("appel", "appel", "appels");
export const PEER = fruit("peer", "peer", "peren");
export const PRUIM = fruit("pruim", "pruim", "pruimen");
export const CITROEN = fruit("citroen", "citroen", "citroenen");
export const ALLE_FRUIT = [APPEL, PEER, PRUIM, CITROEN];
export const FRUIT: Record<string, Fruit> = { appel: APPEL, peer: PEER, pruim: PRUIM, citroen: CITROEN };

/** Een getal in de kleur van het fruit waar het naar verwijst (BOUWREGELS 2.1, 2.2). */
export const gk = (n: number, f: Fruit) => `{${n}:${f.kleur}}`;
/** "1 peer" of "4 peren": het goede woord bij het aantal. */
export const stuks = (n: number, f: Fruit) => `${gk(n, f)} ${n === 1 ? f.een : f.naam}`;
/** Een getal dat naar niets bijzonders verwijst: wit. */
export const gw = (n: number) => `{${n}:wit}`;

/* ---------- de roosters ---------- */

export type Rooster = { id: string; kolommen: number; cellen: ExtraCel[] };

/** Een rooster met fruit door elkaar: per soort een aantal; de plekken liggen vast per rooster (zaad). */
export function maakRooster(id: string, kolommen: number, aantallen: [Fruit, number][]): Rooster {
  const lijst: ExtraCel[] = aantallen.flatMap(([f, n]) => Array.from({ length: n }, () => f.soort));
  const r = zaad(id);
  for (let i = lijst.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [lijst[i], lijst[j]] = [lijst[j], lijst[i]];
  }
  return { id, kolommen, cellen: lijst };
}
export const leegRooster = (id: string, kolommen: number, n: number): Rooster => ({ id, kolommen, cellen: Array.from({ length: n }, () => null) });
export const aantalVan = (cellen: ExtraCel[], f: Fruit) => cellen.filter((c) => c === f.soort).length;

/* ---------- de vragen (draaiboek Tellen stap 5 t/m 9; getallen tot 10) ---------- */

/** Stap 5: van welk fruit zie je er N? (afleider: een soort met 1 meer of 1 minder, zoals het draaiboek). */
export type SoortVraag = { nr: number; id: string; rooster: Rooster; n: number; goed: Fruit };
export const SOORTVRAGEN: SoortVraag[] = [
  { nr: 1, id: "soort1-8-peren", rooster: maakRooster("tellen-extra-soort1", 9, [[APPEL, 9], [PEER, 8], [PRUIM, 6], [CITROEN, 4]]), n: 8, goed: PEER },
  { nr: 2, id: "soort2-7-pruimen", rooster: maakRooster("tellen-extra-soort2", 9, [[APPEL, 8], [PEER, 6], [PRUIM, 7], [CITROEN, 6]]), n: 7, goed: PRUIM },
];

/** Stap 6: 2 soorten samen (peren en pruimen). Antwoord 7 (draaiboek: 6 of 7). */
export const TWEE = { id: "twee-peren-pruimen-7", rooster: maakRooster("tellen-extra-twee", 7, [[APPEL, 8], [PEER, 3], [PRUIM, 4], [CITROEN, 6]]), a: PEER, b: PRUIM, n: 7, keuzes: [4, 6, 7] };

/** Stap 8: zelf maken (draaiboek: steeds 4). */
export const MAAK = { id: "maak-4-peren", rooster: leegRooster("tellen-extra-maak", 7, 21), f: PEER, n: 4 };

/** Stap 9: het lijstje (draaiboek: 4 + 7 + 10 = 21; het hele rooster). */
export const LIJST = { id: "lijstje-4-7-10", rooster: leegRooster("tellen-extra-lijst", 7, 21), regels: [{ f: APPEL, n: 4 }, { f: PEER, n: 7 }, { f: PRUIM, n: 10 }] };
export const lijstRegels = (): LijstRegel[] => LIJST.regels.map((r) => ({ soort: r.f.soort, n: r.n }));

/* ---------- vaste zinnen van het verloop (eigen woorden) ----------
 *
 * 18 november 2026 (Sara, proefles Tellen): elke zin nagelopen (warm, kort, gewone woorden, nooit "fout", een getal
 * nooit 2 keer achter elkaar) en elke situatie die terugkomt in varianten. Een lijst = varianten: de les kiest er 1 met
 * de gedeelde kiezer (nooit-dubbel.ts), nooit 2 keer achter elkaar dezelfde. "Rooster" is "vakjes" geworden
 * (WOORDEN-GROEP3.md). Getallen, antwoorden en betekenis zijn niet veranderd. Oud naast nieuw:
 * WIJZIGINGEN-ZINNEN-TELLEN.md. 19 november 2026 (besluit Sara, BOUWREGELS 15.41): de zinnen die op 17 november uit
 * Synthesis (Color Count) waren vertaald, zijn vervangen door eigen zinnen op dezelfde plek.
 */

export const ZIN = {
  /** Stap 5 (opening; het draaiboek heeft geen startvraag). */
  begin: ["Vandaag tellen we fruit dat door elkaar ligt.", "Er liggen appels, peren, pruimen en citroenen."],
  vraag1: (n: number) => `Van welk fruit zie je er ${gw(n)}?`,
  vraagEerste: "Tel goed en kies het fruit.",
  vraag2: (n: number) => `Nu ligt het fruit anders. Van welk fruit tel je er ${gw(n)}?`,
  /** Stap 6. */
  vraagTwee: (a: Fruit, b: Fruit) => `Nu tel je de ${a.naam} en de ${b.naam}. Hoeveel zijn het er samen?`,
  /** Stap 7: terugverwijzing naar het eerste deel van de les (draaiboek stap 7). */
  andersom: ["Je hebt steeds fruit geteld dat er al lag.", "Nu doen we het andersom. Ik zeg een getal en jij zet het fruit in de vakjes."],
  /** Stap 8. */
  maakOpdracht: (f: Fruit, n: number) => `Zet ${gk(n, f)} ${f.naam} in de vakjes.`,
  maakUitleg: (f: Fruit) => `Tik op een leeg vakje. Dan komt er een ${f.een}.`,
  maakHand: ["Tik op een leeg vakje.", "Zoek een leeg vakje en tik erop."],
  /** Stap 9. */
  /* Sara 20 nov 2026 (Ronde 53): Bliepo leest het lijstje voor zoals het er staat, met "keer" voor het teken ×. */
  lijstOvergang: () => `Dit is de laatste opdracht. Kijk, hier is een lijstje. ${lijstZin()}`,
  lijstOpdracht: "Zet al het fruit van het lijstje neer. Kies eerst een soort fruit en tik dan op de vakjes.",
  /** S86 (Sara, 2 dec 2026): het lijstje en de opdracht samen op 1 scherm, 3 korte zinnen. Was 2 schermen: eerst
      lijstOvergang ("Dit is de laatste opdracht. Kijk, hier is een lijstje. Op het lijstje staat: …"), dan lijstOpdracht. */
  lijstStart: () => `De laatste opdracht! ${lijstZin()} Kies een soort fruit en tik dan op de vakjes.`,
  lijstHand: ["Tik op een leeg vakje.", "Zoek een leeg vakje en tik erop."],
  /** Handje terwijl er nog geen soort fruit gekozen is (besluit Sara 21 nov: bij het begin is niets gekozen). */
  lijstHandKies: ["Tik eerst op een soort fruit in het lijstje.", "Kies eerst een soort fruit in het lijstje."],
  /** Het lijstje voorlezen (bij de hint na de 1e fout; draaiboek stap 9). */
  lijstVoor: () => lijstZin(),
  /** Samen tellen (2e fout, soort kiezen). */
  samenHelp: ["Kom, we tellen samen.", "Weet je wat? We tellen samen.", "Geeft niks. We tellen samen.", "Ik help je even. We tellen samen.", "Ik doe mee. We tellen samen."],
  /* 2 dec 2026 (S86): 2 zinnen, zodat het getal dat Bliepo bij elke tik eronder zet erbij past (hooguit 3 op 1 scherm). Was:
     "We tellen de appels. Tik op elke appel. Ik tel mee." / "We tellen de appels. Tik elke appel aan. Ik zeg het getal." /
     "Nu de appels. Tik op elke appel. Ik tel hardop mee." */
  samenSoort: (f: Fruit) => [`Tik op elke ${f.een}. Ik tel mee.`, `Tik elke ${f.een} aan. Ik zeg het getal.`, `Tik op alle ${f.naam}. Ik tel hardop mee.`],
  samenTwee: (a: Fruit, b: Fruit) => [`Tik op elke ${a.een} en elke ${b.een}. Ik tel mee.`, `Tik alle ${a.naam} en ${b.naam} aan. Ik zeg het getal.`],
  samenHand: (f: Fruit) => [`Tik op een ${f.een} zonder nummer.`, `Zoek een ${f.een} zonder nummer en tik erop.`, `Welke ${f.een} heeft nog geen nummer? Tik erop.`],
  samenHandTwee: (a: Fruit, b: Fruit) => [`Tik op een ${a.een} of ${b.een} zonder nummer.`, `Zoek een ${a.een} of ${b.een} zonder nummer en tik erop.`],
  /** Het laatste getal is het aantal; het getal staat er 1 keer (was: "8. Samen telden we 8 peren."). */
  samenKlaar: (n: number, f: Fruit) => [`En ${gk(n, f)}! Zoveel ${f.naam} zijn het.`, `En ${gk(n, f)}! Nu hebben we ze samen allemaal geteld.`, `En de laatste is ${gk(n, f)}. Zoveel ${f.naam} zijn het.`],
  samenKlaarTwee: (n: number, a: Fruit, b: Fruit) => [`En ${gw(n)}! Zoveel ${a.naam} en ${b.naam} zijn het samen.`, `En de laatste is ${gw(n)}. Zoveel zijn het er samen.`],
  samenZelf: (n: number, f: Fruit) => [`Kijk, ik tel de rest. Het zijn er ${gk(n, f)}.`, `Kijk, ik tel even verder. Het zijn er ${gk(n, f)}.`],
  samenZelfTwee: (n: number) => [`Kijk, ik tel de rest. Het zijn er ${gw(n)}.`, `Kijk, ik tel even verder. Het zijn er ${gw(n)}.`],
  /** Samen maken (2e fout bij maken en bij het lijstje). */
  maakHelp: ["Kom, we maken ze samen. Ik zeg de getallen.", "Kom, we doen het samen. Ik tel de vakjes voor je.", "Weet je wat? We vullen ze samen, ik tel hardop.", "Geeft niks. We maken ze samen en ik tel."],
  maakSamenZin: (f: Fruit) => [`Tik op een leeg vakje voor een ${f.een}.`, `Tik steeds op een leeg vakje. Dan komt er een ${f.een}.`],
  /** Het getal staat er 1 keer (was: "En 4. Samen maakten we 4 peren."). */
  maakKlaar: (n: number, f: Fruit) => [`En ${gk(n, f)}! Nu liggen alle ${f.naam} er.`, `En ${gk(n, f)}. Samen hebben we alle ${f.naam} neergezet.`],
  maakZelf: (n: number, f: Fruit) => [`Kijk, ik zet de rest erbij. Nu liggen er ${gk(n, f)} ${f.naam}.`, `Kijk, ik maak het af. Nu liggen er ${gk(n, f)} ${f.naam}.`],
  /* Met wat het kind nu doet (F16, 15.37; 18 nov 2026): was alleen "De rest leg ik vast neer. De appels zijn voor jou." */
  lijstHelp: (f: Fruit) => [`Ik zet de rest klaar. Jij doet de ${f.naam}: tik op de lege vakjes.`, `De rest leg ik alvast neer. De ${f.naam} zijn voor jou: tik op de lege vakjes.`],
  /** Stap 10: einde. */
  slot: [`Je hebt fruit geteld en neergezet, tot wel ${gw(10)}!`, `Wat heb jij veel fruit geteld en neergezet: tot wel ${gw(10)}!`, `Tot ${gw(10)} tellen en fruit neerzetten: dat kun jij nu!`],
  /* `slot` en `kaartTik` gebruikt de les niet meer sinds het nieuwe eindscherm (proef, Sara 24 nov 2026; WEGGEHAALD.md,
     WIJZIGINGEN-ZINNEN-TELLEN.md). Ze blijven hier staan zodat de oude eindkaart terug kan als Sara dat kiest. */
  kaartTik: ["Tik op de kaart.", "Tik maar op de kaart.", "Kijk, een kaart voor jou! Tik erop."],
  /**
   * Het nieuwe eindscherm (proef, Sara 24 nov 2026; EINDSCHERM-ONTWERP.md): Bliepo zegt 1 korte zin die past bij hoe het
   * ging, nooit iets wat als mislukking klinkt. Alles goed = elke vraag in 1 keer goed; moeite = de helft of meer niet in 1
   * keer goed (zelfde grens als vroeger bij "Volgende keer gaat het nog beter."); gewoon = de rest.
   */
  eindAllesGoed: [`Wauw, jij had alles in ${gw(1)} keer goed!`, `Alles in ${gw(1)} keer goed, wat knap van jou!`, `Jij deed alles in ${gw(1)} keer goed, super!`, `Alles in ${gw(1)} keer goed, jij hebt alle sleutels!`],
  eindGewoon: ["Hoera, jij hebt de les helemaal af!", "Klaar! Wat heb jij het goed gedaan!", "Kijk, een gouden ster voor jou!", "De les is af, wat ben jij goed bezig!"],
  eindMoeite: ["Wat heb jij flink geoefend!", "Jij bleef proberen en nu is de les af!", "Jij hebt hard gewerkt. De hele les is af!", "Flink geoefend, deze ster is voor jou!"],
  /** Onder 40% goed in 1 keer (Sara, 26 nov 2026): warm en eerlijk, geen lof voor een uitslag die er niet is, nooit "slecht" of "fout". */
  eindWeinig: ["De les is af. Van oefenen word je steeds beter!", "Jij hebt de hele les gedaan. Fijn dat je doorging!", "We oefenen dit samen nog een keer. Dan gaat het steeds beter.", "Je bent klaar! Door te oefenen leer jij dit."],
  /** Na de leerzin (Sara, 26 nov 2026, haar eigen woorden): de kaart met het onderwerp licht op en moet aangetikt worden. */
  eindTikKaart: "Tik maar op de kaart.",
  /** Aanmoediging bij het hulphandje tijdens samen tellen en samen maken (het kind moet tikken; 14.35). */
  aanmoedigTikken: ["Toe maar.", "Jij kunt dit.", "Neem rustig de tijd.", "Probeer het maar.", "Geen haast, hoor."],
  weerGekozen: (f: Fruit) => `Je koos weer de ${f.naam}.`,
};

/** "Op het lijstje staat: 4 keer appel, 7 keer peer en 10 keer pruim." met elk getal in de kleur van zijn fruit. Het
 *  lijstje toont "4 × [appel]"; Bliepo zegt het teken als "keer" (Sara, 20 nov 2026, Ronde 53; was: "Op het lijstje
 *  staan 4 appels, 7 peren en 10 pruimen."). */
export function lijstZin(): string {
  const d = LIJST.regels.map((r) => `${gk(r.n, r.f)} keer ${r.f.een}`);
  return `Op het lijstje staat: ${d.slice(0, -1).join(", ")} en ${d.at(-1)}.`;
}

/** Reactie bij goed (draaiboek §3 A.1 (a): lof met het aantal en de soort). Elk rijtje heeft het aantal erin. */
export const TELREACTIE = (n: number, f: Fruit) => rij([`Klopt, er zijn er ${gk(n, f)}.`, `Ja, je telde ${gk(n, f)} ${f.naam}.`, `Het zijn ${gk(n, f)} ${f.naam}.`, `${gk(n, f)} ${f.naam}, precies.`, `Inderdaad, je telde tot ${gk(n, f)}.`], [4]);
export const TELREACTIE_ROBOT = 4;
export const TELREACTIE_TWEE = (n: number, a: Fruit, b: Fruit) => rij([`Klopt, ${gw(n)} samen.`, `Ja, ${a.naam} en ${b.naam} zijn samen ${gw(n)}.`, `Het zijn er ${gw(n)}.`, `${gw(n)} stuks fruit, precies.`, `Inderdaad, alles bij elkaar ${gw(n)}.`], [4]);
export const MAAKREACTIE = (n: number, f: Fruit) => rij([`Zo is het goed: ${gk(n, f)} ${f.naam}.`, `Precies, ${gk(n, f)} ${f.naam}.`, `Klopt, ${gk(n, f)} ${f.naam}.`, `Je zette ${gk(n, f)} ${f.naam} neer.`, `Inderdaad, er liggen nu ${gk(n, f)} ${f.naam}.`], [4]);
export const LIJSTREACTIE = rij(["Perfect, alle vakjes zijn vol.", "Het lijstje klopt helemaal.", "Alles staat goed. Elk vakje heeft fruit.", "Precies zoals op het lijstje.", "Inderdaad, alles past bij het lijstje.", "Alle vakjes zijn netjes gevuld."], [4]);

/* ---------- denkfouten (draaiboek Tellen §7; namen voor de voortgang) ---------- */

export const DENKFOUTEN = ["soort-een-te-veel", "soort-een-te-weinig", "een-soort-vergeten", "te-weinig-samen", "te-veel-gemaakt", "te-weinig-gemaakt", "nog-niets-gemaakt", "lijst-soort-mis", "onduidelijk"] as const;
export type Denkfoutnaam = (typeof DENKFOUTEN)[number];

/** Alle varianten bij 1 fout antwoord (18 nov 2026); de les kiest er steeds 1, nooit 2 keer achter elkaar dezelfde. */
export type Varianten = { eerste: string[]; hint: string[]; uitleg: string[]; weerEerste: string[]; weerUitleg: string[] };
/** Een regel van de fouttabel met zijn varianten. `eerste`, `hint`, `uitleg` en `weer` zijn 1 vaste variant (voor de fouttabel). */
export type FoutV = Fout & { v?: Varianten };
const metV = (basis: Omit<Fout, "eerste" | "hint" | "uitleg" | "weer">, nr: number, v: Varianten): FoutV => {
  const vast = (l: string[]) => l[nr % l.length] ?? "";
  return { ...basis, eerste: vast(v.eerste), hint: vast(v.hint), uitleg: vast(v.uitleg), weer: v.weerEerste.length ? [vast(v.weerEerste), vast(v.weerUitleg)].filter(Boolean) : [], v };
};

const SCHERM_SOORT = "knoppen even weg; het gekozen fruit blijft helder en heeft nummers, de rest wordt dof (het draaiboek: de gekozen soort blijft fel); stipjes blijven staan; Bliepo's scherm 1,5 s rood; met de hint komen de knoppen meteen terug (geen pijl)";

/** De hints bij "van welk fruit zie je er N?" (zonder het antwoord; de 3e zegt nog eens wat we zoeken, 14.32). */
const HINT_SOORT = (n: number) => ["Tel ook het andere fruit. Een stipje op het fruit helpt je.", "Tel elk fruit apart. Zet een stipje op wat je al geteld hebt.", `We zoeken het fruit waar je er ${gw(n)} van ziet. Tik op het fruit voor een stipje.`];
/** De uitleg na de 2e fout (uitleg, geen opdracht). */
/* 2 dec 2026 (S86: eerste zin + uitleg samen hooguit 3 zinnen): elke versie 1 zin (was: "Eerst het ene fruit, dan het andere. Zo sla je niets over." en "Elk fruit apart tellen helpt. Dan vergeet je er geen."). */
const UITLEG_SOORT = ["Als je elk fruit apart telt, weet je het zeker.", "Eerst het ene fruit, dan het andere: zo sla je niets over.", "Elk fruit apart tellen helpt, dan vergeet je er geen."];
const EERSTE_SOORT = (f: Fruit, c: number, n: number) => [`Bij de ${f.naam} tel ik er ${gk(c, f)}, niet ${gw(n)}.`, `Je koos de ${f.naam}. Ik tel er ${gk(c, f)}.`, `${f.naam[0].toUpperCase()}${f.naam.slice(1)}? Daar tel ik er ${gk(c, f)}.`, `Je koos de ${f.naam}. Dat zijn er ${gk(c, f)}.`, `Je tikte op de ${f.naam}. Daar liggen er ${gk(c, f)} van.`];
const WEER_SOORT_UITLEG = ["Elk fruit tel je apart, stuk voor stuk.", "We tellen elk fruit apart. Zo weten we het zeker."];

/**
 * Stap 5. Het draaiboek (§3 B.2): de tutor telt de gekozen soort hardop en zegt het goede antwoord niet. Bij ons: de
 * gekozen soort krijgt zijn nummers, Bliepo noemt het aantal (verklapt niets over het goede fruit; 15.17).
 */
export function soortFout(x: string, v: SoortVraag): FoutV {
  const f = FRUIT[x];
  const c = aantalVan(v.rooster.cellen, f);
  const verschil = c - v.n;
  const hint = HINT_SOORT(v.n);
  const eerste = EERSTE_SOORT(f, c, v.n);
  if (verschil === 1)
    return metV({ code: "soort-een-te-veel", soort: "soort-een-te-veel", denkfout: "koos een soort met 1 meer dan gevraagd (telde er 1 te veel)", scherm: SCHERM_SOORT }, v.nr, { eerste, hint, uitleg: UITLEG_SOORT, weerEerste: ["Van dat fruit liggen er weer net te veel.", "Weer net te veel, zie ik."], weerUitleg: WEER_SOORT_UITLEG });
  if (verschil === -1)
    return metV({ code: "soort-een-te-weinig", soort: "soort-een-te-weinig", denkfout: "koos een soort met 1 minder dan gevraagd (miste er 1)", scherm: SCHERM_SOORT }, v.nr, { eerste, hint, uitleg: UITLEG_SOORT, weerEerste: ["Van dat fruit liggen er weer net te weinig.", "Weer net te weinig, zie ik."], weerUitleg: WEER_SOORT_UITLEG });
  /* Denkfout niet duidelijk: geen reden verzonnen; een zin uit het vaste rijtje, de hint en de uitleg in varianten. */
  const ond = OND_FOUT(hint[v.nr % hint.length], UITLEG_SOORT[v.nr % UITLEG_SOORT.length]);
  return { ...ond, eerste: "", scherm: SCHERM_SOORT, v: { eerste: [], hint, uitleg: UITLEG_SOORT, weerEerste: [], weerUitleg: [] } };
}
export const foutenSoort = (v: SoortVraag): Record<string, FoutV> => Object.fromEntries(ALLE_FRUIT.filter((f) => f !== v.goed).map((f) => [f.soort, soortFout(f.soort, v)]));

/**
 * Stap 6: 2 soorten samen. Draaiboek §3 A.2: bij maar 1 soort geteld zegt de tutor alleen dat het meer is, niet welke soort
 * mist. De keuzes zijn 4 (alleen de pruimen), 6 (1 te weinig) en 7. Bij 6 zou de richting maar 1 keuze overlaten (7), dus
 * dan alleen "dichtbij" (15.17).
 */
export function tweeFout(x: string): FoutV {
  const c = Number(x);
  const schermTwee = "knoppen even weg; peren en pruimen blijven helder, de rest wordt dof; stipjes blijven staan; Bliepo's scherm 1,5 s rood; met de hint komen de knoppen terug";
  if (c === aantalVan(TWEE.rooster.cellen, TWEE.b) || c === aantalVan(TWEE.rooster.cellen, TWEE.a))
    return metV({ code: "een-soort-vergeten", soort: "een-soort-vergeten", denkfout: "telde maar 1 van de 2 soorten", scherm: schermTwee }, 0, {
      eerste: [`Je koos ${gw(c)}. Dat is nog niet genoeg.`, `${gw(c)}? Dat zijn er nog niet genoeg.`, `Je tikte op ${gw(c)}. Dat is nog te weinig.`],
      hint: ["Tel de peren en de pruimen. Ze tellen allebei mee.", "Tel eerst de peren en dan de pruimen. Ze horen er allebei bij."],
      /* 2 dec 2026 (S86): 1 zin (was: "Peren en pruimen horen allebei bij de vraag. Die tel je samen."). */
      uitleg: ["Peren en pruimen horen allebei bij de vraag: die tel je samen.", "De peren en de pruimen tellen allebei mee."],
      weerEerste: ["Je telde weer maar 1 van de 2.", "Dat is weer maar 1 van de 2."],
      weerUitleg: ["De peren en de pruimen tel je samen.", "De peren en de pruimen horen bij elkaar."],
    });
  if (c === TWEE.n - 1)
    return metV({ code: "te-weinig-samen", soort: "te-weinig-samen", denkfout: "telde er 1 te weinig (sloeg er 1 over)", scherm: "knoppen even weg; peren en pruimen blijven helder; Bliepo's scherm 1,5 s rood", noot: "richting niet genoemd: dan bleef er maar 1 keuze over" }, 0, {
      eerste: [`Je koos ${gw(c)}. Je zit er dichtbij.`, `${gw(c)}? Dat is heel dichtbij.`, `Bijna! ${gw(c)} is het net niet.`],
      hint: ["Tel nog eens, eerst de peren en dan de pruimen. Zet stipjes op wat je geteld hebt.", "Tel ze nog eens rustig. Een stipje op elk stuk fruit helpt je."],
      /* 2 dec 2026 (S86): zonder "We tellen ze rustig, stuk voor stuk." (meteen daarna komt "We tellen samen."). */
      uitleg: [`Je hebt er net ${gw(1)} overgeslagen.`, `Er ligt er nog ${gw(1)} meer.`],
      weerEerste: ["Je zit er weer dichtbij.", "Weer heel dichtbij."],
      weerUitleg: ["We tellen ze rustig, stuk voor stuk."],
    });
  return OND_FOUT("Tel de peren en de pruimen. Zet stipjes op wat je geteld hebt.", "De peren en pruimen tel je samen, stuk voor stuk.");
}
export const foutenTwee = (): Record<string, FoutV> => Object.fromEntries(TWEE.keuzes.filter((k) => k !== TWEE.n).map((k) => [String(k), tweeFout(String(k))]));

/** Stap 8: zelf maken. Draaiboek §3 C: te veel = "tik er een om hem uit te zetten". */
export function maakFout(c: number): FoutV {
  const f = MAAK.f;
  const schermMaak = "kop en fruit blijven staan; Bliepo's scherm 1,5 s rood; vinkje en handje even uit";
  if (c === 0)
    return metV({ code: "nog-niets-gemaakt", soort: "nog-niets-gemaakt", denkfout: "nog geen fruit gezet", scherm: "kop blijft staan; Bliepo's scherm 1,5 s rood; vinkje en handje even uit" }, 0, {
      eerste: ["Er ligt nog geen peer in de vakjes.", "Ik zie nog geen peer in de vakjes."],
      hint: ["Tik op een leeg vakje voor een peer.", "Tik op een leeg vakje. Dan komt er een peer."],
      uitleg: ["Elk vakje dat je aantikt, krijgt een peer.", "In elk vakje dat je aantikt, komt een peer."],
      weerEerste: ["Er ligt nog steeds geen peer in de vakjes.", "Ik zie nog steeds geen peer."],
      weerUitleg: ["Elk vakje dat je aantikt, krijgt een peer.", "In elk vakje dat je aantikt, komt een peer."],
    });
  if (c > MAAK.n)
    return metV({ code: "te-veel-gemaakt", soort: "te-veel-gemaakt", denkfout: "maakte er te veel", scherm: schermMaak }, 0, {
      eerste: [`Je zette ${stuks(c, f)} neer. Dat zijn er te veel.`, `Ik tel ${stuks(c, f)}. Dat zijn er te veel.`, `Er liggen nu ${stuks(c, f)}. Zo veel hoeven er niet.`, ...(c >= MAAK.n + 2 ? [`Je zette ${stuks(c, f)} neer. Dat zijn er een paar meer dan nodig.`] : [])],
      hint: ["Tik op een peer om hem weer weg te halen.", "Tik op een peer. Dan gaat hij weer weg."],
      /* 2 dec 2026 (S86): 1 zin per versie (was: "Een stuk fruit dat je weer aantikt, gaat weg. Het getal in de opdracht zegt
         hoeveel er komen." en "Het getal in de opdracht zegt hoeveel peren er komen. Een peer die je aantikt, gaat weer weg."). */
      uitleg: ["Een stuk fruit dat je weer aantikt, gaat weg.", "Het getal in de opdracht zegt hoeveel peren er komen."],
      weerEerste: ["Je zette er weer te veel neer.", "Het zijn er weer te veel."],
      weerUitleg: ["Een peer die je weer aantikt, gaat weg.", "Een peer gaat weg als je hem aantikt."],
    });
  return metV({ code: "te-weinig-gemaakt", soort: "te-weinig-gemaakt", denkfout: "maakte er te weinig", scherm: schermMaak }, 0, {
    eerste: [`Je zette ${stuks(c, f)} neer. Dat zijn er nog niet genoeg.`, `Ik tel ${stuks(c, f)}. Dat zijn er nog niet genoeg.`, `Er liggen nu ${stuks(c, f)}. Er moeten er meer komen.`],
    hint: ["Tik op een leeg vakje. Dan komt er een peer bij.", "Tik nog op een leeg vakje voor een peer erbij."],
    /* 2 dec 2026 (S86): 1 zin (was: "In de opdracht staat hoeveel er komen. Zoveel vakjes tik je aan."). */
    uitleg: ["In de opdracht staat hoeveel vakjes je aantikt.", "Het getal in de opdracht zegt hoeveel peren er komen."],
    weerEerste: ["Je zette er weer te weinig neer.", "Het zijn er weer te weinig."],
    weerUitleg: ["Een leeg vakje dat je aantikt, krijgt een peer.", "In een leeg vakje dat je aantikt, komt een peer."],
  });
}
export const foutenMaak = (): Record<string, FoutV> => Object.fromEntries([0, 1, 2, 3, 5, 6, 7, 21].map((c) => [String(c), maakFout(c)]));

/** Na het lijstje voorlezen (hint 1e fout) zegt Bliepo wat het kind doet (F16, 15.37; 18 nov 2026: de hint was alleen het lijstje). */
const LIJST_HINT = ["Zet in elk vakje het goede fruit.", "Kies een soort fruit en tik op de vakjes."];

/**
 * Stap 9: het lijstje. Draaiboek §3 D: de tutor noemt welke soort klopt en welke nog niet; de 2e keer andere woorden; de
 * 3e keer het precieze aantal (bij ons is dat de 2e fout: 2 pogingen, 15.11). `tel` = hoeveel van elke soort er staan.
 */
export function lijstFout(tel: number[]): FoutV {
  const regels = LIJST.regels;
  const mis = regels.filter((r, i) => tel[i] !== r.n);
  const goed = regels.filter((r, i) => tel[i] === r.n);
  const naam = (f: Fruit) => `de ${f.naam}`;
  const groot = (z: string) => `${z[0].toUpperCase()}${z.slice(1)}`;
  let eerste: string[];
  /* 2 dec 2026 (S86: eerste zin + uitleg samen hooguit 3 zinnen): elke versie 1 zin. Was: "Het fruit klopt nog niet met het
     lijstje. Kijk er nog eens naar.", "De appels kloppen. Kijk nu naar de peren.", "De appels kloppen al. Nu nog de peren." */
  if (goed.length === 0) eerste = ["Het fruit klopt nog niet met het lijstje.", "In de vakjes ligt nog niet wat op het lijstje staat."];
  else if (mis.length === 1) eerste = [`De ${goed.map((r) => r.f.naam).join(" en de ")} kloppen, kijk nu naar ${naam(mis[0].f)}.`, `De ${goed.map((r) => r.f.naam).join(" en de ")} kloppen al, nu nog ${naam(mis[0].f)}.`];
  else eerste = [`${groot(naam(goed[0].f))} kloppen, kijk naar ${mis.map((r) => naam(r.f)).join(" en ")}.`, `${groot(naam(goed[0].f))} kloppen al, nu nog ${mis.map((r) => naam(r.f)).join(" en ")}.`];
  /* S51 (keurder B, 1 dec 2026): 2 soorten precies omgewisseld (bijvoorbeeld 7 appels en 4 peren): zeg dat het andersom is en wat er hoort. */
  if (mis.length === 2) {
    const [i, j] = regels.map((r, k) => (tel[k] !== r.n ? k : -1)).filter((k) => k >= 0);
    if (tel[i] === regels[j].n && tel[j] === regels[i].n) {
      const A = regels[i], B = regels[j];
      /* Wat er hoort, zegt de hint erna ("Op het lijstje staat: 4 keer appel, …"); daarom hier geen getallen (S15/S16). */
      eerste = [`Bij ${naam(A.f)} en ${naam(B.f)} is het net andersom.`, `Je hebt ${naam(A.f)} en ${naam(B.f)} omgewisseld.`];
    }
  }
  const eerstMis = regels.findIndex((r, i) => tel[i] !== r.n);
  const m = regels[eerstMis];
  const ikTel = tel[eerstMis] > 0 ? `Ik tel ${stuks(tel[eerstMis], m.f)}.` : `Ik tel nog geen ${m.f.naam}.`;
  const uitleg = [`${ikTel} Op het lijstje staan er ${gk(m.n, m.f)}.`, `${ikTel} Het moeten er ${gk(m.n, m.f)} zijn.`];
  return metV({ code: "lijst-soort-mis", soort: "lijst-soort-mis", denkfout: "bij het lijstje klopt minstens 1 soort niet", scherm: "kop (het lijstje) en de vakjes blijven staan; vinkje even uit; Bliepo's scherm 1,5 s rood; na de zin komt het lijstje nog eens, dan is het vinkje weer aan (geen pijl)" }, 0, { eerste, hint: LIJST_HINT.map((o) => `${lijstZin()} ${o}`), uitleg, weerEerste: uitleg, weerUitleg: [] });
}

/** De goede stand van het lijstje: soort per vakje (alle vakjes vol). */
export const LIJST_OPLOSSING: ExtraCel[] = LIJST.regels.flatMap((r) => Array.from({ length: r.n }, () => r.f.soort));
