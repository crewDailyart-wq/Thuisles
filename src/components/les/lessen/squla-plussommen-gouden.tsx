/**
 * DE GOUDEN LES PLUSSOMMEN (9 november 2026; BOUWREGELS hoofdstuk 15, 15.22, 15.25; LESRECEPT.md).
 *
 *   squla-plus-bakkerij-1-gouden — een NIEUWE versie naast squla-plus-bakkerij-1 "Plussommen in de bakkerij"
 *   (BOUWREGELS 15.8). De oude les (squla-plussommen.tsx) blijft precies zoals hij is; pas na akkoord van Sara vervangt
 *   deze versie de oude voor kinderen.
 *
 * Inhoud (15.22 punt 1): die van squla-plus-bakkerij-1. Dezelfde 16 vragen in dezelfde volgorde, dezelfde getallen (tot
 * 10), dezelfde keuzes (ook de foute, zoals 0 en 1) en hetzelfde lekkers, dezelfde toonbank en hetzelfde verbinden.
 *
 * Skelet (15.22 punt 3): het draaiboek Plussommen (Adding below 10, SYNTHESIS-ANALYSE/DRAAIBOEKEN-NIEUW/plussommen.md):
 *   stap 1  openen: geen startvraag en geen proef (§0); Bliepo groet en zegt wat we gaan doen (1 stuk), vanzelf door;
 *   totaal  (§3 D, de verhaaltjes en de toonbank): de vraag met de keuzes tegelijk;
 *     - goed in 1 keer: scherm 1 s groen, lof + de som in kleur ("1 + 4 = 5"), vanzelf door;
 *     - 1e fout: scherm 1,5 s rood, geen fout-geluidje; Bliepo zegt wat de keuze is en in welke richting het goede
 *       antwoord ligt (als dat niets verklapt; vanzelf door), daarna dezelfde keuzes terug met de hint (geen pijl);
 *     - 2e fout: korte uitleg, dan SAMEN verder tellen (de hulproute §3 C.5: het kind doet elke stap zelf): het kind
 *       tikt elk stuk lekkers van het 2e groepje (bij de toonbank: elke blauwe stip) en Bliepo telt mee; door (15.11);
 *       vangnet: 20 s geen tik = Bliepo telt de rest zelf ("Kijk, ik tel de rest. …", geen "Ja");
 *     - goed na een fout: alleen een korte bevestiging met de som (§3 D.3);
 *   som     (§3 E, "welke som hoort erbij?"): idem; na de 2e fout wijst Bliepo de 2 groepjes aan ("erbij is plus") en
 *     tikt het kind de goede som (zoals de hulproute: alleen de goede is er nog);
 *   verbinden: EIGEN INVULLING, NIET VAN SYNTHESIS (15.22 punt 5): zelfde skelet; een opdracht, dus na ± 6 s stilte het
 *     hulphandje (15.19); nakijken pas na rust (0,7 s na de laatste lijn);
 *   heel snel: Bliepo zegt niets (§3 D.6); lang wachten bij een keuzevraag: niets (§4);
 *   stap 13 einde: een slotzin, de kaart, een eindzin uit het rijtje en "Tik op de kaart."
 *   Wat Synthesis verder heeft (tegels herkennen, aanvullen tot 5, 7 en 10, typen, omwisselen) zit er NIET in: de
 *   Squla-les heeft die vragen niet (KEUZES-VOOR-SARA.md, Ronde 22).
 *
 * De verder-pijl (15.27, omgezet op 11 november 2026, KEUZES-VOOR-SARA.md Ronde 30): Bliepo praat door; na elk stuk
 * tekst gaat de les ±0,7 s na de stem vanzelf verder (`zegDoor`). De pijl staat rechts onder de tekst als snelkoppeling.
 * Bij vragen en opdrachten (samen tellen, verbinden) staat er geen pijl. Bliepo praat zijn zinnen helemaal uit en elk woord
 * licht op als hij het zegt (stemHeelUitpraten, woordenMeeMetStem). Het hele vlak staat iets kleiner vanaf links (vaste
 * zones, 15.30; squla-plussommen-gouden-vlak.tsx).
 *
 * Elke fout wordt met zijn denkfout vastgelegd en elke vraag met zijn uitkomst (goed in 1 keer, goed na een fout, samen
 * gedaan) in de tabel les_uitkomsten (bewaarUitkomst; zonder gekozen kind gebeurt er niets); mislukt dat, dan gaat de les
 * gewoon door.
 */

import { WAS_NAKIJKEN } from "./squla-klok-gouden-zinnen";
import { inStukken } from "./hooguit-3-zinnen";
import type { Lesdraaiboek, Lesgids } from "../soort";
import { type Kaart, type Lijn, type PlusBeeld } from "../vlakken/squla-plussommen-vlak";
import { GoudenPlusVlak, lekkersPlekken, stipPlek, verbindPlek, type GoudenPlusProps, type Punt } from "../vlakken/squla-plussommen-gouden-vlak";
import { KLEURHEX } from "../vlakken/squla-getalring";
import { VOORWERPEN_TOONBANK } from "../vlakken/squla-plussommen-tekenen";
import { zegTelwoord, zetTestAntwoord } from "./squla-hulp";
import { speelLesgeluid } from "@/lib/lesgeluiden";
import { bliepoScherm } from "@/lib/bliepo-scherm";
import { bewaarUitkomst } from "@/app/lesuitkomstacties";
import { percentageGoed } from "@/lib/les-kleuren";
import { EIND_TIK_KAART, eindzin } from "../eindzinnen";
import {
  BEVESTIG,
  BLAUW,
  LOF,
  LOF_KIJK_INDEX,
  MOMENT,
  NAAM_GROET,
  NAAM_LOF,
  ONDUIDELIJK,
  ONDUIDELIJK_NOG_1_KEER,
  ORANJE,
  OVERGANG,
  PLUSREACTIE,
  PLUSREACTIE_JA,
  PLUSREACTIE_ROBOT,
  VERBINDREACTIE,
  VERBINDREACTIE_JA,
  VRAGEN,
  WISSELWOORDEN,
  ZIN,
  foutenVan,
  g,
  kiesFoutZinnen,
  kleurenVan,
  metNaam,
  somTekst,
  verbindFout,
  verbindKaal,
  type Toonbank,
  type Fout,
  type Rijtje,
  type Somkeuze,
  type Verbind,
  type Verhaal,
} from "./squla-plussommen-gouden-zinnen";
import { maakKiezer } from "./nooit-dubbel";
import { alleenBijKeuze } from "./squla-klok-gouden-zinnen";

const LES_ID = "squla-plus-bakkerij-1-gouden";

/* ---------- tempo (draaiboek Plussommen §5) ---------- */

/** Reactie na een tik (6.10a: 0,2 tot 0,4 s; draaiboek: stem 0,0–0,5 s na de tik). */
const DENK_MS = 250;
/** Bij een opdracht: na zoveel stilte vanzelf het hulphandje (15.19: ± 6 s; draaiboek §4: 4,8–8,4 s). */
const AANWIJZING_MS = 6000;
/** Verbinden: zoveel rust na de laatste lijn voor het nakijken (geleerd bij Splitsen: nakijken pas na rust). */
const RUST_MS = 700;
/** De keuzes groot in het midden onder het lekkers (zoals de oude les, herstel 7 november). Sinds 20 nov 2026 niet meer gebruikt: de keuzes staan rechts onder Bliepo's zin (15.32). */
const MIDDEN_KEUZES = 578;
/** Zo lang na het einde van de stem komt het volgende stuk (zeg() wacht zelf al 0,3 s; samen ±0,7 s; 15.27). */
const DOOR_NA_MS = 400;
/** Vangnet bij samen tellen (LESRECEPT, geleerd bij Meer-minder): na zoveel stilte telt Bliepo de rest zelf. */
const VANGNET_MS = 20000;

/* ---------- staat per les ---------- */

type Uitkomst = "goed" | "naFout" | "samen";
type Staat = {
  vorige: Map<Rijtje | string, number>;
  recent: Map<Rijtje | string, number[]>;
  zinNr: number;
  robotNr: number;
  namen: number;
  naamKeer: number;
  naamVraag: number;
  opRij: number;
  momenten: Set<string>;
  haak: number;
  toonbankUitgelegd: boolean;
  verbindKeer: number;
  goed: number;
  fout: number;
  vraag: number;
  laatste: boolean;
  eerste: Map<string, Uitkomst>;
  vraagFouten: Map<string, string[]>;
  /** Alle denkfouten van deze speelbeurt (voor het resultaat van de kaart op het eindscherm, 15.55). */
  alleDenkfouten: string[];
  log: unknown[];
  robotReactie: boolean;
  nakijk: number;
  /** S89: staan er nu 2 groepjes lekkers in beeld (dan licht op wat Bliepo met hier/daar noemt). */
  groepen: boolean;
};
const STAAT = new WeakMap<Lesgids, Staat>();
const st = (l: Lesgids): Staat => {
  let s = STAAT.get(l);
  if (!s)
    STAAT.set(
      l,
      (s = { vorige: new Map(), recent: new Map(), zinNr: 0, robotNr: -99, namen: 0, naamKeer: 0, naamVraag: -99, opRij: 0, momenten: new Set(), haak: 0, toonbankUitgelegd: false, verbindKeer: 0, goed: 0, fout: 0, vraag: 0, laatste: false, eerste: new Map(), vraagFouten: new Map(), alleDenkfouten: [...(l.hervat?.denkfouten ?? [])], log: [], robotReactie: false, nakijk: 0, groepen: false }),
    );
  return s;
};

