/**
 * DE GOUDEN LES SPLITSEN (9 november 2026; BOUWREGELS hoofdstuk 15, 15.22; LESRECEPT.md).
 *
 *   squla-splits-splitsen1-1-gouden — een NIEUWE versie naast squla-splits-splitsen1-1 ("Splitsen tot 10", BOUWREGELS
 *   15.8). De oude les (squla-splitsen.tsx) en het splitsvlak blijven precies zoals ze zijn; pas na akkoord van Sara
 *   vervangt deze versie de oude voor kinderen.
 *
 * Inhoud (15.22 punt 1): die van squla-splits-splitsen1-1. Dezelfde 15 vragen in dezelfde volgorde, dezelfde getallen
 * (totaal 4 t/m 10) en dezelfde voorwerpen: het huisje met pionnen (1–5), met ballen en de zak (6–9), 3 huisjes met een
 * leeg vakje (10) en de doos van 10 met een doek (11–15). Het kind sleept alles zelf (BOUWREGELS 14.26).
 *
 * Skelet (15.22 punt 3): het draaiboek Splitsen (Part Part Whole, SYNTHESIS-ANALYSE/DRAAIBOEKEN-NIEUW/splitsen.md):
 *   stap 1   openen: het huisje met 5 pionnen, de groet en de startvraag (Ja / Nee);
 *   stap 2a  Ja: een proef van 2 opgaven (vraag 1 en 2); 2 fouten in de proef = alsnog de uitleg (§3 A.4);
 *   stap 1   (omgezet 10 nov 2026) groet en startvraag zijn 1 stuk, met Ja en Nee eronder;
 *   stap 2b  Nee: "geen probleem", vanzelf door naar de uitleg;
 *   stap 7–10 de uitleg met het voorbeeld van het beginscherm (5 = 2 en 3): stap voor stap slepen, "hoeveel samen?",
 *            het totaal staat boven, en 5 zelf op een andere manier splitsen;
 *   stap 11–15 de opdrachten (de 15 vragen van Squla): na goed en na een fout vanzelf door (15.27; het draaiboek wacht na
 *            een fout op de pijl, 15.27 gaat voor);
 *   stap 16  einde: slotzin, kaart, eindzin uit het rijtje.
 * Wat er niet in zit (de woorden "samenstellen" en "ontleden", de piano, de tegel van 5, de somvraag, het lijstje en de
 * keuze 8 of 12) staat met de reden in KEUZES-VOOR-SARA.md, Ronde 21.
 *
 * De verder-pijl (15.27, omgezet op 10 november 2026, KEUZES-VOOR-SARA.md Ronde 29): Bliepo praat door; na elk stuk
 * tekst gaat de les ±0,7 s na de stem vanzelf verder (`zegDoor`). De pijl staat rechts onder de tekst als snelkoppeling.
 * Bij vragen en opdrachten staat er geen pijl. Bliepo praat zijn zinnen helemaal uit en elk woord licht op als hij het
 * zegt (stemHeelUitpraten, woordenMeeMetStem). Vaste zone: het hele vlak staat iets kleiner vanaf links (KLEINER, in
 * squla-splitsen-gouden-vlak.tsx), zodat de 3 huisjes niet onder het tekstvak lopen (15.30).
 *
 * Laag 1 (Bliepo): 2 pogingen (15.11): 1e fout = eerste zin en hint uit de fouttabel, opnieuw; 2e fout = uitleg en
 * samen voordoen (Bliepo legt het ene deel klaar, het kind sleept het andere deel: draaiboek §3 F.6), de les gaat door.
 * Het hulphandje komt vanzelf na ± 6 s stilte, met de eerste keer een aanmoediging en 1 korte zin (15.19). Rood scherm
 * 1,5 s, groen 1 s, geen fout-geluidje, geen rood op de keuze. Heel snel: Bliepo zegt niets (draaiboek §3 B.7, F.8).
 *
 * Elke fout wordt met zijn denkfout vastgelegd en elke vraag met zijn uitkomst (goed in één keer, goed na een fout,
 * samen gedaan) in de tabel les_uitkomsten (bewaarUitkomst; alleen als er een kind gekozen is); mislukt dat, dan gaat de
 * les gewoon door.
 */

import { WAS_NAKIJKEN } from "./squla-klok-gouden-zinnen";
import { kiesNee } from "./nee-zinnen";
import type { Lesdraaiboek, Lesgids } from "../soort";
import { GoudenSplitsVlak, type GoudenSplitsProps, type Hand, type Punt } from "../vlakken/squla-splitsen-gouden-vlak";
import { KLEUR, type Beeld, type Deel, type S1Spec, type S1Stand, type S1Zone } from "../vlakken/squla-splitsen-vlak";
import { zetTestAntwoord } from "./squla-hulp";
import { speelLesgeluid } from "@/lib/lesgeluiden";
import { bliepoScherm } from "@/lib/bliepo-scherm";
import { bewaarUitkomst } from "@/app/lesuitkomstacties";
import { percentageGoed } from "@/lib/les-kleuren";
import { EIND_TIK_KAART, eindzin } from "../eindzinnen";
import {
  AANMOEDIG_SLEPEN,
  BEVESTIG,
  KA,
  KB,
  LOF,
  LOF_KIJK_INDEX,
  MOMENT,
  NAAM_GROET,
  NAAM_LOF,
  ONDUIDELIJK,
  ONDUIDELIJK_NOG_1_KEER,
  OVERGANG,
  PARENREACTIE,
  PARENREACTIE_JA,
  OPNIEUW_BEGIN,
  SPLITSREACTIE_WARM,
  SPLITSREACTIE_JA,
  SPLITSREACTIE_ROBOT,
  TOTAAL_KEUZES,
  VRAGEN,
  ZIN,
  huisFout,
  metNaam,
  opdracht,
  opnieuw,
  parenFout,
  tienFout,
  totaalFout,
  tweedeVak,
  tweedeEerste,
  weerGekozen,
  weerGelegd,
  weerGelegdTien,
  WISSELWOORDEN,
  type Fout,
  type HuisVraag,
  type ParenVraag,
  type Rijtje,
  type Sleepvraag,
  type TienVraag,
} from "./squla-splitsen-gouden-zinnen";
import { deeltStuk, maakKiezer } from "./nooit-dubbel";
import { losseZinnen } from "./hooguit-3-zinnen";
import { alleenBijKeuze } from "./squla-klok-gouden-zinnen";

const LES_ID = "squla-splits-splitsen1-1-gouden";

/**
 * NOOIT 2 KEER HETZELFDE (Sara, 18 november 2026; zelfde aanpak als de proefles Tellen): alle zinnen in varianten (ZIN en
 * de fouttabel) kiest de les met de gedeelde kiezer. Nooit dezelfde zin 2 keer achter elkaar, ook niet over vragen heen.
 * "Je legde er 6." en "Je legde er 8." tellen als dezelfde zin, net als "Pak een pion …" en "Pak een bal …".
 */
const KIEZER = maakKiezer({ wissel: WISSELWOORDEN });
const variant = (sleutel: string, zinnen: readonly string[], mag?: (z: string) => boolean) => KIEZER.kies(sleutel, zinnen, mag);

/* ---------- tempo (draaiboek Splitsen §5) ---------- */

/** Reactie na een tik of na het laatste ding (6.10a: 0,2 tot 0,4 s; draaiboek: 0,15–0,25 s). */
const DENK_MS = 200;
/** Zo lang na het einde van de stem komt het volgende stuk (zeg() wacht zelf al 0,3 s; samen ±0,7 s; 15.27; draaiboek §0: 0,5–0,7 s). */
const DOOR_NA_MS = 400;
/** Bij een opdracht: na zoveel stilte vanzelf het hulphandje (15.19: ± 6 s; draaiboek stap 7: stilte-hint na 6,0 s). */
const AANWIJZING_MS = 6000;
/**
 * Alles ligt in een vak: zo lang rust (niets gesleept) voor het nakijken, zodat het kind nog kan schuiven. Na een fout
 * in de proef blijven de dingen liggen en schuift het kind er een paar: dan langer wachten (kind-test punt 3: elke schuif
 * werd meteen nagekeken). Elke nieuwe sleep zet de tijd weer op 0.
 */
const NAKIJK_MS = 400;
const NAKIJK_SCHUIF_MS = 1600;
/** Uitleg na Nee: als een stap zo lang niet lukt, of na zoveel keer een verkeerde stand, doet Bliepo hem voor (vangnet). */
const VANGNET_MS = 20000;
const VANGNET_KEER = 3;
/** Samen voordoen: zoveel tijd per ding dat Bliepo in een vak legt. */
const LEG_MS = 420;

/* ---------- staat per les ---------- */

type Uitkomst = "goed" | "naFout" | "samen";
type Staat = {
  vorige: Map<Rijtje | string, number>;
  zinNr: number;
  robotNr: number;
  namen: number;
  naamKeer: number;
  naamVraag: number;
  opRij: number;
  momenten: Set<string>;
  sleepUitgelegd: boolean;
  vinkjeUitgelegd: boolean;
  goed: number;
  fout: number;
  vraag: number;
  laatste: boolean;
  opnieuwNr: number;
  eerste: Map<string, Uitkomst>;
  vraagFouten: Map<string, string[]>;
  /** Alle denkfouten van deze speelbeurt (voor het eindscherm, 15.55). */
  alleDenkfouten: string[];
  /** Vragen die al eens afgerond zijn (ook in de proef; wordt niet gewist): een sleutel alleen de eerste keer. */
  gehad: Set<string>;
  log: unknown[];
  robotReactie: boolean;
  huidig: string;
  /** Hoe vaak Bliepo al iets over nakijken zei (hooguit 2 keer per les; kind-test punt 19). */
  nakijk: number;
  /** Hoeveelste opdracht van elke soort (voor de kortere opdrachtzin; kind-test punt 17). */
  soortKeer: Map<string, number>;
  /** Verdergaan (15.53): tijdens de proef wacht de stand; pas als de proef gehaald is, tellen de 2 vragen als gemaakt. */
  proefStap: [string, Uitkomst, string[]][] | null;
  /** Voortgangsbalk (28 nov 2026, zoals Klok): wat het kind in de uitleg afmaakte en hoeveel stappen de uitleg in deze
      route heeft (na een mislukte proef ook de afgemaakte proefvraag). Telt niet voor het percentage. */
  uitlegTel: number;
  uitlegTotaal: number;
};
const STAAT = new WeakMap<Lesgids, Staat>();
const st = (l: Lesgids): Staat => {
  let s = STAAT.get(l);
  if (!s)
    STAAT.set(
      l,
      (s = { vorige: new Map(), zinNr: 0, robotNr: -99, namen: 0, naamKeer: 0, naamVraag: -99, opRij: 0, momenten: new Set(), sleepUitgelegd: false, vinkjeUitgelegd: false, goed: 0, fout: 0, vraag: 0, laatste: false, opnieuwNr: 0, eerste: new Map(), vraagFouten: new Map(), alleDenkfouten: [...(l.hervat?.denkfouten ?? [])], gehad: new Set(), log: [], robotReactie: false, huidig: "", nakijk: 0, soortKeer: new Map(), proefStap: null, uitlegTel: 0, uitlegTotaal: 0 }),
    );
  return s;
};

const zet = (l: Lesgids, p: Partial<GoudenSplitsProps>) => l.pasVlakAan<GoudenSplitsProps>(p);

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

/* ---------- denkfouten en uitkomsten bewaren (zoals de gouden lessen klok en Tellen) ---------- */

function legDenkfoutVast(l: Lesgids, d: { vraag: string; antwoord: string; denkfout: string; poging: number }) {
  const s = st(l);
  s.vraagFouten.set(d.vraag, [...(s.vraagFouten.get(d.vraag) ?? []), d.denkfout]);
  if (typeof window === "undefined") return;
  const w = window as unknown as { __denkfouten?: unknown[] };
  (w.__denkfouten ??= []).push({ les: LES_ID, tijd: new Date().toISOString(), ...d });
}

/** `telt`: alleen de 15 vragen van Squla tellen mee voor "volgende keer gaat het nog beter" (niet de uitlegvraag). */
/* Voortgangsbalk (BOUWREGELS 15.54): zoveel vragen heeft een normale route; vragen die alleen na een fout terugkomen
   tellen niet mee (Math.min). Na elke afgeronde vraag een stukje verder; nooit terug (het lesscherm negeert een lagere waarde). */
const balkTotaal = (): number => VRAGEN.length;
/** De balk: de 15 vragen, plus de stappen van de uitleg alleen als het kind de uitleg echt krijgt (28 nov 2026, zoals Klok). */
const balk = (l: Lesgids) => {
  const s = st(l);
  l.voortgang?.(Math.min(1, (s.eerste.size + s.uitlegTel) / (balkTotaal() + s.uitlegTotaal)));
};
/** Een stap van de uitleg is af: de balk loopt mee (onthouden voor verdergaan). */
const uitlegStap = (l: Lesgids) => {
  const s = st(l);
  s.uitlegTel++;
  /* Eerst de balk, dan bewaren (30 nov 2026): anders bewaarde de stand de balk van 1 stap eerder. Ook het totaal van de
     uitleg wordt onthouden, zodat de balk bij verdergaan precies even ver staat (15.75). */
  balk(l);
  l.onthoud?.("uitlegTotaal", s.uitlegTotaal);
  l.onthoud?.("uitleg", s.uitlegTel);
};

function noteer(l: Lesgids, vraag: string, uit: Uitkomst, telt = true): Uitkomst {
  const s = st(l);
  if (telt && !s.eerste.has(vraag)) s.eerste.set(vraag, uit);
  /* Een sleutel per vraag is maar 1 keer te verdienen (15.52, 15.55; zoals noteer in squla-extra-basis.ts): alleen als deze
     vraag de EERSTE keer in 1 keer goed was. `gehad` wordt niet gewist (ook niet als de proef mislukt en de vragen van de
     proef terugkomen). De uitlegvraag (`telt` = false) geeft geen sleutel: hij hoort niet bij de vragen van de les. */
  const eerstKeer = telt && uit === "goed" && !s.gehad.has(vraag);
  if (telt) s.gehad.add(vraag);
  balk(l);
  const fouten = s.vraagFouten.get(vraag) ?? [];
  s.vraagFouten.delete(vraag);
  s.alleDenkfouten.push(...fouten);
  /* Verdergaan waar je was (15.53): na elke vraag onthouden waar het kind is, ook na de uitlegvraag (komt het kind daarna
     terug, dan gaat het verder bij vraag 1; de uitleg is al gedaan). Tijdens de proef pas als de proef gehaald is: mislukt
     hij, dan komen de vragen van de proef in de les opnieuw. */
  if (telt && s.proefStap) s.proefStap.push([vraag, uit, fouten]);
  else l.stap?.(hervatId(vraag), uit, fouten);
  if (typeof window === "undefined") return uit;
  const naam = { goed: "goed in één keer", naFout: "goed na een fout", samen: "samen gedaan" } as const;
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

/** De stand bewaart alleen letters, cijfers en _.:- (hervatstand.ts); andere tekens in de vraag-id worden "_". Alleen voor de stand. */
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
  balk(l);
  return al;
}

/** "Volgende keer gaat het nog beter" alleen als de helft of meer niet in 1 keer goed was (15.13 punt 3). */
function veelFouten(l: Lesgids): boolean {
  const alle = [...st(l).eerste.values()];
  return alle.length > 0 && alle.filter((x) => x !== "goed").length * 2 >= alle.length;
}

/* ---------- het vaste rijtje (zelfde regels als de gouden lessen klok en Tellen) ---------- */

/* Ronde 45: de reactie met het aantal heeft per vraag een nieuw rijtje; met een vaste sleutel ("reactie") onthoudt de les de
   vorige zin over alle vragen, dus nooit 2 keer achter elkaar dezelfde zin met een ander getal. */
function kies(l: Lesgids, r: Rijtje, zonder: number[] = [], sleutel: Rijtje | string = r): string {
  const s = st(l);
  s.zinNr++;
  const vorige = s.vorige.get(sleutel) ?? -1;
  const robotMag = s.zinNr - s.robotNr > 6;
  /* "Nakijken" hooguit 2 keer per les, in lof, momenten en reacties samen (kind-test punt 19). */
  const nakijkOp = s.nakijk >= 2;
  const mag = r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !zonder.includes(i) && (robotMag || !r.robot.includes(i)) && !(nakijkOp && NAKIJK.test(r.zinnen[i])));
  const keuze = mag.length ? mag : r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !zonder.includes(i));
  const i = keuze[Math.floor(Math.random() * keuze.length)] ?? 0;
  s.vorige.set(sleutel, i);
  if (r.robot.includes(i)) s.robotNr = s.zinNr;
  if (NAKIJK.test(r.zinnen[i])) s.nakijk++;
  return r.zinnen[i];
}

const woord = (z: string) => z.split(/[\s,:!.]/)[0].toLowerCase();
/* De zinnen die vroeger "nagekeken" zeiden (19 nov 2026: het woord is weg; zie WAS_NAKIJKEN). */
const NAKIJK = WAS_NAKIJKEN;

/** Lof bij goed in 1 keer: een speciaal moment, soms de naam, anders een lofzin; daarna wat er gesplitst is (draaiboek: lof met de 2 delen). */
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
  /* "Goed gekozen!" past niet bij slepen (14.35; keuring punt 4); "Dat heb je goed gezien" alleen bij kijkvragen. */
  lof ??= kies(l, LOF, [LOF_KIJK_INDEX, ...LOF.zinnen.map((z, i) => (/gekozen/i.test(z) ? i : -1)).filter((i) => i >= 0), ...alleenBijKeuze(l, LOF)]);
  /* Lof en reactie beginnen niet allebei met hetzelfde woord, nooit 2 keer "Ja" (BLIEPO-KARAKTER.md §2). */
  const zonder = reactie.zinnen.map((_, i) => i).filter((i) => woord(reactie.zinnen[i]) === woord(lof));
  /* Ook "ja" midden in de lofzin telt ("Even kijken… ja, goed!"; kind-test punt 13). */
  if (/\bja\b/i.test(lof)) zonder.push(...jaIndex);
  /* Een robotreactie hooguit 1 keer per les (keuring Tellen, 9 nov). */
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

/* ---------- DE VERDER-PIJL (15.27, zoals de andere gouden lessen) ---------- */

/**
 * Bliepo zegt een stuk tekst; de les gaat ±0,7 s na de stem vanzelf door. De pijl staat erbij; een tik = meteen door.
 * Alles in 1 aanroep is 1 stuk (de zinnen staan onder elkaar).
 */