const zet = (l: Lesgids, p: Partial<GoudenPlusProps>) => l.pasVlakAan<GoudenPlusProps>(p);

/**
 * NOOIT 2 KEER HETZELFDE (Sara, 18 november 2026): alle zinnen in varianten (ZIN en de fouttabel) kiest de les met de
 * gedeelde kiezer (nooit-dubbel.ts). Nooit dezelfde zin 2 keer achter elkaar, ook niet over vragen heen (en ook niet als
 * je de les nog een keer speelt: de kiezer leeft zolang de pagina open is). "Je koos 4." en "Je koos 6." tellen als
 * dezelfde zin, net als "Tik op elk taartje daar." en "Tik op elke cupcake daar.".
 */
const KIEZER = maakKiezer({ wissel: WISSELWOORDEN });
const variant = (sleutel: string, zinnen: readonly string[], mag?: (z: string) => boolean) => KIEZER.kies(sleutel, zinnen, mag);
const LEEG: Partial<GoudenPlusProps> = { sommen: [], actief: false, gekozen: [], uit: [], goedIds: [], lijnen: [], licht: [], lichtZacht: [], rek: null, tel: null, hand: null, vinkjes: [] };

/** Zinnen van Bliepo, met {naam} ingevuld (hooguit 2 keer per les; daarna valt de naam netjes weg). */
const zeg = (l: Lesgids, ...zinnen: string[]) =>
  l.zeg(
    ...zinnen.map((z) => {
      if (!z.includes("{naam}")) return z;
      const s = st(l);
      s.namen++;
      return metNaam(z, s.namen <= 2 ? l.naam : "");
    }),
  );

/** Een klein logboek voor de eigen test (window.__gouden). Verandert niets aan de les. */
function log(l: Lesgids, wat: string, extra: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const s = st(l);
  s.log.push({ t: Math.round(performance.now()), wat, ...extra });
  (window as unknown as { __gouden?: unknown[] }).__gouden = s.log;
}

/** Voor de eigen test: wat de les nu vraagt (window.__phaser.plusTaak). Verandert niets aan de les. */
function haak(l: Lesgids, info: Record<string, unknown> | null) {
  if (typeof window === "undefined") return;
  const s = st(l);
  window.__phaser = { ...window.__phaser, plusTaak: info ? { ...info, n: ++s.haak, v: s.vraag } : null } as typeof window.__phaser;
}

/* ---------- denkfouten en uitkomsten bewaren (zoals de andere gouden lessen) ---------- */

function legDenkfoutVast(l: Lesgids, d: { vraag: string; antwoord: string; denkfout: string; poging: number }) {
  const s = st(l);
  s.vraagFouten.set(d.vraag, [...(s.vraagFouten.get(d.vraag) ?? []), d.denkfout]);
  if (typeof window === "undefined") return;
  const w = window as unknown as { __denkfouten?: unknown[] };
  (w.__denkfouten ??= []).push({ les: LES_ID, tijd: new Date().toISOString(), ...d });
}

/* Voortgangsbalk (BOUWREGELS 15.54): zoveel vragen heeft een normale route; vragen die alleen na een fout terugkomen
   tellen niet mee (Math.min). Na elke afgeronde vraag een stukje verder; nooit terug (het lesscherm negeert een lagere waarde). */
const balkTotaal = (): number => VRAGEN.length;

function noteer(l: Lesgids, vraag: string, uit: Uitkomst): Uitkomst {
  const s = st(l);
  const nieuweVraag = !s.eerste.has(vraag);
  if (nieuweVraag) s.eerste.set(vraag, uit);
  l.voortgang?.(Math.min(1, s.eerste.size / balkTotaal()));
  const fouten = s.vraagFouten.get(vraag) ?? [];
  s.vraagFouten.delete(vraag);
  s.alleDenkfouten.push(...fouten);
  /* Verdergaan waar je was (15.53): na elke vraag onthouden waar het kind is. */
  l.stap?.(hervatId(vraag), uit, fouten);
  if (typeof window === "undefined") return uit;
  const naam = { goed: "goed in één keer", naFout: "goed na een fout", samen: "samen gedaan" } as const;
  /* Een sleutel per vraag is maar 1 keer te verdienen, ook bij opnieuw spelen (15.52, 15.55; zoals noteer in
     squla-extra-basis.ts): zegt de server "al verdiend", dan vliegt er geen sleutel; weet hij niets, dan wel. */
  const eerstKeer = uit === "goed" && nieuweVraag;
  try {
    void bewaarUitkomst({ lesId: LES_ID, vraagId: vraag, uitkomst: naam[uit], denkfouten: uit === "goed" ? [] : fouten, pogingen: uit === "goed" ? 1 : 2 })
      .then((r) => {
        if (eerstKeer && !(r.ok && r.nieuweSleutel === false)) l.sleutel?.();
      })
      .catch(() => {
        if (eerstKeer) l.sleutel?.();
      });
  } catch {
    /* bewaren mislukt: de les gaat gewoon door */
  }
  const w = window as unknown as { __uitkomsten?: unknown[] };
  (w.__uitkomsten ??= []).push({ les: LES_ID, vraag, uitkomst: { goed: "goed-in-een-keer", naFout: "goed-na-fout", samen: "samen-gedaan" }[uit], teltVoorBeheersing: uit === "goed", denkfouten: fouten, tijd: new Date().toISOString() });
  return uit;
}

/** De stand bewaart alleen letters, cijfers en _.:- (hervatstand.ts); "+" in de vraag-id wordt daarom "_". Alleen voor de stand. */
const hervatId = (vraag: string) => vraag.replace(/[^A-Za-z0-9_.:-]/g, "_");

/**
 * Verdergaan waar je was (15.53; zoals klaarAl in squla-extra-basis.ts): is deze vraag al gemaakt vóór het kind wegging, dan
 * telt het antwoord van toen (resultaat en voortgangsbalk) en slaat de les de vraag over. Geeft de uitkomst van toen, of null.
 */
function klaarAl(l: Lesgids, vraag: string): Uitkomst | null {
  const al = l.hervat?.antwoorden.find((a) => a[0] === hervatId(vraag))?.[1];
  if (!al) return null;
  const s = st(l);
  if (!s.eerste.has(vraag)) s.eerste.set(vraag, al);
  l.voortgang?.(Math.min(1, s.eerste.size / balkTotaal()));
  return al;
}

/** "Volgende keer gaat het nog beter" alleen als de helft of meer niet in 1 keer goed was (15.13 punt 3). */
function veelFouten(l: Lesgids): boolean {
  const alle = [...st(l).eerste.values()];
  return alle.length > 0 && alle.filter((x) => x !== "goed").length * 2 >= alle.length;
}

/* ---------- het vaste rijtje (zelfde regels als de gouden lessen klok, Tellen en Splitsen) ---------- */

/* De zinnen die vroeger "nagekeken" zeiden (19 nov 2026: het woord is weg; zie WAS_NAKIJKEN). */
const NAKIJK = WAS_NAKIJKEN;
const woord = (z: string) => z.split(/[\s,:!.]/)[0].toLowerCase();

/* Ronde 45: de reactie met het aantal heeft per vraag een nieuw rijtje; met een vaste sleutel ("reactie") onthoudt de les de
   vorige zin over alle vragen, dus nooit 2 keer achter elkaar dezelfde zin met een ander getal. */