async function zegDoor(l: Lesgids, ...zinnen: string[]): Promise<boolean> {
  zinnen = zinnen.filter(Boolean);
  if (!zinnen.length) return false;
  log(l, "pijl-door", { zin: zinnen.join(" ") });
  const p = l.verder();
  const z = zeg(l, ...zinnen);
  z.catch(() => {});
  const wie = await Promise.race([z.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
  if (wie === "getikt") {
    log(l, "pijl-getikt");
    return true;
  }
  log(l, "zin-klaar");
  const tik = await Promise.race([l.wacht(DOOR_NA_MS).then(() => false), p.then(() => true)]);
  if (tik) log(l, "pijl-getikt");
  return tik;
}

/**
 * De reactie bij een fout in 2 stukken: de eerste zin (wat het kind deed), dan de hint of de uitleg. In 1 stuk was de
 * tekst te lang voor het vaste tekstvak en werd Bliepo kleiner (15.30; gemeten 10 nov 2026, 22 keer per les).
 */
async function zegInStukken(l: Lesgids, fz: string[]) {
  await zegDoor(l, fz[0]);
  if (fz.length > 1) await zegDoor(l, ...fz.slice(1));
}

/** Voor de eigen test: wat de les nu vraagt (window.__phaser.splitsTaak). Verandert niets aan de les. */
let haakNr = 0;
function haak(info: Record<string, unknown> | null) {
  if (typeof window === "undefined") return;
  window.__phaser = { ...window.__phaser, splitsTaak: info ? { ...info, n: ++haakNr } : null } as typeof window.__phaser;
}

/* ---------- het beeld (zelfde tekeningen en plekken als de oude les) ---------- */

type S1St = S1Stand;
let s1Nr = 0;
const nieuw = <T extends object>(x: T) => ({ ...x, nr: ++s1Nr });

/**
 * Waar het handje begint: bij een ding dat ECHT nog in het hoopje ligt (keuring punt 9). Het splitsvlak geeft die plek
 * in punten van de pagina (window.__phaser.s1Punt); die rekenen we terug naar punten van het vlak (980 × 720). Lukt dat
 * niet, dan de vaste plek `i` in het hoopje.
 */
function hoopVan(spec: S1Spec, i: number): Punt {
  if (typeof window !== "undefined") {
    try {
      const p = (window as unknown as { __phaser?: { s1Punt?: () => Punt } }).__phaser?.s1Punt?.();
      const c = [...document.querySelectorAll("canvas")].find((x) => {
        const r = x.getBoundingClientRect();
        return r.width > 300 && Math.abs(r.width / r.height - 980 / 720) < 0.05;
      });
      if (p && c) {
        const r = c.getBoundingClientRect();
        return { x: ((p.x - r.left) * 980) / r.width, y: ((p.y - r.top) * 720) / r.height };
      }
    } catch {
      /* dan de vaste plek */
    }
  }
  return hoopPlek(spec, i);
}

/** Waar ding `i` in het hoopje ligt (zelfde rekensom als het splitsvlak, squla-splitsen-s1.ts). */
function hoopPlek(spec: S1Spec, i: number): Punt {
  const t = spec.tray;
  const stap = t.stap ?? t.dia * 1.14;
  const rij = Math.floor(i / t.per);
  const inRij = Math.min(t.per, spec.n - rij * t.per);
  const col = i % t.per;
  return { x: t.x + (col - (inRij - 1) / 2) * stap, y: t.y + rij * stap * 0.96 };
}

/** Het dak van het huisje met dingen is zoveel keer hoger dan gewoon (apex van y 93 naar y 20 in het vlak van 980 × 720). */
const DAK_HOOG = 1.355;

/** Het huisje met dingen (vraag 1–9, en het voorbeeld van de uitleg). `la` / `lb` = het getal onder het vak ("?" = nog open). */
function huisOpbouw(v: HuisVraag) {
  const { tot, deel, vw, zak } = v;
  const rest = tot - deel;
  const [HX, HY, HB] = [490, 300, 640];
  const zx = [HX - 160, HX + 160];
  const kx = v.links ? zx : [zx[1], zx[0]];
  const id = `gouden-huis-${v.id}`;
  const beeld = (o: { la?: string; lb?: string; top?: string } = {}): Beeld => ({
    id,
    delen: [
      /* Een hoger dak (19 nov 2026, keuring): de bovenste pionnen en ballen staken door de dakrand. DAK_HOOG maakt de
         zolder hoger; het hoopje ligt nu helemaal binnen het dak (zie tray hieronder). */
      { s: "huisje", id: "huis", x: HX, y: HY, b: HB, top: o.top ?? "", links: "", rechts: "", dakHoog: DAK_HOOG },
      /* De getallen onder de vakken in de kleur van hun vak (2.1); als hex, want het splitsvlak zet deze kleur zo op de
         tekst (met "paars" werd het getal wit, zoals in de oude les; zie KEUZES-VOOR-SARA.md Ronde 21). */
      { s: "tekst", id: "la", t: o.la ?? String(deel), x: kx[0], y: 596, grootte: 60, kleur: KLEUR[KA] },
      { s: "tekst", id: "lb", t: o.lb ?? "?", x: kx[1], y: 596, grootte: 60, kleur: KLEUR[KB] },
      ...(zak ? ([{ s: "ding", id: "zak", vw: "zak", x: kx[1], y: 425, maat: 210 }] as Deel[]) : []),
    ],
  });
  /** Klaar: het andere deel onder het vak en het totaal in het dak (draaiboek stap 8: het totaal staat boven). */
  const klaar = () => beeld({ lb: String(rest), top: String(tot) });
  /* Bij 2 rijen iets kleiner en dichter bij elkaar (was dia 66, stap 75, y 192): zo blijven de buitenste dingen van de
     bovenste rij binnen de schuine dakrand. 1 rij (5 of minder) blijft zoals hij was. */
  const dia = tot <= 5 ? 84 : 62;
  const zones: S1Zone[] = [
    { id: "a", x: kx[0], y: 424, b: 300, h: 226, kl: KA, per: 4, dia: 68 },
    { id: "b", x: kx[1], y: 424, b: 300, h: 226, kl: KB, per: 4, dia: 68 },
  ];
  const spec = (o: { oplossing?: number[]; fout?: number[]; route?: [number, number][] } = {}): S1Spec =>
    nieuw({
      soort: "dingen" as const,
      vw,
      n: tot,
      tray: tot <= 5 ? { x: HX, y: 248, per: 5, dia } : { x: HX, y: 196, per: 5, dia, stap: 68 },
      zones,
      oplossing: o.oplossing ?? [deel, rest],
      fout: o.fout ?? (deel === rest ? [tot, 0] : [rest, deel]),
      route: o.route ?? Array.from({ length: tot }, (_, i) => [i, i < deel ? 0 : 1] as [number, number]),
    });
  return { beeld, klaar, spec, zones, rest };
}

/** De 3 huisjes met een leeg vakje (vraag 10). */
function parenOpbouw(v: ParenVraag) {
  const HX = [170, 490, 810];
  const [HY, HB] = [300, 260];
  const rests = v.paren.map(([t, d]) => t - d);
  const n = rests.reduce((x, y) => x + y, 0);
  const beeld: Beeld = { id: `gouden-${v.id}`, delen: v.paren.map(([t, d], i) => ({ s: "huisje", id: `h${i}`, x: HX[i], y: HY, b: HB, top: String(t), links: String(d), rechts: "", kleuren: { links: KA, rechts: KB } }) as Deel) };
  const zones: S1Zone[] = v.paren.map((_, i) => ({ id: `z${i}`, x: HX[i] + 65, y: HY + 50, b: 118, h: 96, kl: KB, per: 2, dia: 46, leeg: "?" }));
  const spec = (): S1Spec =>
    nieuw({
      soort: "dingen" as const,
      vw: "tennisbal",
      kleur: KB,
      n,
      tray: { x: 490, y: 560, per: Math.min(n, 10), dia: 62 },
      zones,
      oplossing: rests,
      fout: [rests[1], rests[0], rests[2]],
      route: rests.flatMap((r, h) => Array.from({ length: r }, (_, k) => [rests.slice(0, h).reduce((x, y) => x + y, 0) + k, h] as [number, number])),
    });
  return { beeld, spec, zones, rests, n };
}

/** De doos van 10 met een doek (vraag 11–15). */
function tienOpbouw(v: TienVraag) {
  const rest = 10 - v.zicht;
  const beeld = (klaar: boolean): Beeld => ({
    id: `gouden-${v.id}`,
    delen: [
      { s: "tienvak", id: "doos", x: 490, y: 205, vw: "ei", n: v.zicht, doek: rest, eierdoos: true },
      { s: "tekst", id: "lv", t: klaar ? String(rest) : "?", x: 490, y: 520, grootte: 48, kleur: "#ffffff" },
    ],
  });
  const zones: S1Zone[] = [{ id: "onder", x: 490, y: 412, b: 470, h: 164, kl: KB, per: 5, dia: 70 }];
  const spec = (): S1Spec =>
    nieuw({
      soort: "dingen" as const,
      vw: "ei",
      echt: true,
      kleur: KB,
      n: 10,
      tray: { x: 490, y: 594, per: 5, dia: 70, stap: 80 },
      zones,
      oplossing: [rest],
      fout: [rest + 1],
      route: Array.from({ length: rest }, (_, i) => [i, 0] as [number, number]),
    });
  const onder = Array.from({ length: rest }, (_, i) => `doos.${v.zicht + i}`);
  return { beeld, spec, zones, rest, onder };
}

/** Een nieuw beeld: de zin van de vorige vraag weg (LESRECEPT, geleerd bij Tellen), alles schoon, het geluidje. */
function toonBeeld(l: Lesgids, beeld: Beeld, spec: S1Spec, geluid = true) {
  const s = st(l);
  const zelfde = s.huidig === beeld.id;
  s.huidig = beeld.id;
  zet(l, { beeld, s1: spec, actief: false, licht: [], goedIds: [], uit: [], toon: [], hand: null });
  if (geluid && !zelfde) speelLesgeluid("verschijn");
}

/* ---------- slepen: wachten tot het klaar is, met het hulphandje ---------- */

type Wacht = {
  spec: S1Spec;
  /** Wanneer nakijken: vanzelf (alles ligt) of met het vinkje (`vinkje`). */
  klaar: (s: S1St) => boolean;
  vinkje?: boolean;
  /** Waar het handje heen wijst (alleen een LEEG vak; nooit een antwoord, 15.17). */
  hand: (s: S1St | null) => Hand | null;
  /** De korte zin bij het handje (de eerste keer, met een aanmoediging ervoor); een functie als hij van de stand afhangt. */
  handZin: string | (() => string);
  /** De zin van Bliepo die nu loopt: het handje komt pas ± 6 s nadat die klaar is. */
  zin: Promise<void>;
  /** Iets zeggen bij een tussenstand (alleen in de uitleg). */
  bijStand?: (s: S1St) => void;
  /** Hoe lang rust voor het vanzelf nakijken (standaard NAKIJK_MS). */
  rust?: number;
  /** Vangnet: als deze belofte klaar is, stopt het wachten (de uitleg doet het dan voor). */
  stop?: Promise<unknown>;
  /**
   * De stand bij het begin, als er al iets in de vakken ligt (proef na een fout, samen voordoen). Alleen voor het handje:
   * het moet de echte stand lezen (keuring punt 1). Nakijken gebeurt pas na een sleep van het kind.
   */
  begin?: S1St;
  /** Geen aanmoediging bij het handje (als er iets verkeerd ligt; keuring punt 5). */
  zonderAanmoediging?: () => boolean;
  /** Voor de eigen test: wat voor opdracht dit is (vraag, uitleg, anders, samen) en de hoeveelste poging. */
  wat?: string;
  poging?: number;
};

/** Van het hoopje naar het eerste lege vak, of alleen "pak er een" als er geen leeg vak meer is. */
/** Een stand die het vlak nog niet gemeld heeft (na een `auto` van Bliepo, of de stand van de vorige poging). */
const stand = (tel: number[], los: number): S1St => ({ soort: "s1stand", tel, waarden: [], los });

function handNaarLeeg(spec: S1Spec, s: S1St | null, sleutel: string): Hand | null {
  const tel = s?.tel ?? spec.zones.map(() => 0);
  const los = s ? s.los : spec.n;
  if (los <= 0) return null;
  const van = hoopVan(spec, 0);
  const leeg = spec.zones.findIndex((_, j) => (tel[j] ?? 0) === 0);
  return { van, naar: leeg >= 0 ? { x: spec.zones[leeg].x, y: spec.zones[leeg].y } : null, sleutel: `${sleutel}-${leeg}-${los}` };
}

async function wachtSleep(l: Lesgids, o: Wacht): Promise<S1St> {
  const STOP = { soort: "stop" } as const;
  const gestopt = o.stop ? o.stop.then(() => STOP) : new Promise<typeof STOP>(() => {});
  const s = st(l);
  let laatste: S1St | null = null;
  let klok: ReturnType<typeof setTimeout> | undefined;
  let handGezegd = false;
  let klaarMetZin = false;
  let weg = false;
  /* Alleen het vlak aanpassen als het handje er echt staat: elke aanpassing tekent het lesscherm opnieuw, en dat mag
     niet bij elke sleepbeweging gebeuren (HARDE REGEL 7). */
  let handAan = false;
  const armeer = () => {
    clearTimeout(klok);
    if (!klaarMetZin || weg) return;
    klok = setTimeout(() => {
      if (weg) return;
      const h = o.hand(laatste ?? o.begin ?? null);
      if (h) {
        log(l, "aanwijzing", { hand: h.naar ? "sleep" : "pak" });
        handAan = true;
        zet(l, { hand: h });
        if (!handGezegd) {
          handGezegd = true;
          /* Ronde 15: bij een opdracht komt de aanmoediging samen met het hulphandje; het kind moet slepen, niet nadenken (14.35). */
          const hz = typeof o.handZin === "function" ? o.handZin() : o.handZin;
          const aan = o.zonderAanmoediging?.() ? "" : `${variant("aanmoedig", AANMOEDIG_SLEPEN)} `;
          void zeg(l, `${aan}${hz}`).catch(() => {});
        }
      }
      /* Ligt er bij de doos al iets in het vak, dan komt er niets: het vinkje oplichten lokte een tik uit terwijl het kind
         nog bezig was (kind-test punt 8). */
    }, AANWIJZING_MS);
  };
  void o.zin.then(
    () => {
      klaarMetZin = true;
      armeer();
    },
    () => {},
  );
  zet(l, { actief: true, hand: null });
  zetTestAntwoord(null);
  haak({ soort: o.vinkje ? "sleepVinkje" : "sleep", wat: o.wat ?? "vraag", poging: o.poging ?? 1, vraag: `${o.wat ?? "vraag"}-${s.vraag}` });
  const handWeg = () => {
    if (!handAan) return;
    handAan = false;
    zet(l, { hand: null });
  };
  let p = l.wachtOpVlak<S1St>("s1stand");
  try {
    for (;;) {
      if (laatste && o.klaar(laatste)) {
        const wacht = o.vinkje ? l.knoppen(["controleer"]).then(() => null) : l.wacht(o.rust ?? NAKIJK_MS).then(() => null);
        /* Het vinkje legt het lesscherm zelf 1 keer uit ("Klaar? Tik dan op het vinkje."; 3.15). Geen 2e uitleg van de les
           (keuring punt 2). */
        if (o.vinkje) s.vinkjeUitgelegd = true;
        const r = await Promise.race([wacht, p, gestopt]);
        if (r === null || r.soort === "stop") break;
        laatste = r;
      } else {
        const r = await Promise.race([p, gestopt]);
        if (r.soort === "stop") break;
        laatste = r;
      }
      p = l.wachtOpVlak<S1St>("s1stand");
      klaarMetZin = true;
      handWeg();
      if (laatste) o.bijStand?.(laatste);
      armeer();
    }
  } finally {
    weg = true;
    clearTimeout(klok);
    haak(null);
    zet(l, { actief: false, hand: null });
  }
  const uit = laatste ?? { soort: "s1stand" as const, tel: o.spec.zones.map(() => 0), waarden: [], los: o.spec.n };
  log(l, "gesleept", { tel: uit.tel, los: uit.los });
  return uit;
}

/** Bliepo legt de eerste `t` stappen van de route zelf (samen voordoen, uitleg). */
async function legZelf(l: Lesgids, spec: S1Spec, van: number, tot: number) {
  for (let t = van; t <= tot; t++) {
    zet(l, { s1: { ...spec, auto: t } });
    await l.wacht(LEG_MS);
  }
}

/* ---------- de fout: wat Bliepo zegt (uit de fouttabel) ---------- */

/**
 * Elke zin heeft varianten (18 november 2026); de kiezer neemt nooit 2 keer achter elkaar dezelfde, ook niet over vragen heen.
 *   1e keer: eerste zin (wat er nu ligt of wat het kind koos) + hint.
 *   2e keer: eerste zin + uitleg; of, bij 2 keer dezelfde denkfout, "weer" + een andere uitleg; of, bij hetzelfde antwoord
 *   2 keer, "Er liggen weer …" / "Je koos weer …" (`o.weer`) + uitleg. Bij 1 vraag komt "dichtbij" of "bijna" hooguit 1 keer.
 */
function foutZinnen(l: Lesgids, f: Fout, poging: 1 | 2, eerder: Fout | null, o: { zelfdeAntwoord: boolean; weer: string[]; eersteZin: string }): string[] {
  if (!f.v) {
    /* Denkfout niet duidelijk (komt in deze les niet voor): een zin uit het vaste rijtje en de algemene hint. */
    const eerste = f.eerste || kies(l, ONDUIDELIJK, poging === 2 ? [ONDUIDELIJK_NOG_1_KEER] : []);
    return poging === 1 ? [eerste, f.hint] : [eerste, f.uitleg];
  }
  const anders = (a: string) => (z: string) => !deeltStuk(a, z, 4);
  if (poging === 1) {
    const eerste = variant("eerste", f.v.eerste);
    return [eerste, variant("hint", f.v.hint, anders(eerste))];
  }
  /* "Weer" alleen als Bliepo de 1e keer al zei wat er mis was (niet bij een noot; geleerd bij Tellen). */
  if (eerder !== null && (eerder.soort ?? eerder.code) === (f.soort ?? f.code) && !eerder.noot && f.v.weerEerste.length > 0) {
    const weer = variant("weer", f.v.weerEerste);
    return [weer, variant("uitleg", f.v.weerUitleg, anders(weer))];
  }
  const eerste = o.zelfdeAntwoord && o.weer.length ? variant("weerGekozen", o.weer) : variant("eerste", tweedeEerste(f, o.eersteZin));
  return [eerste, variant("uitleg", f.v.uitleg, anders(eerste))];
}

/**
 * Per zin licht precies op waar Bliepo dan over praat (29 november 2026, Sara: geen rondje om het hele voorwerp, maar
 * sterk oplichten van het deel zelf: de ballen, de doek, het getal).
 */
async function zegEnWijs(l: Lesgids, fz: string[], doel: (zin: string) => string[]) {
  /* S89 (Sara, 2 dec 2026): noemen de zinnen van 1 tekst iets anders ("Kijk naar het getal onder het paarse vak. De rest
     gaat naar het oranje vak."), dan zin voor zin, zodat precies dat ding oplicht terwijl Bliepo het zegt (was: de hele
     tekst met het licht van de 1e zin, of alles tegelijk). Noemen ze hetzelfde, dan blijft de tekst heel. */
  fz = fz.flatMap((z) => {
    const los = losseZinnen(z);
    return new Set(los.map((x) => doel(x).join())).size > 1 ? los : [z];
  });
  for (const z of fz) {
    zet(l, { licht: doel(z) });
    await zegInStukken(l, [z]);
  }
  zet(l, { licht: [] });
}

/** Bij het huisje: de dingen in het genoemde vak en het getal onder het paarse vak. */
const wijsHuis = (z: string): string[] => {
  /* Gaat de zin over het getal onder het vak, dan licht alleen dat getal op. */
  if (/onder het paarse vak|getal eronder/i.test(z)) return ["la"];
  const uit: string[] = [];
  if (/paarse vak/i.test(z)) uit.push("s1zone.0");
  if (/oranje vak|de zak/i.test(z)) uit.push("s1zone.1");
  /* S89: "Zoveel pionnen horen daar." / "Daar horen dus 2 pionnen in.": "daar" is hier altijd het paarse vak. */
  if (!uit.length && /\bdaar\b/i.test(z)) uit.push("s1zone.0");
  return uit;
};

/** S89 bij "hoeveel pionnen samen?": het paarse vak, het oranje vak, of allebei ("allebei de vakken", "alle pionnen"). */
const wijsTotaal = (z: string): string[] => [...(/paarse|allebei|alle pionnen/i.test(z) ? ["s1zone.0"] : []), ...(/oranje|allebei|alle pionnen/i.test(z) ? ["s1zone.1"] : [])];

/** Bij de doos: de doek, de ballen die je ziet, of de ballen die het kind in het vak legde. */
const wijsTien = (z: string, zicht: number): string[] => {
  const zien = Array.from({ length: zicht }, (_, i) => `doos.${i}`);
  const doek = ["doos-doek"];
  const uit: string[] = [];
  if (/doek|niet ziet|niet zie|ontbreken/i.test(z)) uit.push(...doek);
  if (/zie je al|je al ziet|al ziet|die je ziet|je ziet\b|als je ziet|Wat je ziet/i.test(z) && !/niet ziet/i.test(z)) uit.push(...zien);
  if (!uit.length && /doos|passen/i.test(z)) uit.push(...zien, ...doek);
  if (!uit.length && /legde|in het vak|\bbal(len)?\?|Ik tel|^Bijna|^\{/i.test(z)) uit.push("s1zone.0");
  return uit;
};

function foutMoment(l: Lesgids, vraag: string, antwoord: string, f: Fout, poging: number) {
  const s = st(l);
  /* Geen fout-geluidje en geen rood op de keuze; alleen Bliepo's scherm kleurt rood (5.3). De dingen schudden even. */
  bliepoScherm("fout");
  zet(l, { fout: ++s.fout, hand: null });
  s.opRij = 0;
  legDenkfoutVast(l, { vraag, antwoord, denkfout: f.code, poging });
}

function goedMoment(l: Lesgids, extra: Partial<GoudenSplitsProps> = {}) {
  const s = st(l);
  speelLesgeluid("goed");
  bliepoScherm("goed");
  zet(l, { goed: ++s.goed, licht: [], hand: null, ...extra });
}

/** De opdracht: 1 uiting, de eerste keer met hoe je sleept (knop-uitleg 1 keer per les, 3.15). */
function opdrachtZin(l: Lesgids, zinnen: string[]): Promise<void> {
  const s = st(l);
  const uitleg = s.sleepUitgelegd ? [] : [ZIN.sleepUitleg];
  s.sleepUitgelegd = true;
  log(l, "opdrachtzin", { zin: [...zinnen, ...uitleg].join(" ") });
  /* Bij een opdracht staat er geen pijl (15.27); slepen tijdens de zin telt. */
  l.verderWeg?.();
  const z = zeg(l, [...zinnen, ...uitleg].join(" "));
  z.catch(() => {});
  void z.then(() => log(l, "vraag-klaar"), () => {});
  return z;
}

/** Een opdrachtzin zonder knop-uitleg (samen voordoen): geen pijl. */
function zegOpdracht(l: Lesgids, zin: string): Promise<void> {
  log(l, "opdrachtzin", { zin });
  l.verderWeg?.();
  const z = zeg(l, zin);
  z.catch(() => {});
  return z;
}

/**
 * Vangnet bij het samen voordoen (LESRECEPT, geleerd bij Splitsen en Meer-minder): na 20 s zonder sleep legt Bliepo
 * het laatste zelf. Elke sleep zet de tijd terug.
 */
function vangnetKlok(l: Lesgids) {
  let klaar = () => {};
  const stop = new Promise<void>((r) => (klaar = r));
  let klok = setTimeout(() => {
    log(l, "vangnet", {});
    klaar();
  }, VANGNET_MS);
  return {
    stop,
    opnieuw: () => {
      clearTimeout(klok);
      klok = setTimeout(() => {
        log(l, "vangnet", {});
        klaar();
      }, VANGNET_MS);
    },
    weg: () => clearTimeout(klok),
  };
}

/**
 * Een lange opdracht (3 of 4 zinnen): de beschrijving van het beeld eerst als eigen stuk (vanzelf door), dan de opdracht
 * zelf. Anders past het stuk niet in het vaste tekstvak en wordt Bliepo kleiner (15.30; geleerd bij Meten). Zelfde zinnen.
 */
async function beschrijving(_l: Lesgids, zinnen: string[]): Promise<string[]> {
  /* Zinnen die bij elkaar horen blijven samen op 1 scherm (Sara, 2 dec 2026): niet meer eerst een stuk apart (eierdoos,
     huisje met zak). Bliepo zegt ze 1 voor 1; het oplichten volgt de zin die hij zegt. */
  return zinnen;
}

/** Hoeveelste opdracht van deze soort (huisje, huisje met zak, doos): de opdrachtzin wordt daarna korter (kind-test punt 17). */
function keerVan(l: Lesgids, v: Sleepvraag): number {
  const s = st(l);
  const sleutel = v.soort === "huis" ? (v.zak ? "zak" : "huis") : v.soort;
  const k = s.soortKeer.get(sleutel) ?? 0;
  s.soortKeer.set(sleutel, k + 1);
  return k;
}

/* ---------- vraag 1–9: het huisje ---------- */

type Proef = { fouten: number };

/** Een huisje. `proef`: de proef na Ja (draaiboek §3 A: de dingen blijven liggen na een fout; 2 fouten = de uitleg). */
async function huisVraag(l: Lesgids, v: HuisVraag, eersteVraag: boolean, proef: Proef | null): Promise<Uitkomst | "gestopt"> {
  const s = st(l);
  s.vraag++;
  const b = huisOpbouw(v);
  let spec = b.spec();
  toonBeeld(l, b.beeld(), spec);
  /* De opdracht komt met het nieuwe beeld, ±0,7 s na het einde van de vorige zin (15.27). */
  await l.wacht(150);
  let eerder: Fout | null = null;
  let eersteP = -1;
  let eersteZin = "";
  let zinnen = await beschrijving(l, opdracht(v, keerVan(l, v)));
  let vorige: S1St | undefined;
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    const z = opdrachtZin(l, zinnen);
    /* In de proef blijven de dingen na een fout liggen: dan langer rust voor het nakijken, zodat het kind er een paar kan
       schuiven (kind-test punt 3). */
    const schuif = !!proef && poging === 2;
    const rust = schuif ? NAKIJK_SCHUIF_MS : NAKIJK_MS;
    /* Het handje leest de echte stand (keuring punt 1): ligt alles al in de vakken (proef na een fout), dan wijst het van
       het vak met te veel naar het andere vak, met een zin die daarbij past. Anders van het hoopje naar een leeg vak. */
    const schuifHand = (q: S1St | null): { hand: Hand; zin: string } | null => {
      if (!q || q.los > 0 || q.tel[0] === v.deel) return null;
      const meer = q.tel[0] > v.deel;
      return {
        hand: { van: { x: b.zones[meer ? 0 : 1].x, y: b.zones[meer ? 0 : 1].y }, naar: { x: b.zones[meer ? 1 : 0].x, y: b.zones[meer ? 1 : 0].y }, sleutel: `schuif-${v.id}-${q.tel.join("")}` },
        zin: meer ? ZIN.schuifNaarAnder(v) : ZIN.schuifNaarPaars(v),
      };
    };
    let huidig: S1St | null = vorige ?? null;
    const x = await wachtSleep(l, {
      spec,
      begin: schuif ? vorige : undefined,
      klaar: (q) => q.los === 0,
      rust,
      hand: (q) => {
        huidig = q;
        return schuifHand(q)?.hand ?? handNaarLeeg(spec, q, v.id);
      },
      handZin: () => schuifHand(huidig)?.zin ?? variant("hand", ZIN.hand(v.vw)),
      zonderAanmoediging: () => !!schuifHand(huidig),
      zin: z,
      poging,
    });
    vorige = x;
    void l.zeg().catch(() => {});
    const p = x.tel[0];
    if (p === v.deel) {
      goedMoment(l, { beeld: b.klaar() });
      if (poging === 1) {
        const lof = lofZinnen(l, SPLITSREACTIE_WARM(v.tot, v.deel, b.rest), SPLITSREACTIE_JA, SPLITSREACTIE_ROBOT, eersteVraag);
        log(l, "reactie", { soort: "goed", vraag: v.id, zin: lof.join(" ") });
        await zegDoor(l, lof.join(" "));
        return noteer(l, v.id, "goed");
      }
      const zb = bevestig(l);
      log(l, "reactie", { soort: "goed-na-fout", vraag: v.id, zin: zb });
      await zegDoor(l, zb);
      return noteer(l, v.id, "naFout");
    }
    const f = huisFout(v, p);
    foutMoment(l, v.id, `${p}+${v.tot - p}`, f, poging);
    if (proef && ++proef.fouten >= 2) {
      /* Draaiboek §3 A.4: de 2e fout in de proef gaat vanzelf door naar de hele les; het antwoord wordt niet gezegd. */
      const pe = variant("eerste", tweedeEerste(f, eersteZin));
      log(l, "reactie", { soort: "proef-stop", vraag: v.id, denkfout: f.code, zin: `${pe} ${ZIN.proefLastig}` });
      s.vraagFouten.delete(v.id);
      await zegDoor(l, pe, ZIN.proefLastig);
      return "gestopt";
    }
    /* Hetzelfde foute antwoord 2 keer: niet 2 keer dezelfde eerste zin (BLIEPO-KARAKTER.md §2). */
    const fz = foutZinnen(l, f, poging, eerder, { zelfdeAntwoord: p === eersteP, weer: weerGelegd(p, v.vw), eersteZin }).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x: x.tel, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      /* Vanzelf door (15.27); het draaiboek wacht hier op de pijl, 15.27 gaat voor. */
      await zegEnWijs(l, fz, wijsHuis);
      eerder = f;
      eersteP = p;
      eersteZin = fz[0];
      if (proef) {
        /* S15/S16 (keurder B, 1 dec 2026): zei de hint al "In het paarse vak horen 2 pionnen.", dan niet direct nog eens. */
        const po = ZIN.proefOpnieuw(v);
        const kop = po.split(/(?<=\.)\s+/)[0];
        zinnen = [fz.join(" ").includes(kop) ? po.slice(kop.length).trim() : po];
      }
      else {
        /* Draaiboek §3 F.2: na de pijl gaan de vakken leeg en zegt de tutor de opdracht kort opnieuw. */
        spec = b.spec();
        zet(l, { s1: spec });
        zinnen = [opnieuw(v, variant("opnieuw", OPNIEUW_BEGIN))];
      }
      continue;
    }
    /* 2e fout (15.11): uitleg bij de denkfout, dan samen voordoen; de les gaat door. */
    await zegEnWijs(l, fz, wijsHuis);
    await samenHuis(l, v, b);
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

/** Samen voordoen (draaiboek §3 F.6, het handje van Synthesis): Bliepo legt het ene deel klaar, het kind sleept de rest. */
async function samenHuis(l: Lesgids, v: HuisVraag, b: ReturnType<typeof huisOpbouw>) {
  const spec = b.spec();
  zet(l, { s1: { ...spec, auto: 0 }, actief: false, licht: [] });
  await zegDoor(l, variant("samenHelp", ZIN.samenHelp));
  await legZelf(l, spec, 1, v.deel);
  log(l, "samen", { vraag: v.id });
  /* 15.67 (30 nov 2026): het vak dat Bliepo noemt licht op ("Ik leg er 2 in het paarse vak."), zoals in de uitleg. */
  await zegEnWijs(l, [variant("samenDeel", ZIN.samenHuisDeel(v))], wijsHuis);
  /* Nu is alleen het andere vak nog open (29 nov 2026, Sara: anders kon het kind er een pion bij doen en kwam toch "goed"). */
  const slot = { ...spec, auto: v.deel, hulp: { dicht: [0], vast: v.deel } };
  const restZin = variant("samenRest", ZIN.samenHuisRest(v));
  /* 15.67: "Sleep ze naar het oranje vak." Het oranje vak (of de zak) houdt de gele rand tot het kind klaar is. */
  zet(l, { s1: slot, licht: wijsHuis(restZin) });
  const z = zegOpdracht(l, restZin);
  const vn = vangnetKlok(l);
  const x = await wachtSleep(l, {
    spec: slot,
    klaar: (q) => q.los === 0,
    hand: (q) => (q && q.los === 0 ? null : { van: hoopVan(spec, v.tot - 1), naar: { x: b.zones[1].x, y: b.zones[1].y }, sleutel: `samen-${v.id}-${q?.los ?? ""}` }),
    handZin: ZIN.handRest(v),
    zin: z,
    wat: "samen",
    stop: vn.stop,
    bijStand: () => vn.opnieuw(),
  });
  vn.weg();
  zet(l, { licht: [] });
  /* Ging er toch iets in het paarse vak, of deed het kind niets: Bliepo legt het goed (de les gaat altijd door, 15.18). */
  const zelf = x.tel[0] !== v.deel || x.los > 0;
  if (zelf) zet(l, { s1: { ...spec, auto: v.tot } });
  goedMoment(l, { beeld: b.klaar() });
  await zegDoor(l, zelf ? variant("samenZelf", ZIN.samenHuisZelf(v)) : variant("samenKlaar", ZIN.samenHuisKlaar(v)));
}

/* ---------- vraag 10: de 3 huisjes ---------- */

async function parenVraag(l: Lesgids, v: ParenVraag): Promise<Uitkomst> {
  const s = st(l);
  s.vraag++;
  const b = parenOpbouw(v);
  let spec = b.spec();
  toonBeeld(l, b.beeld, spec);
  await l.wacht(150);
  let eerder: Fout | null = null;
  let eersteMis = -1;
  let eersteZin = "";
  let zinnen = opdracht(v, keerVan(l, v));
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    const z = opdrachtZin(l, zinnen);
    const x = await wachtSleep(l, { spec, klaar: (q) => q.los === 0, hand: (q) => handNaarLeeg(spec, q, v.id), handZin: () => variant("hand", ZIN.hand("tennisbal")), zin: z, poging });
    void l.zeg().catch(() => {});
    if (x.tel.every((c, i) => c === b.rests[i])) {
      goedMoment(l);
      if (poging === 1) {
        const lof = lofZinnen(l, PARENREACTIE, PARENREACTIE_JA, 2, false);
        log(l, "reactie", { soort: "goed", vraag: v.id, zin: lof.join(" ") });
        await zegDoor(l, lof.join(" "));
        return noteer(l, v.id, "goed");
      }
      const zb = bevestig(l);
      log(l, "reactie", { soort: "goed-na-fout", vraag: v.id, zin: zb });
      await zegDoor(l, zb);
      return noteer(l, v.id, "naFout");
    }
    const f = parenFout(v, x.tel);
    foutMoment(l, v.id, x.tel.join("-"), f, poging);
    const mis = Math.max(0, x.tel.findIndex((c, j) => c !== b.rests[j]));
    /* "Weer" alleen als het hetzelfde huisje is als de 1e keer (anders klopt "klopt het weer niet" niet). */
    const fz = foutZinnen(l, f, poging, mis === eersteMis ? eerder : null, { zelfdeAntwoord: false, weer: [], eersteZin }).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x: x.tel, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      /* Wat Bliepo noemt licht op: het huisje en de ballen die het kind erin legde (7.8). */
      await zegEnWijs(l, fz, () => [`h${mis}`, `s1zone.${mis}`]);
      eerder = f;
      eersteMis = mis;
      eersteZin = fz[0];
      spec = b.spec();
      zet(l, { s1: spec });
      zinnen = [opnieuw(v, variant("opnieuw", OPNIEUW_BEGIN))];
      continue;
    }
    /* Ook nu licht het huisje op waar Bliepo over praat ("dit huisje"; 7.8). */
    await zegEnWijs(l, fz, () => [`h${mis}`, `s1zone.${mis}`]);
    await samenParen(l, v, b);
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

async function samenParen(l: Lesgids, v: ParenVraag, b: ReturnType<typeof parenOpbouw>) {
  const spec = b.spec();
  zet(l, { s1: { ...spec, auto: 0 }, actief: false, licht: [] });
  await zegDoor(l, variant("samenHelp", ZIN.samenHelp));
  log(l, "samen", { vraag: v.id });
  let t = 0;
  for (let h = 0; h < v.paren.length; h++) {
    zet(l, { licht: [`h${h}`] });
    await zegDoor(l, variant("samenParenHuis", ZIN.samenParenHuis(v.paren[h][0], v.paren[h][1])));
    /* Het allerlaatste balletje laat Bliepo liggen: dat sleept het kind (1 kleine stap, 15.11). */
    const tot = h === v.paren.length - 1 ? b.n - 1 : t + b.rests[h];
    await legZelf(l, spec, t + 1, tot);
    t = tot;
  }
  zet(l, { licht: [] });
  const z = zegOpdracht(l, variant("samenRest", ZIN.samenParenRest));
  const laatste = b.zones[b.zones.length - 1];
  const slot = { ...spec, auto: b.n - 1, hulp: { dicht: b.zones.slice(0, -1).map((_, i) => i), vast: b.n - 1 } };
  zet(l, { s1: slot });
  const vn = vangnetKlok(l);
  const x = await wachtSleep(l, {
    spec: slot,
    klaar: (q) => q.los === 0,
    hand: (q) => (q && q.los === 0 ? null : { van: hoopVan(spec, b.n - 1), naar: { x: laatste.x, y: laatste.y }, sleutel: `samen-${v.id}` }),
    handZin: ZIN.samenParenHand,
    zin: z,
    wat: "samen",
    stop: vn.stop,
    bijStand: () => vn.opnieuw(),
  });
  vn.weg();
  const zelf = !x.tel.every((c, i) => c === b.rests[i]) || x.los > 0;
  if (zelf) zet(l, { s1: { ...spec, auto: b.n } });
  goedMoment(l);
  await zegDoor(l, zelf ? variant("samenZelf", ZIN.samenParenZelf) : variant("samenKlaar", ZIN.samenParenKlaar));
}

/* ---------- vraag 11–15: de doos van 10 met een doek ---------- */

async function tienVraag(l: Lesgids, v: TienVraag): Promise<Uitkomst> {
  const s = st(l);
  s.vraag++;
  const b = tienOpbouw(v);
  let spec = b.spec();
  toonBeeld(l, b.beeld(false), spec);
  await l.wacht(150);
  let eerder: Fout | null = null;
  let eersteN = -1;
  let eersteZin = "";
  let zinnen = await beschrijving(l, opdracht(v, keerVan(l, v)));
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    const z = opdrachtZin(l, zinnen);
    /* Nakijken met het vinkje (zoals de oude les en de vrije opdrachten van het draaiboek, §3 F): vanzelf nakijken zodra
       het aantal klopt zou de opdracht "sleep tot het stopt" maken (KEUZES-VOOR-SARA.md, Ronde 21). */
    const x = await wachtSleep(l, {
      spec,
      klaar: (q) => q.tel[0] >= 1,
      vinkje: true,
      hand: (q) => ((q?.tel[0] ?? 0) === 0 ? { van: hoopVan(spec, 0), naar: { x: b.zones[0].x, y: b.zones[0].y }, sleutel: `${v.id}-leeg` } : null),
      handZin: () => variant("hand", ZIN.handTien),
      zin: z,
      poging,
    });
    void l.zeg().catch(() => {});
    const n = x.tel[0];
    if (n === b.rest) {
      goedMoment(l, { beeld: b.beeld(true), uit: ["doos-doek"], goedIds: b.onder });
      if (poging === 1) {
        /* Bij de eierdoos zijn de getallen wit, zoals de eieren (15.62). */
        const warm = SPLITSREACTIE_WARM(10, v.zicht, b.rest);
        const lof = lofZinnen(l, { ...warm, zinnen: warm.zinnen.map((z) => z.replace(/:(paars|oranje)\}/g, ":wit}")) }, SPLITSREACTIE_JA, SPLITSREACTIE_ROBOT, false);
        log(l, "reactie", { soort: "goed", vraag: v.id, zin: lof.join(" ") });
        await zegDoor(l, lof.join(" "));
        return noteer(l, v.id, "goed");
      }
      const zb = bevestig(l);
      log(l, "reactie", { soort: "goed-na-fout", vraag: v.id, zin: zb });
      await zegDoor(l, zb);
      return noteer(l, v.id, "naFout");
    }
    const f = tienFout(v, n);
    foutMoment(l, v.id, String(n), f, poging);
    /* Hetzelfde aantal 2 keer: "Je legde er weer …" (slepen, niet kiezen; 14.35). Een ander aantal, maar weer 1 ernaast:
       een versie zonder het woord dat Bliepo bij deze vraag al zei (keuring Meten, 10 nov; nu via tweedeEerste). */
    const fz = foutZinnen(l, f, poging, eerder, { zelfdeAntwoord: n === eersteN, weer: weerGelegdTien(n), eersteZin }).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x: n, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      await zegEnWijs(l, fz, (z) => wijsTien(z, v.zicht));
      eerder = f;
      eersteN = n;
      eersteZin = fz[0];
      spec = b.spec();
      zet(l, { s1: spec });
      zinnen = [opnieuw(v, variant("opnieuw", OPNIEUW_BEGIN))];
      continue;
    }
    await zegEnWijs(l, fz, (z) => wijsTien(z, v.zicht));
    await samenTien(l, v, b);
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

async function samenTien(l: Lesgids, v: TienVraag, b: ReturnType<typeof tienOpbouw>) {
  const spec = b.spec();
  zet(l, { s1: { ...spec, auto: 0 }, actief: false, licht: [] });
  await zegDoor(l, variant("samenHelp", ZIN.samenHelp));
  log(l, "samen", { vraag: v.id });
  /* De doek gaat open: nu pas het antwoord in beeld (15.11). */
  zet(l, { uit: ["doos-doek"], goedIds: b.onder });
  await zegDoor(l, variant("samenDeel", ZIN.samenTienDoek(v)));
  await legZelf(l, spec, 1, b.rest - 1);
  const z = zegOpdracht(l, b.rest === 1 ? "Sleep jij het ei naar het vak?" : variant("samenRest", ZIN.samenTienRest));
  const slot = { ...spec, auto: b.rest - 1, hulp: { dicht: [], vast: b.rest - 1 } };
  zet(l, { s1: slot });
  const vn = vangnetKlok(l);
  const x = await wachtSleep(l, {
    spec: slot,
    klaar: (q) => q.tel[0] >= b.rest,
    hand: (q) => ((q?.tel[0] ?? b.rest - 1) >= b.rest ? null : { van: hoopVan(spec, b.rest - 1), naar: { x: b.zones[0].x, y: b.zones[0].y }, sleutel: `samen-${v.id}` }),
    handZin: b.rest === 1 ? "Sleep het ei naar het vak." : ZIN.samenTienHand,
    zin: z,
    wat: "samen",
    stop: vn.stop,
    bijStand: () => vn.opnieuw(),
  });
  vn.weg();
  const zelf = x.tel[0] !== b.rest;
  if (zelf) zet(l, { s1: { ...spec, auto: b.rest } });
  goedMoment(l, { beeld: b.beeld(true), uit: ["doos-doek"], goedIds: b.onder });
  await zegDoor(l, zelf ? variant("samenZelf", ZIN.samenTienZelf(v)) : variant("samenKlaar", ZIN.samenTienKlaar(v)));
}

/* ---------- de uitleg na Nee (draaiboek stap 7 t/m 10) met het voorbeeld van het beginscherm: 5 = 2 en 3 ---------- */

async function uitlegRoute(l: Lesgids) {
  const s = st(l);
  const v = VRAGEN[0] as HuisVraag;
  const b = huisOpbouw(v);
  /* Stap 7: het lege huisje met de 5 pionnen van het beginscherm. Het voorbeeld is 5 = 1 en 4 (niet 2 en 3: dat is
     vraag 1, en een afgerond uitlegvoorbeeld komt niet meteen terug als eerste opgave; 3.23, kind-test punt 6). */
  const route: [number, number][] = [[0, 0], [1, 1], [2, 1], [3, 1], [4, 1]];
  /* fout = oplossing: de automatische speelcontrole doet de uitlegstappen altijd goed (de verkeerde standen test
     scripts/test-splitsen-gouden.mjs apart; daar vangt het vangnet ze op). */
  const spec = b.spec({ oplossing: [1, 4], fout: [1, 4], route });
  const uitlegBeeld = (o: { la?: string; lb?: string; top?: string }) => ({ ...b.beeld({ la: "?", lb: "?", ...o }), id: "gouden-uitleg" });
  toonBeeld(l, uitlegBeeld({}), spec);
  /* Voortgangsbalk: de uitleg heeft 4 stappen voor het kind (2 keer slepen, "hoeveel samen?", een andere manier). */
  s.uitlegTotaal += 4;
  await l.wacht(150);
  /* 15.61/15.67 (30 nov 2026): bij elke uitlegzin licht op waar Bliepo het over heeft (eerst de 2 lege vakken). */
  zet(l, { licht: ["s1zone.0", "s1zone.1"] });
  await zegDoor(l, ZIN.uitlegHuis);
  zet(l, { licht: [] });

  /*
   * Stap voor stap (draaiboek stap 7: de tutor wijst steeds 1 handeling aan). Slepen kan niet "stoppen bij het doel" zoals
   * de + van Synthesis. Daarom (kind-test punt 2):
   *   - ligt er iets op een verkeerde plek, dan zegt Bliepo wat er mis ligt en wijst het handje van die plek weg;
   *   - VANGNET: lukt de stap na 3 verkeerde standen of na 20 s zonder goede beweging nog niet, dan doet Bliepo hem voor en gaat de uitleg
   *     door. Het kind kan zo nooit vastlopen (15.18).
   */
  const midden = (j: number): Punt => ({ x: b.zones[j].x, y: b.zones[j].y });
  const stap = async (zin: string, doel: [number, number], handZin: string, mis: (q: S1St) => { zin: string; kort: string; hand: Hand } | null) => {
    const z = opdrachtZin(l, [zin]);
    let verkeerd = 0;
    let gezegd = "";
    let vangnet = () => {};
    const stop = new Promise<void>((r) => (vangnet = r));
    /* De tijd loopt opnieuw bij elke goede beweging: een langzaam kind dat goed bezig is, krijgt geen vangnet. */
    let klok = setTimeout(() => vangnet(), VANGNET_MS);
    let wasMis = false;
    let foutHand: Hand | null = null;
    let foutKort: string | null = null;
    const x = await wachtSleep(l, {
      spec,
      klaar: (q) => q.tel[0] === doel[0] && q.tel[1] === doel[1],
      rust: NAKIJK_MS,
      hand: (q) => foutHand ?? ((q?.los ?? spec.n) > 0 ? { van: hoopVan(spec, spec.n - 1), naar: midden(doel[0] > (q?.tel[0] ?? 0) ? 0 : 1), sleutel: `uitleg-${zin}-${q?.los}` } : null),
      /* Ligt er iets verkeerd, dan hoort bij het handje de zin over wat er mis ligt (kind-test punt 2). */
      handZin: () => foutKort ?? handZin,
      zonderAanmoediging: () => !!foutKort,
      zin: z,
      wat: "uitleg",
      stop,
      bijStand: (q) => {
        const m = mis(q);
        foutHand = m?.hand ?? null;
        foutKort = m?.kort ?? null;
        if (!m) {
          wasMis = false;
          clearTimeout(klok);
          klok = setTimeout(() => vangnet(), VANGNET_MS);
          return;
        }
        /* Elke keer dat het kind in een verkeerde stand KOMT telt 1 keer (niet elke sleep in die stand). */
        if (!wasMis) verkeerd++;
        wasMis = true;
        log(l, "uitleg-mis", { tel: q.tel, zin: m.zin, keer: verkeerd });
        if (verkeerd >= VANGNET_KEER) vangnet();
        else if (m.zin !== gezegd) {
          gezegd = m.zin;
          /* Hoort bij de opdracht (het kind is bezig): geen pijl. */
          log(l, "opdrachtzin", { zin: m.zin });
          void zeg(l, m.zin).catch(() => {});
        }
      },
    });
    clearTimeout(klok);
    if (x.tel[0] !== doel[0] || x.tel[1] !== doel[1]) {
      /* Vangnet: Bliepo legt het zelf goed (de pionnen gaan terug en dan naar hun plek). */
      log(l, "uitleg-voordoen", { tel: x.tel, doel });
      await zegDoor(l, ZIN.uitlegVoordoen);
      await legZelf(l, spec, 0, doel[0] + doel[1]);
    }
  };
  const oranjeTerug = (q: S1St) => ({ zin: ZIN.uitlegAlInOranje(q.tel[1]), kort: ZIN.handTerugOranje, hand: { van: midden(1), naar: null, sleutel: `terug-oranje-${q.tel.join("")}` } });
  const paarsTerug = (q: S1St) => ({ zin: ZIN.uitlegTeVeelPaars, kort: ZIN.handTerugPaars, hand: { van: midden(0), naar: null, sleutel: `terug-paars-${q.tel.join("")}` } });
  /* Stap a: 1 pion naar het paarse vak (het paarse vak licht op: Bliepo noemt het). */
  zet(l, { licht: ["s1zone.0"] });
  await stap(ZIN.uitlegEen, [1, 0], ZIN.uitlegEen, (q) => (q.tel[1] > 0 ? oranjeTerug(q) : q.tel[0] > 1 ? paarsTerug(q) : null));
  zet(l, { beeld: uitlegBeeld({ la: "1" }), licht: ["s1zone.0", "la"] });
  uitlegStap(l);
  await zegDoor(l, ZIN.uitlegEenKlaar);
  zet(l, { licht: ["s1zone.1"] });
  /* Stap b: de andere pionnen naar het oranje vak. Het paarse vak blijft 1 (ook 2 en 3, of 0 en 5, worden opgevangen). */
  await stap(ZIN.uitlegRest, [1, 4], ZIN.uitlegRest, (q) =>
    q.tel[0] > 1 ? paarsTerug(q) : q.tel[0] === 0 ? { zin: ZIN.uitlegPaarsLeeg, kort: ZIN.handNaarPaars, hand: { van: q.los > 0 ? hoopVan(spec, 0) : midden(1), naar: midden(0), sleutel: `paars-leeg-${q.tel.join("")}` } } : null,
  );
  zet(l, { licht: [] });
  goedMoment(l, { beeld: uitlegBeeld({ la: "1", lb: "4" }) });
  uitlegStap(l);
  zet(l, { licht: ["la", "lb"] });
  await zegDoor(l, ZIN.uitlegRestKlaar);
  zet(l, { licht: [] });

  /* Stap 7 (slot) en 8: "Hoeveel pionnen zijn er samen?" (keuzevraag, 2 pogingen), dan: het totaal staat boven. */
  await totaalVraag(l);
  uitlegStap(l);
  zet(l, { beeld: uitlegBeeld({ la: "1", lb: "4", top: "5" }) });
  /* In 2 stukken, zodat elk stuk in het vaste tekstvak past (15.30; geleerd bij Meten). */
  /* "De 2 delen zijn 1 en 4. Samen maken ze 5." en daarna "Dat staat boven in het dak.": steeds dat getal (15.67). */
  zet(l, { licht: ["la", "lb", "huis-t"] });
  await zegDoor(l, ZIN.totaalUitleg[0]);
  zet(l, { licht: ["huis-t"] });
  await zegDoor(l, ZIN.totaalUitleg[1]);
  zet(l, { licht: [] });

  /* Stap 10: kun je 5 ook anders splitsen? Het kind zoekt zelf 2 delen (elk juist antwoord is goed, 14.30). */
  await uitlegSlot(l);
}

/**
 * De laatste stap van de uitleg: "Kun je 5 ook anders splitsen?". Ook bij verdergaan (15.75, besluit Sara 30 nov 2026): ging
 * het kind weg na de vraag "hoeveel samen?", dan komt deze stap de volgende keer toch, zonder groet en zonder de rest van
 * de uitleg. Daarna onthoudt de les dat de uitleg af is.
 */
async function uitlegSlot(l: Lesgids) {
  const s = st(l);
  await andersSplitsen(l);
  uitlegStap(l);
  l.onthoud?.("uitlegAf", 1);
  s.huidig = "";
}

async function totaalVraag(l: Lesgids) {
  const vraag = "uitleg-totaal-5";
  let opties = schud(TOTAAL_KEUZES).map(String);
  let eerder: Fout | null = null;
  let eersteX = "";
  let eersteZin = "";
  let zinnen = [ZIN.totaalVraag];
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    zetTestAntwoord("5");
    haak({ soort: "kies", opties, goed: "5", poging, vraag });
    const p = l.kies(opties, { direct: true, weetniet: false });
    log(l, "vraag", { zin: zinnen.join(" "), opties });
    /* De vraag is 1 uiting (LESRECEPT, geleerd bij Meer-minder). */
    /* S89: de hint ("Tel alle pionnen: die in het paarse vak en die in het oranje vak.") laat de vakken oplichten zolang
       Bliepo hem zegt; na de zin of een tik is het licht weer uit. De vraag zelf noemt geen vak. */
    if (poging === 2) zet(l, { licht: wijsTotaal(zinnen.join(" ")) });
    const zv = zeg(l, zinnen.join(" "));
    zv.catch(() => {});
    void zv.then(() => log(l, "vraag-klaar"), () => {});
    if (poging === 2) void Promise.race([zv, p]).then(() => zet(l, { licht: [] }), () => zet(l, { licht: [] }));
    const x = (await p) ?? "";
    haak(null);
    log(l, "tik", { x });
    await l.wacht(DENK_MS);
    if (x === "5") {
      goedMoment(l);
      const z = poging === 1 ? ZIN.totaalGoed : bevestig(l);
      log(l, "reactie", { soort: poging === 1 ? "goed" : "goed-na-fout", vraag, zin: z });
      await zegDoor(l, z);
      noteer(l, vraag, poging === 1 ? "goed" : "naFout", false);
      return;
    }
    const f = totaalFout(Number(x));
    foutMoment(l, vraag, x, f, poging);
    const fz = foutZinnen(l, f, poging, eerder, { zelfdeAntwoord: x === eersteX, weer: weerGekozen(Number(x)), eersteZin }).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag, x, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      /* Draaiboek §3 B.2: de vraag en de knoppen gaan weg; de eerste zin (vanzelf door, 15.27; het draaiboek wacht hier op
         de pijl); daarna de vraag anders verwoord (de hint) en de knoppen in een andere volgorde (keuring punt 3). */
      /* S89: "1 is het deel in het paarse vak.": dat vak licht op zolang Bliepo het zegt. */
      await zegEnWijs(l, [fz[0]], wijsTotaal);
      zinnen = fz.slice(1);
      const oud = opties.join();
      for (let k = 0; k < 6 && opties.join() === oud; k++) opties = schud(TOTAAL_KEUZES).map(String);
      eerder = f;
      eersteX = x;
      eersteZin = fz[0];
      continue;
    }
    /* 2e fout (draaiboek §3 B.3 en 15.11): uitleg en samen tellen; het antwoord in beeld; vanzelf door (15.27). */
    await zegEnWijs(l, fz, wijsTotaal);
    zet(l, { licht: ["la", "lb"] });
    await zegDoor(l, ZIN.totaalSamen);
    zet(l, { licht: [] });
    noteer(l, vraag, "samen", false);
    return;
  }
}

async function andersSplitsen(l: Lesgids) {
  const v = VRAGEN[0] as HuisVraag;
  const b = huisOpbouw(v);
  const id = "gouden-anders";
  /* Het totaal pas in het dak als het hoopje leeg is: anders staat de 5 over een pion (kind-test punt 7). */
  const vrij = (la: string, lb: string, top = "") => ({ ...b.beeld({ la, lb, top }), id });
  /* Na de hulp (Bliepo legt 3 in het paarse vak) is de route 3 en 2; zo kan Bliepo het ook afmaken. */
  const route: [number, number][] = [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1]];
  let zin: string | null = ZIN.andersVraag;
  /* "5 kun je splitsen in 1 en 4." (Sara, 1 december 2026): eerst laten zien wat Bliepo noemt: 1 pion in het paarse vak en
     4 in het oranje vak, met de getallen eronder in de vakkleur (ook na verdergaan, als het huisje net nieuw in beeld kwam).
     Pas bij "Dat kan ook anders!" staan de pionnen weer in het dak en mag het kind slepen. Zelfde woorden, in 2 stukken.
     Tijdens het eerste stuk kan er niets gepakt worden (actief uit, `vast`), dus de stand kan niet verkeerd worden. */
  const vraagStukken = ZIN.andersVraag.split(/(?<=[.!?])\s+(?=Er zijn nog meer manieren)/);
  if (vraagStukken.length === 2) {
    if (st(l).huidig !== "gouden-uitleg") {
      const k = huisOpbouw(v);
      const vijf: [number, number][] = [[0, 0], [1, 1], [2, 1], [3, 1], [4, 1]];
      toonBeeld(l, { ...k.beeld({ la: "1", lb: "4", top: "5" }), id: "gouden-uitleg" }, { ...k.spec({ oplossing: [1, 4], fout: [1, 4], route: vijf }), auto: 5, vast: true });
      await l.wacht(500);
    }
    zet(l, { actief: false, hand: null, licht: ["la", "lb", "huis-t"] });
    await zegDoor(l, vraagStukken[0]);
    zet(l, { licht: [] });
    zin = vraagStukken[1];
  }
  for (let ronde = 0; ; ronde++) {
    const hulp = ronde === 2;
    if (ronde === 3) {
      /* Ook met hulp niet gelukt: Bliepo maakt het af en de les gaat door (geen eindeloze lus; kind-test punt 5, 15.11). */
      const spec = b.spec({ oplossing: [3, 2], fout: [1, 4], route });
      toonBeeld(l, vrij("?", "?"), { ...spec, auto: 0 }, false);
      await legZelf(l, spec, 1, 5);
      goedMoment(l, { beeld: vrij("3", "2", "5") });
      log(l, "reactie", { soort: "voorgedaan", vraag: "uitleg-anders-5", zin: ZIN.andersAfmaken });
      await zegDoor(l, ZIN.andersAfmaken);
      break;
    }
    /* Na 2 keer zonder nieuwe manier: Bliepo legt 3 pionnen in het paarse vak (draaiboek §3 E, de hulp na Nee). */
    const spec = b.spec({ oplossing: [2, 3], fout: [1, 4], route });
    /* Met hulp: het paarse vak is klaar en dicht; doet het kind niets, dan maakt Bliepo het na een tijdje af. */
    const metHulp = { ...spec, oplossing: [3, 2], auto: 3, hulp: { dicht: [0], vast: 3 } };
    toonBeeld(l, vrij("?", "?"), hulp ? metHulp : spec, ronde === 0);
    if (hulp) zin = ZIN.andersHelp;
    /* Eindigde de vorige zin al met de opdracht ("Probeer een andere manier."), dan niet nog eens (kind-test punt 10). */
    const z = zin ? opdrachtZin(l, [zin]) : Promise.resolve();
    const vn = hulp ? vangnetKlok(l) : null;
    const x = await wachtSleep(l, { spec: hulp ? metHulp : spec, begin: hulp ? stand([3, 0], 2) : undefined, klaar: (q) => q.los === 0, hand: (q) => handNaarLeeg(spec, q, `anders-${ronde}`), handZin: () => variant("hand", ZIN.hand("pion")), zin: z, wat: "anders", poging: ronde + 1, stop: vn?.stop, bijStand: () => vn?.opnieuw() });
    vn?.weg();
    const [a, c] = x.tel;
    /* Deed het kind bij de hulp niets: naar de volgende ronde, daar maakt Bliepo het zelf af. */
    if (hulp && x.tel[0] + x.tel[1] < 5) continue;
    log(l, "anders", { tel: x.tel });
    /* Deze zinnen horen bij de opdracht (het kind probeert het meteen opnieuw): geen pijl; ze zijn de opdrachtzin van de
       volgende ronde, zodat slepen tijdens de zin al telt (15.27). */
    if (a === 0 || c === 0) {
      /* Draaiboek §3 F.3: "vul eerst beide delen in"; geen fout (open punt 0 als deel: KEUZES Ronde 21). */
      zin = ZIN.andersLeegVak;
      continue;
    }
    if (a === 1 && c === 4) {
      /* Draaiboek §3 A.5 / F.4: al gevonden telt niet als fout. */
      zin = ZIN.andersAlGevonden;
      continue;
    }
    goedMoment(l, { beeld: vrij(String(a), String(c), "5") });
    /* Bij 5 rekent het draaiboek omgedraaid goed, met "interessant, je draaide ze om" (§3 F.5); 14.30: elk juist antwoord is goed. */
    const goedZin = a === 4 && c === 1 ? ZIN.andersOmgedraaid(a, c) : ZIN.andersGoed(a, c);
    log(l, "reactie", { soort: "goed", vraag: "uitleg-anders-5", zin: goedZin });
    await zegDoor(l, goedZin);
    break;
  }
  await zegDoor(l, ZIN.andersKlaar);
}