function kies(l: Lesgids, r: Rijtje, zonder: number[] = [], sleutel: Rijtje | string = r): string {
  const s = st(l);
  s.zinNr++;
  const vorige = s.vorige.get(sleutel) ?? -1;
  /* Niet alleen niet 2 keer achter elkaar: ook geen zin die er net nog was (test 9 nov: dezelfde robotzin 2 keer in 1 les). */
  const recent = (s.recent.get(sleutel) ?? []).slice(-(r.eenmaal ? r.zinnen.length : Math.max(1, Math.min(8, r.zinnen.length - 3))));
  const robotMag = s.zinNr - s.robotNr > 6;
  /* "Nakijken" hooguit 2 keer per les, in lof, momenten en reacties samen (geleerd bij Splitsen). */
  const nakijkOp = s.nakijk >= 2;
  const mag = r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !recent.includes(i) && !zonder.includes(i) && (robotMag || !r.robot.includes(i)) && !(nakijkOp && NAKIJK.test(r.zinnen[i])));
  const keuze = mag.length ? mag : r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !zonder.includes(i));
  const i = keuze[Math.floor(Math.random() * keuze.length)] ?? 0;
  s.vorige.set(sleutel, i);
  s.recent.set(sleutel, [...(s.recent.get(sleutel) ?? []), i]);
  if (r.robot.includes(i)) s.robotNr = s.zinNr;
  if (NAKIJK.test(r.zinnen[i])) s.nakijk++;
  return r.zinnen[i];
}

/** Lof bij goed in 1 keer: een speciaal moment, soms de naam, anders een lofzin; daarna de som (draaiboek §3 D.1). */
function lofZinnen(l: Lesgids, reactie: Rijtje, jaIndex: number[], robotIndex: number | null, eerste: boolean): string[] {
  const s = st(l);
  s.opRij++;
  const moment = (naam: keyof typeof MOMENT, nu: boolean) => {
    /* LOFZINNEN.md: "meerdere goed achter elkaar" hooguit 2 keer per les (na 3, 5 of 7), de andere momenten 1 keer. */
    const sleutel = naam === "drieOpRij" && s.momenten.has("drieOpRij") ? "drieOpRij2" : naam;
    if (!nu || s.momenten.has(sleutel)) return null;
    s.momenten.add(sleutel);
    return kies(l, MOMENT[naam]);
  };
  let lof = moment("laatste", s.laatste) ?? moment("eerste", eerste) ?? moment("drieOpRij", s.opRij === 3 || s.opRij === 5 || s.opRij === 7);
  if (!lof && s.naamKeer < 2 && s.namen < 2 && s.vraag - s.naamVraag >= 4 && s.opRij >= 2 && l.naam) {
    s.naamKeer++;
    s.naamVraag = s.vraag;
    lof = kies(l, NAAM_LOF);
  }
  /* "Dat heb je goed gezien" alleen bij kijkvragen (dit zijn rekenvragen). */
  lof ??= kies(l, LOF, [LOF_KIJK_INDEX, ...alleenBijKeuze(l, LOF)]);
  /* Lof en reactie beginnen niet met hetzelfde woord, en nooit 2 keer "Ja" (ook "ja" midden in de lofzin telt). */
  const zonder = reactie.zinnen.map((_, i) => i).filter((i) => woord(reactie.zinnen[i]) === woord(lof));
  if (/\bja\b/i.test(lof)) zonder.push(...jaIndex);
  /* Een robotreactie hooguit 1 keer per les. */
  if (s.robotReactie && robotIndex !== null) zonder.push(robotIndex);
  const r = kies(l, reactie, zonder, "reactie");
  if (robotIndex !== null && r === reactie.zinnen[robotIndex]) s.robotReactie = true;
  return [lof, r];
}
const bevestig = (l: Lesgids) => {
  st(l).opRij = 0;
  return kies(l, BEVESTIG, alleenBijKeuze(l, BEVESTIG));
};

function schud<T>(lijst: T[]): T[] {
  const a = [...lijst];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- DE VERDER-PIJL (15.27, zoals de andere gouden lessen; omgezet 11 november 2026) ---------- */

/**
 * S89 (Sara, 2 dec 2026): noemt Bliepo "hier" of "daar" (of allebei), dan licht precies dat groepje op, alleen zolang hij
 * het zegt. Elke zin zonder die woorden: niets licht op. Geldt voor elke zin, ook in de leesstand, de hint, de uitleg en
 * het samen tellen. "Hier komen er bij" en "Hier zie je" wijzen niets aan en tellen niet mee.
 */
function lichtVan(zin: string): number[] {
  const t = zin.replace(/\{([^}:]+):[a-zA-Z]+\}/g, "$1");
  const hier = /\bhier\b(?! (komen|gaat|zie|kun|is het|moet|mag))/i.test(t);
  const daar = /\bdaar\b/i.test(t);
  return hier && daar ? [0, 1] : hier ? [0] : daar ? [1] : [];
}