/* ---------- de les ---------- */

const gouden: Lesdraaiboek = {
  id: "squla-splits-splitsen1-1-gouden",
  titel: "Splitsen tot 10",
  /* Begint met "Squla": dan kleurt het lesscherm de getallen in Bliepo's tekst (data-squla; LESRECEPT, geleerd bij Tellen). */
  synthesis: "Squla groep 3 · Splitsen · Splitsen 1 · level 1 · gouden les (nieuwe versie van squla-splits-splitsen1-1) · verloop draaiboek Splitsen (Part Part Whole)",
  indeling: "synthesis",
  browserstem: true,
  nacht: true,
  /* BOUWREGELS 15.27 (omgezet 10 nov 2026, KEUZES Ronde 29): zinnen van 1 stuk onder elkaar, pijl rechts als snelkoppeling, een tik stopt de stem. */
  pijlZoalsSynthesis: true,
  /* Bliepo praat zijn zinnen helemaal uit (15.27 punt 5; lib/stem.ts heelUitpraten); de eindkaart staat links van het tekstvak. */
  stemHeelUitpraten: true,
  /* Elk woord licht op als Bliepo het zegt, ook met de browserstem (BOUWREGELS 3.7; lib/stem.ts woordenMee). */
  woordenMeeMetStem: true,
  voorwerpen: ["pion", "voetbal", "zak", "pingpongbal", "ei", "doek", "tennisbal"],
  /* Het nieuwe eindscherm (15.55, EINDSCHERM-INBOUW.md). De oude kaart (KaartSplitsenGouden) blijft in
     squla-splitsen-gouden-vlak.tsx staan; deze les gebruikt hem niet meer. */
  eindscherm: true,
  eindOnderwerp: "Splitsen tot 10",
  eindLeerzin: "Je kunt nu splitsen tot 10.",
  eindPlaatje: "/voorwerpen/pion.png",
  eindKaartZin: EIND_TIK_KAART,
  async speel(l) {
    STAAT.delete(l);
    log(l, "start");
    if (l.snelEinde) return snelNaarEinde(l);
    l.voortgang?.(0);
    /* Stap 1. Openen: het huisje met 5 pionnen (het voorbeeld, BOUWREGELS 4.1); de groet; de startvraag. */
    const v0 = VRAGEN[0] as HuisVraag;
    const b0 = huisOpbouw(v0);
    const s0 = b0.spec();
    st(l).huidig = b0.beeld().id;
    l.vlak<GoudenSplitsProps>(GoudenSplitsVlak, { beeld: b0.beeld(), s1: s0, rondje: false, sterk: true, actief: false, hand: null });
    speelLesgeluid("verschijn");
    await l.wacht(600);
    st(l).naamKeer = 1;
    st(l).naamVraag = 0;
    /* Groet en startvraag zijn 1 stuk, met Ja en Nee eronder (Sara, 10 nov 2026: geen aparte begroeting). Eerst wat je in
       deze les doet, dan de vraag (BOUWREGELS 4.3, 4.4; kind-test punt 12). Zonder eerdere tik zegt Bliepo het hele stuk
       bij de eerste tik (lib/stem.ts heelUitpraten). */
    /* Verdergaan (15.53): "welkom terug" in plaats van de groet, de startvraag, de proef en de uitleg. */
    let start: string | null = "";
    if (l.hervat) {
      /* De balk staat weer waar hij was: de stappen van de uitleg die het kind al deed, tellen mee. */
      /* 15.75 (30 nov 2026): ook het totaal van de uitleg komt terug, zodat de balk niet vooruit springt. Oudere standen
         hebben dat nog niet; daar blijft het zoals eerst. */
      const ex = l.hervat.extra;
      st(l).uitlegTel = Number(ex.uitleg ?? 0);
      st(l).uitlegTotaal = Number(ex.uitlegTotaal ?? ex.uitleg ?? 0);
      await zegDoor(l, l.openingsZin ?? NAAM_GROET);
      /* Ging het kind weg na "hoeveel samen?" in de uitleg, dan komt de laatste uitlegstap nu alsnog (15.75). Oudere standen
         zonder "uitlegAf": alleen als er nog geen gewone vraag gemaakt is. */
      const uitlegVraagAf = l.hervat.antwoorden.some((a) => a[0] === "uitleg-totaal-5");
      const uitlegKlaar = "uitlegAf" in ex || (!("uitlegTotaal" in ex) && l.hervat.antwoorden.some((a) => !a[0].startsWith("uitleg-")));
      if (uitlegVraagAf && !uitlegKlaar) {
        if (!("uitlegTotaal" in ex)) st(l).uitlegTotaal = st(l).uitlegTel + 1;
        balk(l);
        await uitlegSlot(l);
      }
    } else if (l.zonderUitleg) {
      /* Opnieuw doen na de beste kleur (15.60, zoals Synthesis): eerst de groet, dan "dit ken je al", en meteen vraag 1.
         Geen startvraag, proef of uitleg. De uitleg van het slepen bij de eerste opdracht blijft (zonder kan het kind de
         opdracht niet doen). */
      await zegDoor(l, ...[NAAM_GROET, l.openingsZin ?? ""].filter(Boolean));
    } else {
      /* Opnieuw doen (15.59): eerst zeggen dat het kind de les al deed (nog zonder Ja en Nee), daarna de les zoals altijd. */
      if (l.openingsZin) await zegDoor(l, l.openingsZin);
      log(l, "vraag", { zin: "startvraag", opties: ["Ja", "Nee"] });
      zetTestAntwoord("Nee");
      haak({ soort: "kies", opties: ["Ja", "Nee"], goed: "Nee", poging: 1, vraag: "start" });
      const pStart = l.kies(["Ja", "Nee"], { direct: true, weetniet: false });
      /* Groet en vraag in 1 alinea (19 nov 2026, keuring F16/15.37 bij Getallenlijn en Klok; hier dezelfde opbouw): nooit alleen
         de groet wit in beeld terwijl Ja en Nee al tikbaar zijn en de vraag nog gedimd staat. */
      /* 2 dec 2026 (zoals Synthesis: hooguit 3 korte zinnen op 1 scherm): alleen "Hoi {naam}!", zonder "Fijn dat je er bent." */
      void zeg(l, `${NAAM_GROET} ${variant("begin", ZIN.begin)} ${ZIN.start}`).catch(() => {});
      start = await pStart;
      haak(null);
      log(l, "tik", { x: start });
      await l.wacht(DENK_MS);
    }

    let uitleg = !l.hervat && !l.zonderUitleg && start !== "Ja";
    let vanaf = 0;
    if (start === "Ja") {
      /* Stap 2a. De proef: vraag 1 en 2. Twee fouten samen = alsnog de uitleg (draaiboek §1 en §3 A.4). */
      await zegDoor(l, ZIN.proefBegin);
      const proef: Proef = { fouten: 0 };
      st(l).proefStap = [];
      for (let i = 0; i < 2 && !uitleg; i++) {
        st(l).laatste = false;
        const uit = await huisVraag(l, VRAGEN[i] as HuisVraag, i === 0, proef);
        if (uit === "gestopt") uitleg = true;
      }
      log(l, "proef", { fouten: proef.fouten, uitleg });
      /* Verdergaan (15.53): de proef is gehaald, dus de 2 vragen tellen nu als gemaakt. */
      const proefStap = st(l).proefStap ?? [];
      st(l).proefStap = null;
      if (!uitleg) for (const [vraag, uit, fouten] of proefStap) l.stap?.(hervatId(vraag), uit, fouten);
      if (!uitleg) {
        await zegDoor(l, variant("proefGoed", ZIN.proefGoed));
        vanaf = 2;
      } else {
        /* De vragen van de proef komen in de les opnieuw: hun uitkomst telt dan pas. Voor de balk telt een afgemaakte
           proefvraag wel mee (hij gaat nooit terug; 28 nov 2026). */
        const s = st(l);
        s.uitlegTel += s.eerste.size;
        s.uitlegTotaal += s.eerste.size;
        if (s.uitlegTel) l.onthoud?.("uitleg", s.uitlegTel);
        st(l).eerste.clear();
      }
    } else if (!l.hervat && !l.zonderUitleg) {
      /* Stap 2b. Nee: geen probleem, vanzelf door naar de uitleg. */
      await zegDoor(l, kiesNee(l.naam));
    }
    if (uitleg) await uitlegRoute(l);

    /* Stap 11–15. De 15 vragen van squla-splits-splitsen1-1. */
    for (let i = vanaf; i < VRAGEN.length; i++) {
      const v: Sleepvraag = VRAGEN[i];
      /* Verdergaan (15.53): een vraag die al gemaakt is, wordt met zijn overgangszin overgeslagen. */
      if (klaarAl(l, v.id)) continue;
      st(l).laatste = i === VRAGEN.length - 1;
      /* Af en toe een overgangszin (BLIEPO-KARAKTER.md §12): alleen bij een nieuwe soort opdracht. */
      if (i === 9) await zegDoor(l, kies(l, OVERGANG));
      /* S13 (keurder B, 1 dec 2026): "Zie je, jij begint meteen goed!" alleen bij de echte 1e vraag, niet bij vraag 3 na de proef. */
      if (v.soort === "huis") await huisVraag(l, v, i === 0, null);
      else if (v.soort === "paren") await parenVraag(l, v);
      else await tienVraag(l, v);
    }

    /* Stap 16. Einde: het nieuwe eindscherm (15.55). Was: slotzin (ZIN.slot), de kaart en een eindzin uit het rijtje. */
    void l.zeg().catch(() => {});
    zet(l, { s1: null, hand: null, licht: [], beeld: null });
    l.voortgang?.(1);
    await eindeScherm(l);
  },
};

/**
 * Percentage goed in 1 keer en de denkfouten van deze speelbeurt (voor de kleur van het rondje en het bewaren). Op de
 * voorbeeldpagina kun je met `&snel=p72` een percentage forceren (alleen om elke kleur te kunnen zien).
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

/** Het eindscherm met 1 standaard eindzin van Bliepo (eindzinnen.ts), daarna de leerzin en de kaart (Lesscherm). */
async function eindeScherm(l: Lesgids) {
  void l.zeg().catch(() => {});
  l.verderWeg?.();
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
  const b0 = huisOpbouw(VRAGEN[0] as HuisVraag);
  st(l).huidig = b0.beeld().id;
  l.vlak<GoudenSplitsProps>(GoudenSplitsVlak, { beeld: b0.beeld(), s1: b0.spec(), rondje: false, sterk: true, actief: false, hand: null });
  /* Eerst de groet: bij een geplakte link komt dan de afspeelknop (15.38) en mag er daarna geluid klinken. */
  await zeg(l, NAAM_GROET);
  await l.wacht(300);
  for (let i = 0; i < n; i++) {
    l.voortgang?.(Math.min(1, ((i + 1) * 3) / totaal));
    l.sleutel?.();
    await l.wacht(1100);
  }
  l.voortgang?.(1);
  zet(l, { s1: null, hand: null, licht: [], beeld: null });
  await eindeScherm(l);
}

export const LESSEN_SQULA_SPLITSEN_GOUDEN: Lesdraaiboek[] = [gouden];

/* Voor het fouttabel-script en de test: de vragen en hun type. */
export type { Sleepvraag };
export { tweedeVak };