/** Bliepo zegt een stuk tekst; de les gaat ±0,7 s na de stem vanzelf door. De pijl staat erbij; een tik = meteen door. */
async function zegDoor(l: Lesgids, ...zinnen: string[]): Promise<boolean> {
  zinnen = zinnen.filter(Boolean);
  if (!zinnen.length) return false;
  /* S86 (Sara, 2 dec 2026, zoals Synthesis en Splitsen): hooguit 3 zinnen op 1 scherm. Is het stuk langer, dan eerst de
     eerste zin (wat het kind deed) en daarna de rest, steeds hooguit 3 zinnen. De zinnen zelf blijven hetzelfde. */
  /* S89: zinnen met een ander groepje (hier / daar / allebei / niets) zijn elk een eigen stuk, zodat het licht per zin klopt. */
  if (st(l).groepen && zinnen.length > 1) {
    const k = zinnen.map((z) => lichtVan(z).join());
    if (new Set(k).size > 1) {
      const delen: string[][] = [];
      zinnen.forEach((z, i) => (i > 0 && k[i] === k[i - 1] ? delen[delen.length - 1].push(z) : delen.push([z])));
      let tik = false;
      for (const d of delen) tik = (await zegDoor(l, ...d)) || tik;
      return tik;
    }
  }
  const stukken = inStukken(zinnen);
  if (stukken.length > 1) {
    let tik = false;
    for (const s of stukken) tik = (await zegDoor(l, ...s)) || tik;
    return tik;
  }
  log(l, "pijl-door", { zin: zinnen.join(" ") });
  const p = l.verder();
  const metLicht = st(l).groepen;
  if (metLicht) zet(l, { licht: lichtVan(zinnen.join(" ")), lichtZacht: [] });
  const z = zeg(l, ...zinnen);
  z.catch(() => {});
  const wie = await Promise.race([z.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
  if (metLicht) zet(l, { licht: [] });
  if (wie === "getikt") {
    log(l, "pijl-getikt");
    return true;
  }
  log(l, "zin-klaar");
  const tik = await Promise.race([l.wacht(DOOR_NA_MS).then(() => false), p.then(() => true)]);
  if (tik) log(l, "pijl-getikt");
  return tik;
  /* De pijl blijft staan tot er een vraag, opdracht of de eindkaart komt (ontwerp Sara 10 nov: niet aan/uit tussen stukken). */
}

/** De zin bij een opdracht: geen pijl (15.27); de les wacht daarna op de opdracht. Een tik tijdens de zin telt al. */
async function zegOpdracht(l: Lesgids, zinnen: string[], gedaan: Promise<unknown>) {
  log(l, "opdrachtzin", { zin: zinnen.join(" ") });
  l.verderWeg?.();
  /* 1 uiting: doet het kind de opdracht al tijdens de 1e zin, dan begint Bliepo niet alsnog aan de 2e. */
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  await Promise.race([z.then(() => log(l, "vraag-klaar")), gedaan]);
}

/** De keuzeknoppen tegelijk met de zinnen (de vraag, of bij de 2e poging de hint). Een tik tijdens de zin telt. */
async function vraagMetKnoppen(l: Lesgids, opties: string[], zinnen: string[], verhaal: string[] | null = null): Promise<string> {
  /* Rechts onder Bliepo's zin (besluit Sara, 20 nov 2026, KEUZES-VOOR-SARA Ronde 53 punt 3; BOUWREGELS 15.32): niet meer
     `midden: MIDDEN_KEUZES` (groot in het midden onder het lekkers, herstel 7 november). */
  const p = l.kies(opties, { direct: true, weetniet: false });
  log(l, "vraag", { zin: zinnen.join(" "), opties });
  /* De vraag is 1 uiting (LESRECEPT, geleerd bij Meer-minder): tikt het kind al tijdens de 1e zin, dan begint Bliepo niet alsnog aan de 2e. */
  /* S86: na het verhaal komt de vraag eronder op hetzelfde scherm (het verhaal blijft staan, het wordt niet opnieuw gezegd). */
  /* S89: de vraag of hint noemt hier/daar: dan licht dat groepje op zolang hij het zegt (en niet langer). */
  const metLicht = st(l).groepen;
  const lichten = zinnen.map((x) => lichtVan(x).join());
  const wisselt = metLicht && zinnen.length > 1 && new Set(lichten).size > 1;
  if (metLicht && !wisselt) zet(l, { licht: lichtVan(zinnen.join(" ")), lichtZacht: [] });
  /* Noemt de vraag eerst "hier" en dan "daar" (Hoeveel koekjes zijn er hier? En hoeveel daar?), dan licht eerst het ene en
     daarna het andere groepje op: elke zin apart, de vorige blijft erboven staan. */
  const z: Promise<void> = wisselt
    ? (async () => {
        let eerder: string[] = [...(verhaal ?? [])];
        for (const zin of zinnen) {
          zet(l, { licht: lichtVan(zin), lichtZacht: [] });
          await (eerder.length && l.zegBijOpdracht ? l.zegBijOpdracht(eerder, zin) : zeg(l, zin));
          eerder = [...eerder, zin];
        }
      })()
    : verhaal?.length && l.zegBijOpdracht ? l.zegBijOpdracht(verhaal, zinnen.join(" ")) : zeg(l, zinnen.join(" "));
  z.catch(() => {});
  if (metLicht) void z.then(() => zet(l, { licht: [] }), () => {});
  const eerst = await Promise.race([z.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
  if (metLicht) zet(l, { licht: [] });
  const klaar = eerst === "gezegd" ? performance.now() : null;
  if (klaar) log(l, "vraag-klaar");
  const x = (await p) ?? "";
  log(l, "tik", { x, naVraag: klaar ? Math.round(performance.now() - klaar) : -1 });
  return x;
}

/**
 * Wat Bliepo zegt bij een fout, uit de fouttabel. Elke zin heeft varianten (18 november 2026); de kiezer neemt nooit 2
 * keer achter elkaar dezelfde, ook niet over vragen heen (kiesFoutZinnen in squla-plussommen-gouden-zinnen.ts: 1e keer
 * eerste zin + hint; 2e keer eerste zin + uitleg, of "weer" bij dezelfde denkfout, of "Je koos weer …").
 */
function foutZinnen(l: Lesgids, f: Fout, poging: 1 | 2, eerder: Fout | null, o: { zelfdeX: boolean; weerGekozen: string[]; eersteZin: string; kaal?: string[] }): string[] {
  return kiesFoutZinnen(KIEZER, f, { poging, eerder, ...o, onduidelijk: () => kies(l, ONDUIDELIJK, poging === 2 ? [ONDUIDELIJK_NOG_1_KEER] : []) });
}

/** Rood scherm, schudden, denkfout bewaren (BOUWREGELS 5.3, 15.9). */
function foutMoment(l: Lesgids, vraag: string, antwoord: string, f: Fout, poging: number) {
  const s = st(l);
  bliepoScherm("fout");
  zet(l, { fout: ++s.fout, hand: null });
  s.opRij = 0;
  legDenkfoutVast(l, { vraag, antwoord, denkfout: f.code, poging });
}

/** Groen scherm en de lichtgolf (5.3, 7.6). */
function goedMoment(l: Lesgids, extra: Partial<GoudenPlusProps> = {}) {
  const s = st(l);
  speelLesgeluid("goed");
  bliepoScherm("goed");
  zet(l, { goed: ++s.goed, licht: [], lichtZacht: [], hand: null, actief: false, ...extra });
}

/* ---------- het beeld ---------- */

/** Een nieuw beeld (Bliepo tovert het tevoorschijn); de zin van de vorige vraag gaat weg (geleerd bij Tellen). */
function toonBeeld(l: Lesgids, beeld: PlusBeeld, geluid = true) {
  st(l).groepen = beeld.soort === "bakkerij" && (beeld.groepen?.length ?? 0) > 1;
  l.som(null);
  zet(l, { ...LEEG, beeld });
  if (geluid) speelLesgeluid("verschijn");
}

/** De som bovenaan: a + b = ▢ (met het antwoord als het er al is), elk getal in zijn eigen kleur, het totaal wit (2.1). */
function somBoven(l: Lesgids, a: number, b: number, kleuren: [string, string], uitkomst?: number) {
  l.som([
    { t: "getal", n: a, kleur: KLEURHEX[kleuren[0]] ?? "#ffffff" },
    { t: "teken", s: "+" },
    { t: "getal", n: b, kleur: KLEURHEX[kleuren[1]] ?? "#ffffff" },
    { t: "teken", s: "=" },
    { t: "vak", waarde: uitkomst === undefined ? undefined : String(uitkomst), kleur: "#ffffff" },
  ]);
}

/**
 * Samen verder tellen (draaiboek §3 C.5: het kind doet elke stap zelf). Het kind tikt elke plek aan (in elke volgorde);
 * er komt het volgende getal op (vanaf `vanaf + 1`) en Bliepo zegt het. Een plek met een getal telt niet nog een keer.
 * Na ± 6 s stilte komt vanzelf het hulphandje bij een plek die echt nog geteld moet worden (15.19), de eerste keer met
 * een aanmoediging en 1 korte zin, daarna alleen het handje. Vangnet (LESRECEPT, geleerd bij Meer-minder): na 20 s zonder
 * tik zet Bliepo de rest van de getallen erbij; dan geeft de functie `true` terug (de les zegt dan "Kijk, …", geen "Ja").
 */
async function samenTellen(l: Lesgids, o: { opdracht: string[]; plekken: Punt[]; vanaf: number; kleur: string; hex: string; handZin: () => string; maat?: number }): Promise<boolean> {
  const nummers = o.plekken.map(() => 0);
  let geteld = 0;
  let handGezegd = false;
  const tel = (tikbaar: boolean) => ({ plekken: o.plekken, nummers: [...nummers], kleur: o.hex, tikbaar, maat: o.maat });
  zet(l, { tel: tel(true), hand: null });
  const volgende = () => nummers.findIndex((x) => x === 0);
  zetTestAntwoord(`tel-${volgende()}`);
  haak(l, { soort: "tel", goed: `tel-${volgende()}` });
  let klok: ReturnType<typeof setTimeout> | undefined;
  const wachtOpHand = () => {
    clearTimeout(klok);
    klok = setTimeout(() => {
      const i = volgende();
      if (i < 0) return;
      /* De vingertop schuin rechtsonder de plek, in de ruimte ernaast (geleerd bij Tellen: niet over een ander ding). */
      const p = o.plekken[i];
      log(l, "aanwijzing", { i });
      zet(l, { hand: { plek: { x: p.x + 14, y: p.y + 16 }, sleutel: `tel-${i}-${Date.now()}` } });
      if (!handGezegd) {
        handGezegd = true;
        void zeg(l, `${variant("aanmoedigTikken", ZIN.aanmoedigTikken)} ${o.handZin()}`).catch(() => {});
      }
    }, AANWIJZING_MS);
  };
  log(l, "samen-tellen", { n: o.plekken.length });
  /* De opdrachtzin: geen pijl (15.27); een tik op een plek telt al tijdens de zin. */
  let eersteTik: (() => void) | null = null;
  const gedaan = new Promise<void>((r) => (eersteTik = r));
  void zegOpdracht(l, o.opdracht, gedaan).catch(() => {});
  wachtOpHand();
  let zelf = false;
  let sinds = Date.now();
  try {
    while (geteld < o.plekken.length) {
      const rest = Math.max(500, VANGNET_MS - (Date.now() - sinds));
      const t = await Promise.race([l.wachtOpVlak<{ soort: string; index: number }>("telTik"), l.wacht(rest).then(() => null)]);
      if (t === null) {
        /* Vangnet: 20 s geen tik; Bliepo telt de rest zelf (de les loopt nooit vast). */
        zelf = true;
        log(l, "vangnet", { geteld });
        break;
      }
      (eersteTik as (() => void) | null)?.();
      log(l, "tik", { x: `tel-${t.index}`, samen: true });
      if (nummers[t.index] > 0) continue;
      sinds = Date.now();
      geteld++;
      nummers[t.index] = o.vanaf + geteld;
      const klaar = geteld === o.plekken.length;
      zet(l, { tel: tel(!klaar), hand: null });
      speelLesgeluid("tik");
      log(l, "tel-tik", { i: t.index, n: o.vanaf + geteld });
      if (!klaar) {
        zetTestAntwoord(`tel-${volgende()}`);
        haak(l, { soort: "tel", goed: `tel-${volgende()}` });
        /* 15.47: de opdracht blijft in beeld, het getal komt eronder. */
        void zegTelwoord(l, o.opdracht, `${g(o.vanaf + geteld, o.kleur)}.`).catch(() => {});
        wachtOpHand();
      }
    }
  } finally {
    clearTimeout(klok);
    haak(l, null);
    zetTestAntwoord(null);
    zet(l, { hand: null, tel: { plekken: o.plekken, nummers: [...nummers], kleur: o.hex, tikbaar: false, maat: o.maat } });
  }
  if (zelf) {
    /* Bliepo zet de rest van de getallen erbij, 1 voor 1, zonder te praten; daarna "Kijk, …" (geen "Ja", geen "samen"). */
    while (geteld < o.plekken.length) {
      nummers[volgende()] = o.vanaf + ++geteld;
      zet(l, { tel: tel(false) });
      speelLesgeluid("tik");
      await l.wacht(250);
    }
  } else await l.wacht(DENK_MS);
  return zelf;
}

/* ---------- (A) een verhaaltje: hoeveel samen? ---------- */

/**
 * Het verhaal met het rode rondje om het groepje waar Bliepo het over heeft (7.8): eerst hier, dan daar. Elke zin is een
 * eigen stuk dat vanzelf doorgaat (de beschrijving van het beeld, zoals Meten en Splitsen; pijl als snelkoppeling), zodat
 * het rondje mee kan naar het 2e groepje (open vraag Ronde 22: de 2e zin vervangt de 1e).
 */
async function vertel(l: Lesgids, zinnen: [string, string, string]): Promise<string[]> {
  /* S86 (Sara, 2 dec 2026, zoals Synthesis): het verhaal en de vraag staan samen op 1 scherm. De 2e zin komt onder de 1e
     (die blijft staan, zonder hem opnieuw te zeggen; zegBijOpdracht), zodat het rondje nog steeds meegaat naar het groepje
     waar Bliepo het over heeft. Was: elke zin een eigen scherm met de pijl. */
  zet(l, { licht: [0], lichtZacht: [] });
  await zeg(l, zinnen[0]);
  zet(l, { licht: [1], lichtZacht: [] });
  if (zinnen[1]) await (l.zegBijOpdracht ? l.zegBijOpdracht([zinnen[0]], zinnen[1]) : zeg(l, zinnen[1]));
  zet(l, { licht: [] });
  return [zinnen[0], zinnen[1]].filter(Boolean);
}

async function verhaalVraag(l: Lesgids, v: Verhaal, eersteVraag: boolean): Promise<Uitkomst> {
  const s = st(l);
  s.vraag++;
  const [ka, kb] = kleurenVan(v);
  const somK: [string, string] = [ka, kb];
  const S = v.a + v.b;
  const goed = String(S);
  const opties = schud(v.keuzes).map(String);
  const fouten = foutenVan(v);
  const zinnen = v.zinnen(ka, kb);
  if (!eersteVraag) void l.zeg().catch(() => {});
  toonBeeld(l, { soort: "bakkerij", id: `gouden-${v.id}`, groepen: v.groepen }, !eersteVraag);
  somBoven(l, v.a, v.b, somK);
  /* Het verhaal komt met het nieuwe lekkers, ±0,7 s na het einde van de vorige zin (15.27; geleerd bij Tellen). */
  await l.wacht(150);
  let verhaal: string[] | null = await vertel(l, zinnen);
  let vraagZinnen = [zinnen[2]];
  let eerder: Fout | null = null;
  let eersteX = "";
  let eersteZin = "";
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    zetTestAntwoord(goed);
    haak(l, { soort: "kies", opties, goed, poging, vraag: v.id, fout: v.keuzes.filter((k) => k !== S).map(String) });
    const x = await vraagMetKnoppen(l, opties, vraagZinnen, verhaal);
    verhaal = null;
    haak(l, null);
    await l.wacht(DENK_MS);
    if (x === goed) {
      somBoven(l, v.a, v.b, somK, S);
      goedMoment(l);
      if (poging === 1) {
        const lof = lofZinnen(l, PLUSREACTIE(v.a, v.b, ka, kb), PLUSREACTIE_JA, PLUSREACTIE_ROBOT, eersteVraag);
        log(l, "reactie", { soort: "goed", vraag: v.id, zin: lof.join(" ") });
        await zegDoor(l, ...lof);
        return noteer(l, v.id, "goed");
      }
      const z = [bevestig(l), `${g(v.a, ka)} + ${g(v.b, kb)} = ${g(S)}.`];
      log(l, "reactie", { soort: "goed-na-fout", vraag: v.id, zin: z.join(" ") });
      await zegDoor(l, ...z);
      return noteer(l, v.id, "naFout");
    }
    const f = fouten[x] ?? totaalOnduidelijk();
    foutMoment(l, v.id, x, f, poging);
    const fz = foutZinnen(l, f, poging, eerder, { zelfdeX: x === eersteX, weerGekozen: ZIN.weerGekozen(g(Number(x))), eersteZin }).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      /* 1e fout (draaiboek §3 D.2): de eerste zin (vanzelf door, 15.27), dan komen dezelfde keuzes terug met de hint
         (een vraag: geen pijl). 15.61/15.68 (Sara, 30 nov 2026): noemt die zin 1 groepje ("… alleen daar."), dan krijgt
         precies dat groepje de felle rand, zodat "hier" of "daar" nooit vaag is. */
      await zegDoor(l, fz[0]);
      vraagZinnen = fz.slice(1);
      eerder = f;
      eersteX = x;
      eersteZin = fz[0] ?? "";
      continue;
    }
    /* 2e fout (15.11): uitleg, dan samen verder tellen; het kind tikt elk stuk lekkers van het 2e groepje. */
    /* De uitleg en "Kom, we tellen samen." zijn 2 stukken (zoals Tellen): samen passen ze niet in het tekstvak (15.30). */
    await zegDoor(l, ...fz);
    await zegDoor(l, variant("samenHelp", ZIN.samenHelp));
    const { plekken, cel } = lekkersPlekken(v.groepen);
    zet(l, { licht: [0] });
    await zegDoor(l, variant("samenHier", ZIN.samenHier(v.a, v.namen[0], ka)));
    zet(l, { licht: [1] });
    const zelf = await samenTellen(l, {
      opdracht: [variant("samenVerder", ZIN.samenVerder(v.a, ka, v.namen[1]))], plekken: plekken[1], vanaf: v.a, kleur: kb, hex: KLEURHEX[kb] ?? "#ffffff", handZin: () => variant("samenHand", ZIN.samenHand(v.namen[1])), maat: Math.max(52, Math.min(80, cel * 0.9)) });
    zet(l, { licht: [] });
    somBoven(l, v.a, v.b, somK, S);
    /* 15.40 (F20): ook na samen tellen het groene scherm en het geluid (goed-na-hulp). */
    goedMoment(l);
    await zegDoor(l, zelf ? variant("samenZelf", ZIN.samenZelf(S, v.wat, v.a, v.b, ka, kb)) : variant("samenKlaar", ZIN.samenKlaar(S, v.wat, v.a, v.b, ka, kb)));
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

const totaalOnduidelijk = (): Fout => ({ code: "onduidelijk", soort: "onduidelijk", denkfout: "niet duidelijk", eerste: "", hint: "Tel ze nog eens samen.", uitleg: "We tellen ze samen.", weer: [], scherm: "", beperking: {} });

/* ---------- (B) welke som hoort erbij? ---------- */

async function somVraag(l: Lesgids, v: Somkeuze): Promise<Uitkomst> {
  const s = st(l);
  s.vraag++;
  const [ka, kb] = kleurenVan(v);
  const somK: [string, string] = [ka, kb];
  const S = v.a + v.b;
  const goed = somTekst(v.a, v.b);
  const opties = schud(v.opties);
  const fouten = foutenVan(v);
  const zinnen = v.zinnen(ka, kb);
  void l.zeg().catch(() => {});
  toonBeeld(l, { soort: "bakkerij", id: `gouden-${v.id}`, groepen: v.groepen });
  await l.wacht(150);
  let verhaal: string[] | null = await vertel(l, zinnen);
  let vraagZinnen = [zinnen[2]];
  let eerder: Fout | null = null;
  let eersteX = "";
  let eersteZin = "";
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    zetTestAntwoord(goed);
    haak(l, { soort: "kies", opties, goed, poging, vraag: v.id, fout: v.opties.filter((o) => o !== goed) });
    const x = await vraagMetKnoppen(l, opties, vraagZinnen, verhaal);
    verhaal = null;
    haak(l, null);
    await l.wacht(DENK_MS);
    if (x === goed) {
      somBoven(l, v.a, v.b, somK, S);
      goedMoment(l);
      if (poging === 1) {
        const lof = lofZinnen(l, PLUSREACTIE(v.a, v.b, ka, kb), PLUSREACTIE_JA, PLUSREACTIE_ROBOT, false);
        log(l, "reactie", { soort: "goed", vraag: v.id, zin: lof.join(" ") });
        await zegDoor(l, ...lof);
        return noteer(l, v.id, "goed");
      }
      const z = [bevestig(l), `${g(v.a, ka)} + ${g(v.b, kb)} = ${g(S)}.`];
      log(l, "reactie", { soort: "goed-na-fout", vraag: v.id, zin: z.join(" ") });
      await zegDoor(l, ...z);
      return noteer(l, v.id, "naFout");
    }
    const f = fouten[x] ?? totaalOnduidelijk();
    foutMoment(l, v.id, x, f, poging);
    const fz = foutZinnen(l, f, poging, eerder, { zelfdeX: x === eersteX, weerGekozen: ZIN.weerGekozen(x), eersteZin }).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      await zegDoor(l, fz[0]);
      vraagZinnen = fz.slice(1);
      eerder = f;
      eersteX = x;
      eersteZin = fz[0] ?? "";
      continue;
    }
    /* 2e fout (15.11): uitleg; Bliepo wijst de groepjes aan en zet de som klaar; het kind tikt de goede som (zoals de
       hulproute van het draaiboek §3 C.5: alleen het goede is er nog). */
    await zegDoor(l, ...fz);
    await zegDoor(l, variant("samenKijk", ZIN.samenKijk));
    zet(l, { licht: [0] });
    await zegDoor(l, variant("somEerst", ZIN.somEerst(v.a, v.namen[0], ka)));
    zet(l, { licht: [1] });
    await zegDoor(l, variant("somErbij", ZIN.somErbij(v.b, v.namen[1], kb)));
    zet(l, { licht: [] });
    somBoven(l, v.a, v.b, somK, S);
    zetTestAntwoord(goed);
    haak(l, { soort: "kies", opties: [goed], goed, poging: 3, vraag: v.id, fout: [] });
    /* S54 (keurder A, 1 dec 2026): doet het kind ±20 s niets bij deze kleine stap (1 knop), dan tikt Bliepo hem zelf aan.
       De knop gaat weg door een lege rij knoppen; die belofte blijft open en wordt bij de volgende vraag vervangen. */
    const zelf = await Promise.race([vraagMetKnoppen(l, [goed], [variant("somTik", ZIN.somTik)]).then(() => false), l.wacht(VANGNET_MS).then(() => true)]);
    if (zelf) {
      log(l, "vangnet", { som: goed });
      void l.knoppen([]).catch(() => {});
    }
    haak(l, null);
    speelLesgeluid("tik");
    await l.wacht(DENK_MS);
    await zegDoor(l, ...(zelf ? ["Kijk, ik tik de som aan."] : []), /* S16 (keurder A, 1 dec 2026): na "Kijk, ik tik de som aan." niet nog eens "Kijk". */ variant("somKlaar", ZIN.somKlaar(v.a, v.b, ka, kb).filter((z) => !zelf || !z.startsWith("Kijk"))));
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

/* ---------- samen tellen met de stippen (de toonbank en verbinden: daar is geen lekkers) ---------- */

/** Geeft `true` als Bliepo de rest zelf telde (vangnet). */
async function samenStippen(l: Lesgids, a: number, b: number): Promise<boolean> {
  zet(l, { rek: { rijen: 1, a, b } });
  await l.wacht(150);
  await zegDoor(l, variant("stippen", ZIN.stippen(a, b)));
  return samenTellen(l, {
    opdracht: [variant("samenVerder", ZIN.stippenVerder(a))], plekken: Array.from({ length: b }, (_, i) => stipPlek(a + i)), vanaf: a, kleur: BLAUW, hex: KLEURHEX[BLAUW], handZin: () => variant("samenHand", ZIN.stippenHand), maat: 54 });
}

/* ---------- (C) de bakkerstoonbank: welk kaartje hoort bij de som? ---------- */

async function toonbankVraag(l: Lesgids, v: Toonbank): Promise<Uitkomst> {
  const s = st(l);
  s.vraag++;
  const S = v.a + v.b;
  const goed = `c${S}`;
  const fouten = foutenVan(v);
  /* Een kale som: de getallen wijzen naar geen voorwerp, dus wit (2.1, 14.27). Bij de stippen: oranje en blauw. */
  const wit: [string, string] = ["wit", "wit"];
  const kaarten: Kaart[] = schud(v.kaarten).map((n) => ({ id: `c${n}`, tekst: [String(n)], aria: String(n) }));
  const ids = kaarten.map((k) => k.id);
  void l.zeg().catch(() => {});
  toonBeeld(l, { soort: "toonbank", id: `gouden-${v.id}`, kaarten });
  somBoven(l, v.a, v.b, wit);
  await l.wacht(150);
  let zinnen = s.toonbankUitgelegd ? [ZIN.toonbank(v.a, v.b)] : [ZIN.toonbank(v.a, v.b), ZIN.toonbankEerste];
  s.toonbankUitgelegd = true;
  let eerder: Fout | null = null;
  let eersteX = "";
  let eersteZin = "";
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    zetTestAntwoord(goed);
    zet(l, { actief: true, uit: [] });
    /* Een vraag met keuzes (de kaartjes in de tekening): geen pijl (15.27). */
    l.verderWeg?.();
    haak(l, { soort: "toonbank", opties: ids, goed, poging, vraag: v.id, fout: ids.filter((i) => i !== goed) });
    const p = l.wachtOpVlak<{ soort: string; id: string }>("tik");
    log(l, "vraag", { zin: zinnen.join(" "), opties: ids });
    const z = zeg(l, zinnen.join(" "));
    z.catch(() => {});
    void z.then(() => log(l, "vraag-klaar"), () => {});
    const t = await p;
    haak(l, null);
    /* Na een tik: de kaartjes worden dof en zijn niet meer te tikken (er komt niets om de keuze, 7.6). */
    zet(l, { actief: false, uit: ids });
    log(l, "tik", { x: t.id });
    await l.wacht(DENK_MS);
    const x = t.id.slice(1);
    if (t.id === goed) {
      somBoven(l, v.a, v.b, wit, S);
      goedMoment(l, { uit: [], goedIds: [goed] });
      if (poging === 1) {
        const lof = lofZinnen(l, PLUSREACTIE(v.a, v.b, "wit", "wit"), PLUSREACTIE_JA, PLUSREACTIE_ROBOT, false);
        log(l, "reactie", { soort: "goed", vraag: v.id, zin: lof.join(" ") });
        await zegDoor(l, ...lof);
        return noteer(l, v.id, "goed");
      }
      const zz = [bevestig(l), `${g(v.a)} + ${g(v.b)} = ${g(S)}.`];
      log(l, "reactie", { soort: "goed-na-fout", vraag: v.id, zin: zz.join(" ") });
      await zegDoor(l, ...zz);
      return noteer(l, v.id, "naFout");
    }
    const f = fouten[x] ?? totaalOnduidelijk();
    foutMoment(l, v.id, x, f, poging);
    const fz = foutZinnen(l, f, poging, eerder, { zelfdeX: x === eersteX, weerGekozen: ZIN.weerGekozen(g(Number(x))), eersteZin }).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      /* De eerste zin (vanzelf door), dan zijn de kaartjes weer te tikken met de hint. */
      await zegDoor(l, fz[0]);
      zinnen = fz.slice(1);
      eerder = f;
      eersteX = x;
      eersteZin = fz[0] ?? "";
      continue;
    }
    /* 2e fout: uitleg, dan samen verder tellen met de stippen; daarna het goede kaartje. */
    /* De uitleg en "Kom, we tellen samen." zijn 2 stukken (zoals Tellen): samen passen ze niet in het tekstvak (15.30). */
    await zegDoor(l, ...fz);
    await zegDoor(l, variant("samenHelp", ZIN.samenHelp));
    somBoven(l, v.a, v.b, [ORANJE, BLAUW]);
    const zelf = await samenStippen(l, v.a, v.b);
    somBoven(l, v.a, v.b, [ORANJE, BLAUW], S);
    /* 15.40 (F20): ook na samen tellen het groene scherm en het geluid (goed-na-hulp). */
    goedMoment(l);
    await zegDoor(l, zelf ? variant("samenZelf", ZIN.stippenZelf(v.a, v.b)) : variant("samenKlaar", ZIN.stippenKlaar(v.a, v.b)));
    zet(l, { rek: null, tel: null, uit: [], goedIds: [goed] });
    /* Eerst de rij met stippen weg, dan pas over het kaartje praten (Bliepo doet hier zelf iets: iets langer dan 0,7 s). */
    await l.wacht(300);
    await zegDoor(l, variant("toonbankKlaar", ZIN.toonbankKlaar));
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

/* ---------- (D) verbinden: EIGEN INVULLING, NIET VAN SYNTHESIS ---------- */

async function verbindVraag(l: Lesgids, v: Verbind): Promise<Uitkomst> {
  const s = st(l);
  s.vraag++;
  const links: Kaart[] = v.sommen.map(([x, y], i) => ({ id: `s${i}`, tekst: [`${x} + ${y}`], aria: `${x} plus ${y}` }));
  const rechts: Kaart[] = schud(v.antwoorden.map((n, i) => ({ id: `a${i}`, tekst: [String(n)], aria: String(n) })));
  const juist = (sid: string) => {
    const [x, y] = v.sommen[Number(sid.slice(1))];
    return `a${v.antwoorden.indexOf(x + y)}`;
  };
  const waarde = (aid: string) => v.antwoorden[Number(aid.slice(1))];
  const plekVan = (id: string): Punt => (id.startsWith("s") ? verbindPlek("links", Number(id.slice(1))) : verbindPlek("rechts", rechts.findIndex((k) => k.id === id)));
  const lijnenVan = (p: Map<string, string>, stand: Lijn["stand"] = "nu"): Lijn[] => [...p].map(([van, naar]) => ({ van, naar, stand }));
  const eersteFout = (p: Map<string, string>) => [...p].find(([van, naar]) => juist(van) !== naar);
  void l.zeg().catch(() => {});
  toonBeeld(l, { soort: "verbind", id: `gouden-${v.id}`, links, rechts });
  await l.wacht(150);
  let zinnen = s.verbindKeer === 0 ? ZIN.verbind : [variant("verbindKort", ZIN.verbindKort)];
  s.verbindKeer++;
  let eerder: Fout | null = null;
  let eersteX = "";
  let eersteZin = "";
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    const paren = new Map<string, string>();
    let selS: string | null = null;
    let selA: string | null = null;
    let handGezegd = false;
    let klok: ReturnType<typeof setTimeout> | undefined;
    const teken = () => zet(l, { gekozen: [], lijnen: lijnenVan(paren), vinkjes: [selS, selA].filter((x): x is string => Boolean(x)).map(plekVan) });
    /* Voor de eigen test: de goede verbindingen (som -> antwoord-id) en het eerste foute antwoord per som. */
    const fout = Object.fromEntries(links.map((k) => [k.id, rechts.find((r) => r.id !== juist(k.id))!.id]));
    const verbindHaak = () => haak(l, { soort: "verbind", goed: Object.fromEntries(links.map((k) => [k.id, juist(k.id)])), fout, poging, vraag: v.id, klaar: paren.size });
    /* Een opdracht: na ± 6 s stilte vanzelf het hulphandje (15.19). Het wijst naar een som (de gekozen, of een zonder
       lijn), nooit naar een antwoord (15.17). */
    const wachtOpHand = () => {
      clearTimeout(klok);
      klok = setTimeout(() => {
        const som = selS ?? links.find((k) => !paren.has(k.id))?.id;
        if (!som) return;
        const p = plekVan(som);
        log(l, "aanwijzing", { som });
        zet(l, { hand: { plek: { x: p.x + 70, y: p.y + 22 }, sleutel: `verbind-${som}-${Date.now()}` } });
        const [x, y] = v.sommen[Number(som.slice(1))];
        const zin = selS ? variant("verbindHandGekozen", ZIN.verbindHandGekozen(x, y)) : variant("verbindHand", ZIN.verbindHand);
        void zeg(l, handGezegd ? zin : `${variant("aanmoedigTikken", ZIN.aanmoedigTikken)} ${zin}`).catch(() => {});
        handGezegd = true;
      }, AANWIJZING_MS);
    };
    log(l, "vraag", { zin: zinnen.join(" ") });
    let eersteTik: (() => void) | null = null;
    const gedaan = new Promise<void>((r) => (eersteTik = r));
    /* De opdrachtzin: geen pijl (15.27); een tik op een som telt al tijdens de zin. */
    void zegOpdracht(l, zinnen, gedaan).catch(() => {});
    zet(l, { actief: true, uit: [], goedIds: [] });
    teken();
    verbindHaak();
    wachtOpHand();
    try {
      for (;;) {
        zetTestAntwoord(selS ? juist(selS) : (links.find((k) => !paren.has(k.id))?.id ?? null));
        let t: { id: string } | null;
        if (paren.size === links.length) {
          /* Alles verbonden: pas nakijken na rust, zodat het kind nog een lijn kan veranderen (geleerd bij Splitsen). */
          t = await Promise.race([l.wachtOpVlak<{ soort: string; id: string }>("tik"), l.wacht(RUST_MS).then(() => null)]);
          if (!t) break;
        } else t = await l.wachtOpVlak<{ soort: string; id: string }>("tik");
        (eersteTik as (() => void) | null)?.();
        zet(l, { hand: null });
        wachtOpHand();
        const id = t.id;
        log(l, "tik", { x: id, verbind: true });
        if (id.startsWith("s")) {
          if (selS === id) selS = null;
          else {
            paren.delete(id);
            selS = id;
          }
        } else if (selA === id) selA = null;
        else {
          for (const [k, w] of paren) if (w === id) paren.delete(k);
          selA = id;
        }
        if (selS && selA) {
          paren.set(selS, selA);
          selS = null;
          selA = null;
        }
        teken();
        verbindHaak();
      }
    } finally {
      clearTimeout(klok);
      haak(l, null);
      zet(l, { hand: null, actief: false, vinkjes: [] });
    }
    log(l, "tik", { x: [...paren].map(([a, b]) => `${a}-${b}`).join(",") });
    await l.wacht(DENK_MS);
    const alleMis = [...paren].filter(([van, naar]) => juist(van) !== naar);
    const mis = alleMis[0];
    if (!mis) {
      goedMoment(l, { lijnen: lijnenVan(paren, "goed") });
      if (poging === 1) {
        const lof = lofZinnen(l, VERBINDREACTIE, VERBINDREACTIE_JA, null, false);
        log(l, "reactie", { soort: "goed", vraag: v.id, zin: lof.join(" ") });
        await zegDoor(l, ...lof);
        return noteer(l, v.id, "goed");
      }
      const zz = [bevestig(l)];
      log(l, "reactie", { soort: "goed-na-fout", vraag: v.id, zin: zz.join(" ") });
      await zegDoor(l, ...zz);
      return noteer(l, v.id, "naFout");
    }
    const i = Number(mis[0].slice(1));
    const zGekozen = waarde(mis[1]);
    const f = verbindFout(v, i, zGekozen);
    const [x, y] = v.sommen[i];
    foutMoment(l, v.id, `${x} + ${y} → ${zGekozen}`, f, poging);
    const sleutelX = `${i}-${zGekozen}`;
    const fz = foutZinnen(l, f, poging, eerder, { zelfdeX: sleutelX === eersteX, weerGekozen: ZIN.weerVerbonden(`${g(x)} + ${g(y)}`, g(zGekozen)), eersteZin, kaal: verbindKaal(v, i, zGekozen) }).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x: `${x} + ${y} → ${zGekozen}`, denkfout: f.code, zin: fz.join(" ") });
    /* S88 (Sara, 2 dec 2026): alle foute verbindingen. Goede lijnen worden groen, foute oranje (geen rood), en elke foute som krijgt zijn eigen uitleg, niet alleen de eerste. */
    const andere = alleMis.slice(1).map(([van, naar]) => {
      const i2 = Number(van.slice(1));
      const z2 = waarde(naar);
      return { x: v.sommen[i2][0], y: v.sommen[i2][1], f: verbindFout(v, i2, z2) };
    });
    zet(l, { lijnen: [...paren].map(([van, naar]) => ({ van, naar, stand: juist(van) === naar ? ("goed" as const) : ("fout" as const) })) });
    const goedeIntro = paren.size > alleMis.length ? ["De groene lijnen kloppen."] : [];
    if (poging === 1) {
      /* De lijnen blijven staan terwijl Bliepo zegt welke sommen niet kloppen (goed groen, fout oranje; vanzelf door), daarna
         zijn ze weg en is de hint de opdrachtzin ("Reken elke som uit en verbind ze opnieuw."): geen 2e opdracht erna. */
      await zegDoor(l, ...goedeIntro, fz[0], ...andere.map((e) => e.f.eerste));
      zet(l, { lijnen: [] });
      zinnen = fz.slice(1).length ? fz.slice(1) : [variant("verbindKort", ZIN.verbindKort)];
      eerder = f;
      eersteX = sleutelX;
      eersteZin = fz[0] ?? "";
      continue;
    }
    /* 2e fout: uitleg van elke foute som, samen de sommen uitrekenen met de stippen, dan alle lijnen goed. */
    await zegDoor(l, ...goedeIntro, ...fz);
    for (const e of andere) await zegDoor(l, e.f.eerste, e.f.uitleg);
    zet(l, { lijnen: [] });
    await zegDoor(l, variant("samenHelp", ZIN.verbindSamen));
    const zelf = await samenStippen(l, x, y);
    /* 15.40 (F20): ook na samen tellen het groene scherm en het geluid (goed-na-hulp). */
    goedMoment(l);
    await zegDoor(l, zelf ? variant("samenZelf", ZIN.stippenZelf(x, y)) : variant("samenKlaar", ZIN.stippenKlaar(x, y)));
    for (const e of andere) {
      zet(l, { rek: null, tel: null });
      await zegDoor(l, `Nu ${g(e.x)} + ${g(e.y)}.`);
      const zelf2 = await samenStippen(l, e.x, e.y);
      goedMoment(l);
      await zegDoor(l, zelf2 ? variant("samenZelf", ZIN.stippenZelf(e.x, e.y)) : variant("samenKlaar", ZIN.stippenKlaar(e.x, e.y)));
    }
    const alles = new Map(links.map((k) => [k.id, juist(k.id)] as [string, string]));
    zet(l, { rek: null, tel: null });
    await l.wacht(300);
    zet(l, { lijnen: lijnenVan(alles, "goed") });
    await zegDoor(l, variant("verbindAlles", ZIN.verbindAlles(v.sommen)));
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

/* ---------- de les ---------- */

const gouden: Lesdraaiboek = {
  id: "squla-plus-bakkerij-1-gouden",
  titel: "Plussommen in de bakkerij",
  /* Begint met "Squla": dan kleurt het lesscherm de getallen in Bliepo's tekst (data-squla; geleerd bij Tellen). */
  synthesis: "Squla groep 3 · Plussommen · Plussommen · level 1 · gouden les (nieuwe versie van squla-plus-bakkerij-1) · verloop draaiboek Plussommen (Adding below 10)",
  indeling: "synthesis",
  browserstem: true,
  /* BOUWREGELS 15.27: zinnen van 1 stuk onder elkaar, pijl rechts als snelkoppeling, een tik stopt de stem. */
  pijlZoalsSynthesis: true,
  /* Bliepo praat zijn zinnen helemaal uit (15.27 punt 5; lib/stem.ts heelUitpraten); de eindkaart staat links van het tekstvak. */
  stemHeelUitpraten: true,
  /* Elk woord licht op als Bliepo het zegt, ook met de browserstem (BOUWREGELS 3.7; lib/stem.ts woordenMee). */
  woordenMeeMetStem: true,
  /* Het nieuwe eindscherm (15.55, EINDSCHERM-INBOUW.md, 27 nov 2026). De oude kaart (KaartBakkerij) blijft in
     squla-plussommen-vlak.tsx staan; deze les gebruikt hem niet meer. */
  eindscherm: true,
  eindLeerzin: "Je kunt nu plussommen maken tot 10.",
  eindPlaatje: "/voorwerpen/donut.png",
  eindOnderwerp: "Plussommen",
  eindKaartZin: EIND_TIK_KAART,
  nacht: true,
  voorwerpen: ["broodje", "brood", "bruin-brood", "koekje", "taart", "cupcake", "krentenbol", "croissant", "donut", ...VOORWERPEN_TOONBANK],
  async speel(l) {
    STAAT.delete(l);
    log(l, "start");
    if (l.snelEinde) return snelNaarEinde(l);
    l.voortgang?.(0);
    /* Stap 1. Openen: het lekkers van vraag 1 staat er; Bliepo groet en zegt wat we gaan doen, in 1 stuk (Sara, 10 nov
       2026: geen aparte begroeting; geen startvraag, het draaiboek heeft er geen). Zonder eerdere tik zegt Bliepo het bij
       de eerste tik (lib/stem.ts heelUitpraten). */
    const v1 = VRAGEN[0] as Verhaal;
    l.vlak<GoudenPlusProps>(GoudenPlusVlak, { beeld: { soort: "bakkerij", id: `gouden-${v1.id}`, groepen: v1.groepen } });
    speelLesgeluid("verschijn");
    await l.wacht(600);
    st(l).naamKeer = 1;
    st(l).naamVraag = 0;
    /* Verdergaan (15.53): "welkom terug" in plaats van de groet en het uitlegdeel. Opnieuw doen: eerst zeggen dat het kind
       de les al deed, daarna de les zoals altijd. */
    if (l.hervat) await zegDoor(l, l.openingsZin ?? NAAM_GROET);
    /* Opnieuw doen na de beste kleur (15.60, zoals Synthesis): eerst de groet, dan "dit ken je al", en meteen vraag 1 (zonder
       "vandaag tellen we lekkers op" en "dat heet een plussom"). */
    else if (l.zonderUitleg) await zegDoor(l, ...[NAAM_GROET, l.openingsZin ?? ""].filter(Boolean));
    else await zegDoor(l, ...(l.openingsZin ? [l.openingsZin] : []), NAAM_GROET, `${variant("begin", ZIN.begin)} ${ZIN.beginNaam}`);

    /* De 16 vragen van squla-plus-bakkerij-1. */
    for (const [i, v] of VRAGEN.entries()) {
      /* Verdergaan (15.53): een vraag die al gemaakt is, wordt met zijn overgangszin overgeslagen. */
      if (klaarAl(l, v.id)) continue;
      st(l).laatste = i === VRAGEN.length - 1;
      /* Af en toe een overgangszin (BLIEPO-KARAKTER.md §12); meestal niet, het tempo gaat voor. */
      if (i === 8) await zegDoor(l, kies(l, OVERGANG));
      if (v.soort === "verhaal") await verhaalVraag(l, v, i === 0);
      else if (v.soort === "som") await somVraag(l, v);
      else if (v.soort === "toonbank") await toonbankVraag(l, v);
      else await verbindVraag(l, v);
    }

    /* Stap 13. Einde: het nieuwe eindscherm (15.55; EINDSCHERM-INBOUW.md, 27 nov 2026). Was: slotzin, de kaart, een
       eindzin uit het rijtje, "Tik op de kaart." en het afscheid. */
    void l.zeg().catch(() => {});
    l.som(null);
    zet(l, { ...LEEG, beeld: null });
    await eindeScherm(l);
  },
};

/**
 * Percentage goed in 1 keer en de denkfouten van deze speelbeurt, voor de kleur van de kaart en het bewaren (15.55; zoals
 * Tellen extra). Alle 16 vragen van de les tellen. Op de voorbeeldpagina kun je met `&snel=p72` een
 * percentage forceren (alleen om elke kleur te kunnen zien).
 */
function resultaat(l: Lesgids): { percentage: number; denkfouten: string[] } {
  if (l.snelEinde) {
    let p = l.snelEinde === "alles" ? 100 : l.snelEinde === "moeite" ? 40 : 80;
    try {
      const m = /^p(\d{1,3})$/.exec(new URLSearchParams(window.location.search).get("snel") ?? "");
      if (m) p = Math.min(100, Number(m[1]));
    } catch {
      /* standaard */
    }
    return { percentage: p, denkfouten: [] };
  }
  const s = st(l);
  const goed = [...s.eerste.values()].filter((x) => x === "goed").length;
  return { percentage: percentageGoed(goed, Math.max(balkTotaal(), s.eerste.size)), denkfouten: [...s.alleDenkfouten] };
}

/** Het eindscherm met 1 eindzin van Bliepo (zoals Tellen extra; alleen de standaardzinnen uit eindzinnen.ts). */
async function eindeScherm(l: Lesgids) {
  void l.zeg().catch(() => {});
  l.verderWeg?.();
  /* Voortgangsbalk (15.54): bij het einde precies vol. */
  l.voortgang?.(1);
  /* Het laatste sleuteltje vliegt nog (±0,9 s): eerst laten aankomen, dan pas het feest. */
  await l.wacht(1000);
  log(l, "eindscherm");
  l.eindscherm?.(resultaat(l));
  /* Bliepo praat pas als het feestgeluid (±1,4 s) voorbij is en de ster komt. */
  await l.wacht(1500);
  await zeg(l, eindzin(resultaat(l).percentage));
  await l.eindAfsluiten?.();
}

/** Alleen op de voorbeeldpagina (`&snel=1`): meteen naar het eindscherm, met een paar sleutels om de teller te zien. Bewaart niets. */
async function snelNaarEinde(l: Lesgids) {
  const totaal = balkTotaal();
  l.voortgang?.(0);
  const n = l.snelEinde === "alles" ? 5 : l.snelEinde === "moeite" ? 1 : 3;
  const v1 = VRAGEN[0] as Verhaal;
  l.vlak<GoudenPlusProps>(GoudenPlusVlak, { beeld: { soort: "bakkerij", id: `gouden-${v1.id}`, groepen: v1.groepen } });
  /* Eerst de groet: bij een geplakte link komt dan de afspeelknop (15.38) en mag er daarna geluid klinken. */
  await zeg(l, NAAM_GROET);
  await l.wacht(300);
  for (let i = 0; i < n; i++) {
    l.voortgang?.((i + 1) / totaal);
    l.sleutel?.();
    await l.wacht(1100);
  }
  await eindeScherm(l);
}

export const LESSEN_SQULA_PLUSSOMMEN_GOUDEN: Lesdraaiboek[] = [gouden];
