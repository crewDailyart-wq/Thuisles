/**
 * DE GOUDEN LES GETALLENLIJN (10 november 2026; BOUWREGELS hoofdstuk 15, 15.22, 15.25, 15.27–15.30; LESRECEPT.md).
 *
 *   squla-getallenlijn-kat-1-gouden — een NIEUWE versie naast squla-getallenlijn-kat-1 "Het raketje op de getallenlijn"
 *   (BOUWREGELS 15.8). De oude les (squla-getallenlijn.tsx) blijft precies zoals hij is; pas na akkoord van Sara
 *   vervangt deze versie de oude voor kinderen.
 *
 * Waarom deze Squla-les: van de 4 Squla-lessen Getallenlijn (rangschikken, raketje, dingen op de getallen, terugtellen)
 * past alleen "het raketje" deels bij het draaiboek (Count the Jumps): een figuurtje op een getallenlijn dat per 1
 * springt, met bogen (draaiboek §8). Level 1 (kat-1) is gekozen omdat het met een lijn 0–10 begint, zoals Count the
 * Jumps (lijn 0–10), en vooral "bij welk getal staat het raketje" vraagt. Zie KEUZES-VOOR-SARA.md, Ronde 27.
 *
 * Inhoud (15.22 punt 1): die van squla-getallenlijn-kat-1. Dezelfde 15 vragen in dezelfde volgorde, dezelfde lijnen,
 * getallen en keuzes.
 *
 * Skelet (15.22 punt 3): het draaiboek Getallenlijn (SYNTHESIS-ANALYSE/DRAAIBOEKEN-NIEUW/getallenlijn.md):
 *   stap 3   groet + "wil je laten zien wat je weet?" in 1 stuk; Ja = een proef van 2 opgaven (vraag 1 en 2), 2 fouten =
 *            alsnog de uitleg; Nee = de uitleg (de opfrisser van stap 1–2 gaat over aftrekken: niet gebouwd);
 *   stap 4   uitleg: een lijn 0–10, het raketje bij de 0, het kind tikt de getallen en het raketje springt per 1 met
 *            blijvende bogen (§3 A en B: alleen tikbare getallen wit; overslaan = "steeds 1"); de vraag "hoeveel
 *            sprongen?" (§3 C, denkfout "getallen geteld in plaats van sprongen"); goed = bevestigen + waarom;
 *   stap 7   de vragen: het beeld komt, de vraag met de keuzes tegelijk (een tik is het antwoord); bij goed scherm 1 s
 *            groen, korte lof, het getal komt erbij met een lichtgolf, vanzelf door ±0,7 s (15.27; draaiboek 0,5 s);
 *   fout     1e fout: eerste zin + hint uit de fouttabel (in varianten, 18 nov), een rood rondje om het getal waar je vanaf telt (alleen als Bliepo het noemt), de vraag in
 *            andere woorden; 2e fout: uitleg, dan SAMEN SPRINGEN (§3 E.3 en F.3: de getallen vastzetten en samen per 1
 *            springen, bogen blijven staan), nu pas het antwoord in beeld, en het kind tikt het aan (kleine stap, 15.11);
 *            nooit stoppen of pauze (15.18; Synthesis biedt pauze aan, dat doen we niet);
 *   hulp     hulphandje alleen bij opdrachten (springen, op volgorde, kleine stap), ± 6 s na de opdrachtzin; bij keuzes
 *            niets (§4: Synthesis geeft bij stilte nooit een hint; 15.19);
 *   snel     niets (§3 C.2 en F.2; BOUWREGELS 6.10: bij Getallenlijn zegt Bliepo niets);
 *   einde    slotzin, de kaart, een eindzin uit het rijtje en "Tik op de kaart." (geen pijl op de kaart).
 *
 * De verder-pijl (15.27): Bliepo praat door; na elk stuk tekst gaat de les ±0,7 s na de stem vanzelf verder (`zegDoor`).
 * De pijl staat rechts onder de tekst als snelkoppeling. Bij vragen en opdrachten staat er geen pijl.
 *
 * Elke fout wordt met zijn denkfout vastgelegd en elke vraag met zijn uitkomst (goed in 1 keer, goed na een fout,
 * samen gedaan) in de tabel les_uitkomsten (bewaarUitkomst; zonder gekozen kind gebeurt er niets).
 */

import { WAS_NAKIJKEN } from "./squla-klok-gouden-zinnen";
import { kiesNee } from "./nee-zinnen";
import { inStukken } from "./hooguit-3-zinnen";
import type { Lesdraaiboek, Lesgids } from "../soort";
import { GetallenlijnGoudenVlak, KaartGetallenlijn, LIJN_Y, bordPlek, getalPlek, kaartThuis, vakPlek, wezenPlek, lijnX, type GLBeeld, type GLLicht, type GLProps, type Punt } from "../vlakken/squla-getallenlijn-gouden-vlak";
import { GETALLENLIJN_VOORWERPEN } from "../vlakken/squla-getallenlijn-teken";
import { zetTestAntwoord } from "./squla-hulp";
import { speelLesgeluid } from "@/lib/lesgeluiden";
import { bliepoScherm } from "@/lib/bliepo-scherm";
import { bewaarUitkomst } from "@/app/lesuitkomstacties";
import { percentageGoed } from "@/lib/les-kleuren";
import { EIND_TIK_KAART, eindzin } from "../eindzinnen";
import {
  AANMOEDIG_TIKKEN,
  BEVESTIG,
  LOF,
  LOF_KIJK_INDEX,
  MOMENT,
  NAAM,
  NAAM_GROET,
  NAAM_LOF,
  ONDUIDELIJK,
  ONDUIDELIJK_NOG_1_KEER,
  REACTIE_JA,
  REACTIE_ROBOT,
  UITLEG_VRAAG,
  VRAGEN,
  WISSELWOORDEN,
  ZIN,
  foutReactie,
  foutenVan,
  getallenIn,
  isKijkvraag,
  lijnFout,
  lijnReactie,
  metNaam,
  sprongStart,
  uitlegFout,
  type Fout,
  type Licht,
  type Rijtje,
  type Vraag,
  type Wezen,
} from "./squla-getallenlijn-gouden-zinnen";
import { maakKiezer } from "./nooit-dubbel";
import { alleenBijKeuze } from "./squla-klok-gouden-zinnen";

const LES_ID = "squla-getallenlijn-kat-1-gouden";

/* ---------- tempo (draaiboek Getallenlijn §5) ---------- */

/** Reactie na een tik (6.10a: 0,2 tot 0,4 s; draaiboek: stem 0,2–0,8 s na een tik). */
const DENK_MS = 250;
/** Bij een opdracht: na zoveel stilte vanzelf het hulphandje (15.19: ± 6 s). */
const AANWIJZING_MS = 6000;
/** Zo lang na het einde van de stem komt het volgende stuk (zeg() wacht zelf al 0,3 s; samen ±0,7 s; 15.27; draaiboek 0,5 s). */
const DOOR_NA_MS = 400;
/** Vangnet bij een kleine stap (LESRECEPT, geleerd bij Splitsen en Meer-minder): na zoveel stilte, of 3 keer mis, doet Bliepo de stap zelf. */
const VANGNET_MS = 20000;
/** Een sprong van het raketje duurt ± 0,4 s (draaiboek §5: ± 1 s animatie; bij ons korter, met een boogje). */
const SPRONG_MS = 450;

/**
 * NOOIT 2 KEER HETZELFDE (Sara, 18 november 2026; zoals de proefles Tellen): alle zinnen in varianten (ZIN en de
 * fouttabel) kiest de les met de gedeelde kiezer. Nooit dezelfde zin 2 keer achter elkaar, ook niet over vragen heen (en
 * ook niet als je de les nog een keer speelt: de kiezer leeft zolang de pagina open is). "Je koos 7." en "Je koos 4."
 * tellen als dezelfde zin, net als "Je tikte weer op de ufo." en "Je tikte weer op het raketje.".
 */
const KIEZER = maakKiezer({ wissel: WISSELWOORDEN });
const variant = (sleutel: string, zinnen: readonly string[], mag?: (z: string) => boolean) => KIEZER.kies(sleutel, zinnen, mag);
/** Een variant die uit meer stukken bestaat (elk stuk is 1 zin in het tekstvak). */
const STUK = " ⁞ ";
const variantStukken = (sleutel: string, lijsten: readonly string[][]) => variant(sleutel, lijsten.map((x) => x.join(STUK))).split(STUK);
/* ---------- staat per les ---------- */

type Uitkomst = "goed" | "naFout" | "samen" | "gestopt";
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
  vraag: number;
  haak: number;
  laatste: boolean;
  eerste: Map<string, Uitkomst>;
  vraagFouten: Map<string, string[]>;
  /** Alle denkfouten van deze speelbeurt (voor het eindscherm). */
  alleDenkfouten: string[];
  /** Vragen waarvoor al een sleutel kwam (blijft staan als de proef de uitkomsten wist). */
  sleutelVragen: Set<string>;
  /** Verdergaan (15.53): tijdens de proef worden de vragen pas onthouden als de proef gehaald is (anders tellen ze niet). */
  proef: [string, Exclude<Uitkomst, "gestopt">, string[]][] | null;
  log: unknown[];
  robotReactie: boolean;
  nakijk: number;
  terug: number;
  zetK: number;
  /** S89: het licht van het stuk dat Bliepo nu zegt (undefined = zegDoor raakt het licht niet aan). */
  stukLicht?: GLLicht;
  golf: number;
  ordenUitgelegd: boolean;
  /** Voortgangsbalk (28 nov 2026): wat het kind in de uitleg afmaakte (springen, de vraag; na een mislukte proef ook de
      afgemaakte proefvraag) en hoeveel stappen de uitleg in deze route heeft. Telt niet voor het percentage. */
  uitlegTel: number;
  uitlegTotaal: number;
};
const STAAT = new WeakMap<Lesgids, Staat>();
const st = (l: Lesgids): Staat => {
  let s = STAAT.get(l);
  if (!s)
    STAAT.set(
      l,
      (s = { vorige: new Map(), recent: new Map(), zinNr: 0, robotNr: -99, namen: 0, naamKeer: 0, naamVraag: -99, opRij: 0, momenten: new Set(), vraag: 0, haak: 0, laatste: false, eerste: new Map(), vraagFouten: new Map(), alleDenkfouten: [...(l.hervat?.denkfouten ?? [])], sleutelVragen: new Set(), proef: null, log: [], robotReactie: false, nakijk: 0, terug: 0, zetK: 0, golf: 0, ordenUitgelegd: false, uitlegTel: 0, uitlegTotaal: 0 }),
    );
  return s;
};

const zet = (l: Lesgids, p: Partial<GLProps>) => l.pasVlakAan<GLProps>(p);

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

/** Voor de eigen test: wat de les nu vraagt (window.__phaser.glTaak). */
function haak(l: Lesgids, info: Record<string, unknown> | null, nieuw = false) {
  if (typeof window === "undefined") return;
  const s = st(l);
  if (nieuw) s.vraag++;
  window.__phaser = { ...window.__phaser, glTaak: info ? { ...info, n: ++s.haak, v: s.vraag } : null } as typeof window.__phaser;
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
/** De balk: de 15 vragen, plus de stappen van de uitleg alleen als het kind de uitleg echt krijgt (28 nov 2026, zoals Klok). */
const balk = (l: Lesgids) => {
  const s = st(l);
  l.voortgang?.(Math.min(1, (s.eerste.size + s.uitlegTel) / (balkTotaal() + s.uitlegTotaal)));
};
/** Een stap van de uitleg is af: de balk loopt mee (onthouden voor verdergaan). */
const uitlegStap = (l: Lesgids) => {
  const s = st(l);
  s.uitlegTel++;
  l.onthoud?.("uitleg", s.uitlegTel);
  balk(l);
};

/**
 * Verdergaan waar je was (15.53): is deze vraag al gemaakt vóór het kind wegging, dan telt het antwoord van toen en slaat de
 * les de vraag (met zijn overgangszin) over. Zoals `klaarAl` in squla-extra-basis.
 */
function klaarAl(l: Lesgids, vraag: string): boolean {
  const al = l.hervat?.antwoorden.find((a) => a[0] === vraag)?.[1];
  if (!al) return false;
  const s = st(l);
  if (!s.eerste.has(vraag)) s.eerste.set(vraag, al);
  balk(l);
  return true;
}

function noteer(l: Lesgids, vraag: string, uit: Uitkomst): Uitkomst {
  const s = st(l);
  /* "gestopt" (de proef stopt na 2 fouten) is geen uitkomst van de vraag: die vraag komt later opnieuw. */
  if (uit === "gestopt") return uit;
  const nieuweVraag = !s.eerste.has(vraag);
  if (nieuweVraag) s.eerste.set(vraag, uit);
  balk(l);
  const fouten = s.vraagFouten.get(vraag) ?? [];
  s.vraagFouten.delete(vraag);
  /* Voor het eindscherm: alle denkfouten van deze speelbeurt (bewaard bij de kaart). */
  s.alleDenkfouten.push(...fouten);
  /* Verdergaan waar je was (15.53): na elke vraag onthouden waar het kind is. */
  if (s.proef) s.proef.push([vraag, uit, fouten]);
  else l.stap?.(vraag, uit, fouten);
  if (typeof window === "undefined") return uit;
  const naam = { goed: "goed in één keer", naFout: "goed na een fout", samen: "samen gedaan" } as const;
  try {
    /* Een sleutel per vraag is maar 1 keer te verdienen, ook bij opnieuw spelen (Sara, 25 nov 2026, 15.52): zegt de server
       "al verdiend", dan vliegt er geen sleutel; weet hij niets (geen kind gekozen), dan wel. Zoals squla-extra-basis. */
    /* Hier niet op nieuweVraag: na een mislukte proef worden de eerste uitkomsten gewist, maar de sleutel blijft 1 keer. */
    const eerstKeer = uit === "goed" && !s.sleutelVragen.has(vraag);
    if (eerstKeer) s.sleutelVragen.add(vraag);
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

/** "Volgende keer gaat het nog beter" alleen als de helft of meer niet in 1 keer goed was (15.13 punt 3). Hoorde bij de oude eindkaart; blijft staan. */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function veelFouten(l: Lesgids): boolean {
  const alle = [...st(l).eerste.values()];
  return alle.length > 0 && alle.filter((x) => x !== "goed").length * 2 >= alle.length;
}

/* ---------- het vaste rijtje (zelfde regels als de andere gouden lessen) ---------- */

/* De zinnen die vroeger "nagekeken" zeiden (19 nov 2026: het woord is weg; zie WAS_NAKIJKEN). */
const NAKIJK = WAS_NAKIJKEN;
const woord = (z: string) => z.split(/[\s,:!.]/)[0].toLowerCase();

/** Een zin uit een rijtje; `sleutel` = welk rijtje (een reactie-rijtje wordt per vraag opnieuw gemaakt). */
function kies(l: Lesgids, r: Rijtje, zonder: number[] = [], sleutel: Rijtje | string = r): string {
  const s = st(l);
  s.zinNr++;
  const vorige = s.vorige.get(sleutel) ?? -1;
  /* Niet alleen niet 2 keer achter elkaar: ook geen zin die er net nog was (F7, 15.28). */
  const recent = (s.recent.get(sleutel) ?? []).slice(-(r.eenmaal ? r.zinnen.length : Math.max(1, Math.min(8, r.zinnen.length - 3))));
  const robotMag = s.zinNr - s.robotNr > 6;
  /* "Nakijken" hooguit 2 keer per les, in lof, momenten en reacties samen (geleerd bij Splitsen). */
  const nakijkOp = s.nakijk >= 2;
  const mag = r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !recent.includes(i) && !zonder.includes(i) && (robotMag || !r.robot.includes(i)) && !(nakijkOp && NAKIJK.test(r.zinnen[i])));
  const keuze = mag.length ? mag : r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !zonder.includes(i) && !(nakijkOp && NAKIJK.test(r.zinnen[i])));
  const i = keuze[Math.floor(Math.random() * keuze.length)] ?? 0;
  s.vorige.set(sleutel, i);
  s.recent.set(sleutel, [...(s.recent.get(sleutel) ?? []), i]);
  if (r.robot.includes(i)) s.robotNr = s.zinNr;
  if (NAKIJK.test(r.zinnen[i])) s.nakijk++;
  return r.zinnen[i];
}

/** Een lofzin (zonder reactie): een speciaal moment, soms de naam, anders een lofzin. */
function lofZin(l: Lesgids, kijk: boolean, eerste: boolean): string {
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
  /* "Dat heb je goed gezien" alleen bij kijkvragen. */
  lof ??= kies(l, LOF, [...(kijk ? [] : [LOF_KIJK_INDEX]), ...alleenBijKeuze(l, LOF)]);
  return lof;
}

/** Lof bij goed in 1 keer, met daarachter een korte reactie op wat het kind koos (BLIEPO-KARAKTER §4 Getallenlijn). */
function lofZinnen(l: Lesgids, v: Vraag, eerste: boolean): string[] {
  const s = st(l);
  const lof = lofZin(l, isKijkvraag(v), eerste);
  const reactie = lijnReactie(v);
  /* Lof en reactie beginnen niet met hetzelfde woord, en nooit 2 keer "Ja" (ook "ja" midden in de lofzin telt). */
  const zonder = reactie.zinnen.map((_, i) => i).filter((i) => woord(reactie.zinnen[i]) === woord(lof));
  if (/\bja\b/i.test(lof)) zonder.push(...REACTIE_JA);
  /* Een robotreactie hooguit 1 keer per les. */
  if (s.robotReactie || s.zinNr - s.robotNr <= 2) zonder.push(REACTIE_ROBOT);
  const r = kies(l, reactie, zonder, "reactie");
  if (r === reactie.zinnen[REACTIE_ROBOT]) s.robotReactie = true;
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
/** Kaarten nooit al op volgorde, en bij 3 ook nooit precies van groot naar klein (zoals de oude les). */
function schudNietOplopend(lijst: number[]): number[] {
  for (let i = 0; i < 40; i++) {
    const a = schud(lijst);
    const op = a.every((n, k) => k === 0 || a[k - 1] <= n);
    const af = a.every((n, k) => k === 0 || a[k - 1] >= n);
    if (!op && !af) return a;
  }
  const g = [...lijst].sort((x, y) => x - y);
  return [g[1], g[0], ...g.slice(2)];
}

/* ---------- DE VERDER-PIJL (15.27, zoals de andere gouden lessen) ---------- */

/** Bliepo zegt een stuk tekst; de les gaat ±0,7 s na de stem vanzelf door. De pijl staat erbij; een tik = meteen door. */
async function zegDoor(l: Lesgids, ...zinnen: string[]): Promise<boolean> {
  zinnen = zinnen.filter(Boolean);
  if (!zinnen.length) return false;
  /* S86 (Sara, 2 dec 2026, zoals Synthesis en Splitsen): hooguit 3 zinnen op 1 scherm. Is het stuk langer, dan eerst de
     eerste zin (wat het kind deed) en daarna de rest, steeds hooguit 3 zinnen. De zinnen zelf blijven hetzelfde. */
  const stukken = inStukken(zinnen);
  if (stukken.length > 1) {
    let tik = false;
    for (const s of stukken) tik = (await zegDoor(l, ...s)) || tik;
    return tik;
  }
  log(l, "pijl-door", { zin: zinnen.join(" ") });
  const p = l.verder();
  const aan = st(l).stukLicht;
  if (aan !== undefined) zet(l, { licht: aan });
  const z = zeg(l, ...zinnen);
  z.catch(() => {});
  const wie = await Promise.race([z.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
  if (aan !== undefined) zet(l, { licht: null });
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
 * S89 (Sara, 2 dec 2026): zinnen met elk hun eigen licht. Wat een zin noemt (het getal van de hint, het getal dat het kind
 * koos, het vak met de kaarten die Bliepo noemt) licht op zolang Bliepo die zin zegt, en gaat daarna uit. Een zin die
 * niets noemt: niets licht op. Was: het licht van de hint stond al aan tijdens de eerste zin en bleef tot het einde.
 */
async function zegMetLicht(l: Lesgids, zinnen: string[], lichtZin: (zin: string) => GLLicht): Promise<boolean> {
  zinnen = zinnen.filter(Boolean);
  const s = st(l);
  const k = zinnen.map((z) => lichtZin(z));
  /* "Je tikte op 15. Daar is het raketje al voorbij." / "Kijk naar de 10. Tel vanaf daar …": "daar" wijst naar wat de zin
     ervoor noemde; dat blijft dan aan. */
  k.forEach((x, i) => {
    if (x === null && i > 0 && k[i - 1] !== null && /\bdaar\b/i.test(zinnen[i])) k[i] = k[i - 1];
  });
  const sleutel = k.map((x) => JSON.stringify(x));
  const delen: { n: GLLicht; z: string[] }[] = [];
  zinnen.forEach((z, i) => (i > 0 && sleutel[i] === sleutel[i - 1] ? delen[delen.length - 1].z.push(z) : delen.push({ n: k[i], z: [z] })));
  let tik = false;
  try {
    for (const d of delen) {
      s.stukLicht = d.n;
      tik = (await zegDoor(l, ...d.z)) || tik;
    }
  } finally {
    s.stukLicht = undefined;
    zet(l, { licht: null });
  }
  return tik;
}

/** S89: het licht bij 1 zin van een reactie (zie zegMetLicht). Een vak alleen bij een zin die een kaart van dit beeld noemt. */
function lichtZin(f: Licht, zin: string, x: string | null, c: Ctx): GLLicht {
  /* De uitlegvraag: "Het begin telt niet mee." = de 0. */
  if (f && f.soort === "getal" && f.n === 0 && /het begin|\bbegon\b/i.test(zin)) return lichtVan(f);
  /* "Je tikte op de ufo. Die staat voorbij de 12.": het ding dat het kind koos (nooit het antwoord: x is hier fout). */
  if (x !== null && x in NAAM) {
    const woord = NAAM[x as Wezen].split(" ").at(-1) ?? x;
    if (new RegExp(`\\b${woord}\\b`, "i").test(zin) || /^(die|dat) staat\b/i.test(zin)) return { soort: "wezen", naam: x as Wezen };
  }
  if (f && f.soort === "vak") return getallenIn(zin).some((n) => c.kaarten.includes(n)) ? lichtVan(f) : null;
  if (f && f.soort === "bordje" && !getallenIn(zin).includes(f.n)) return x === null ? null : lichtFout(null, [zin], x, c.beeld);
  return x === null ? lichtBij(f, [zin]) : lichtFout(f, [zin], x, c.beeld);
}

/**
 * S89: de zinnen bij een opdracht met elk hun eigen licht (zie zegMetLicht), na elkaar op hetzelfde scherm. Doet het kind
 * de opdracht al tijdens een zin, dan stopt Bliepo na die zin en gaat het licht uit.
 */
async function zegOpdrachtMetLicht(l: Lesgids, zinnen: string[], melding: Promise<unknown>, lichtZin: (zin: string) => GLLicht) {
  zinnen = zinnen.filter(Boolean);
  if (!l.zegBijOpdracht || zinnen.length < 2) {
    const n = lichtZin(zinnen.join(" "));
    zet(l, { licht: n });
    try {
      await zegOpdracht(l, zinnen, melding);
    } finally {
      zet(l, { licht: null });
    }
    return;
  }
  log(l, "opdrachtzin", { zin: zinnen.join(" ") });
  l.verderWeg?.();
  let klaar = false;
  void melding.then(() => (klaar = true), () => {});
  const eerder: string[] = [];
  for (const zin of zinnen) {
    if (klaar) break;
    zet(l, { licht: lichtZin(zin) });
    const z = eerder.length ? l.zegBijOpdracht(eerder, zin) : zeg(l, zin);
    z.catch(() => {});
    await Promise.race([z, melding]);
    eerder.push(zin);
  }
  zet(l, { licht: null });
}

/** De zin bij een opdracht: geen pijl; de les wacht daarna op de opdracht. Doet het kind hem al tijdens de zin, dan meteen door. */
async function zegOpdracht(l: Lesgids, zinnen: string[], melding: Promise<unknown>) {
  log(l, "opdrachtzin", { zin: zinnen.join(" ") });
  l.verderWeg?.();
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  await Promise.race([z, melding]);
}

/** Het hulphandje na ± 6 s stilte (gerekend vanaf het einde van de opdrachtzin), met 1 korte zin (alleen de 1e keer per opdracht). */
function handKlok(l: Lesgids, plek: () => { plek: Punt; naar?: Punt | null } | null, zin: () => string, licht?: () => GLLicht) {
  let gezegd = false;
  let weg = false;
  let klok: ReturnType<typeof setTimeout> | undefined;
  const zetAan = () => {
    clearTimeout(klok);
    if (weg) return;
    klok = setTimeout(() => {
      const p = plek();
      if (!p || weg) return;
      log(l, "aanwijzing");
      zet(l, { hulphand: { ...p, sleutel: `hand-${Date.now()}` } });
      if (!gezegd) {
        gezegd = true;
        /* De zin wordt pas gekozen als Bliepo hem echt zegt: een zin die niemand hoorde telt niet mee voor "nooit 2 keer hetzelfde". */
        const tekst = `${variant("aanmoedigTikken", AANMOEDIG_TIKKEN)} ${zin()}`;
        /* S89: "Tik op dit getal", "Sleep een kaart naar dit vak", "Hier mag een kaart liggen": dat licht op zolang hij het zegt. */
        const aan = licht && /\b(dit|deze|hier|hierheen)\b/i.test(tekst) ? licht() : null;
        if (aan) zet(l, { licht: aan });
        const z = zeg(l, tekst);
        z.catch(() => {});
        if (aan) void z.then(() => zet(l, { licht: null }), () => zet(l, { licht: null }));
      }
    }, AANWIJZING_MS);
  };
  return {
    opnieuw: () => {
      zet(l, { hulphand: null });
      zetAan();
    },
    nu: () => {
      const p = plek();
      if (p && !weg) zet(l, { hulphand: { ...p, sleutel: `hand-${Date.now()}` } });
    },
    stop: () => {
      weg = true;
      clearTimeout(klok);
      zet(l, { hulphand: null });
    },
  };
}

/**
 * Wat Bliepo zegt bij een fout, uit de fouttabel. Elke zin heeft varianten (18 november 2026); de kiezer neemt nooit 2
 * keer achter elkaar dezelfde, ook niet over vragen heen.
 *   1e keer: eerste zin (wat het kind koos) + hint. De hint past in het tekstvak en herhaalt geen getal uit de eerste zin.
 *   2e keer: de uitleg (1 reactie, elk getal hooguit 1 keer); of, bij 2 keer dezelfde denkfout, "weer" + een andere
 *   uitleg; of, bij hetzelfde antwoord 2 keer, "Je koos weer …" + de uitleg zonder dat getal.
 * `weerGekozen` = de varianten van "Je koos weer …" voor dit antwoord.
 */
function foutZinnen(l: Lesgids, f: Fout, poging: 1 | 2, eerder: Fout | null, zelfdeAntwoord: boolean, eersteZin: string, weerGekozen: string[]): string[] {
  if (!f.v) {
    /* Denkfout niet duidelijk (komt in deze les niet voor): een zin uit het vaste rijtje en de algemene hint. */
    const eerste = f.eerste || kies(l, ONDUIDELIJK, poging === 2 ? [ONDUIDELIJK_NOG_1_KEER] : []);
    return poging === 1 ? [eerste, f.hint] : [eerste, f.uitleg];
  }
  return foutReactie(variant, f, poging, eerder, zelfdeAntwoord, eersteZin, weerGekozen);
}

/** Het rondje bij de hint: alleen als Bliepo dat getal in deze reactie ook noemt (BOUWREGELS 7.8: rondje alleen bij noemen). */
function lichtBij(f: Licht, zinnen: string[]): GLLicht {
  if (f && f.soort === "getal" && !getallenIn(zinnen.join(" ")).includes(f.n)) return null;
  return lichtVan(f);
}

/**
 * 15.61 (Sara, 30 nov 2026): wat Bliepo noemt licht op. Noemt de hint niets in beeld, maar noemt Bliepo wel het getal dat
 * het kind koos ("15 ligt verder dan het raketje."), dan krijgt dat getal op de lijn (of dat bordje) de felle rand. Nooit
 * het antwoord: het gekozen getal is hier altijd fout.
 */
function lichtFout(f: Licht, zinnen: string[], x: string, b: GLBeeld): GLLicht {
  const hint = lichtBij(f, zinnen);
  if (hint) return hint;
  const n = Number(x);
  if (!Number.isFinite(n) || !getallenIn(zinnen.join(" ")).includes(n)) return null;
  if (b.soort === "lijn" && (b.labels.includes(n) || (n >= b.van && n <= b.tot))) return { soort: "getal", n };
  if (b.soort === "bordjes" && b.getallen.includes(n)) return { soort: "bordje", n };
  return null;
}

/* ---------- het beeld ---------- */

const LEEG: Partial<GLProps> = { bogen: [], extra: [], tik: null, grijs: false, wezens: null, licht: null, hulphand: null };

/** Het handje schuin naast een plek, in de lege ruimte (niet over een ander ding; geleerd bij Tellen). */
const plekNaast = (p: Punt): Punt => ({ x: p.x + 18, y: p.y + 26 });

type Ctx = { beeld: GLBeeld; kaarten: number[]; bordjes: number[] };

/** Het beeld van een vraag (zoals de oude les; de kaarten en bordjes in een willekeurige volgorde, 1.23). */
function maakCtx(v: Vraag): Ctx {
  const kaarten = v.soort === "orden" ? schudNietOplopend(v.opties.map(Number)) : [];
  const bordjes = v.soort === "dichtst" ? schud(v.bordjes!) : [];
  let beeld: GLBeeld;
  if (v.soort === "orden") beeld = { soort: "orden", id: v.id, vakken: v.vakken!, kaarten };
  else if (v.soort === "dichtst") beeld = { soort: "bordjes", id: v.id, getallen: bordjes };
  else beeld = { soort: "lijn", id: v.id, van: v.van!, tot: v.tot!, labels: v.labels!, ...(v.streepjes ? { streepjes: v.streepjes } : {}), ...(v.door ? { door: true } : {}), ...(v.wezens ? { wezens: v.wezens } : {}) };
  return { beeld, kaarten, bordjes };
}
const raketVan = (v: Vraag) => (v.soort === "bij" || v.soort === "natien" || v.soort === "ongeveer" || v.soort === "wie" ? (v.raketje ?? null) : null);

function lijnVan(c: Ctx) {
  return c.beeld.soort === "lijn" ? c.beeld : null;
}

/** Het rondje van de fouttabel in de vorm van het vlak. */
function lichtVan(f: Licht): GLLicht {
  if (!f) return null;
  if (f.soort === "getal") return { soort: "getal", n: f.n };
  if (f.soort === "bordje") return { soort: "bordje", n: f.n };
  return { soort: "vak", i: f.i };
}

/** S89: wat "hier" of "daar" in een zin na een goed antwoord aanwijst: het antwoord (of bij "wie" het getal of het ding). */
function antwoordLicht(v: Vraag, c: Ctx, zin: string): GLLicht {
  if (v.soort === "wie") return /\b(hier|daar) is de\b/i.test(zin) ? { soort: "getal", n: v.n! } : { soort: "wezen", naam: v.goed as Wezen };
  if (v.soort === "orden") return null;
  const n = Number(v.goed);
  if (c.beeld.soort === "bordjes") return { soort: "bordje", n };
  return Number.isFinite(n) ? { soort: "getal", n } : null;
}

/** De lichtgolf bij goed, op de plek van het antwoord (7.6). */
function golfBijGoed(l: Lesgids, v: Vraag, c: Ctx) {
  const s = st(l);
  const lijn = lijnVan(c);
  let plek: Punt | null = null;
  if (lijn && v.soort !== "wie" && v.soort !== "meer") plek = { ...getalPlek(lijn, Number(v.goed)), y: LIJN_Y - 50 };
  else if (lijn && v.soort === "wie") plek = { x: lijnX(lijn).x(v.n!), y: LIJN_Y - 50 };
  else if (lijn && v.soort === "meer") plek = { x: lijnX(lijn).x(v.meer!.b), y: LIJN_Y - 50 };
  else if (c.beeld.soort === "bordjes") plek = bordPlek(c.bordjes.indexOf(Number(v.goed)), c.bordjes.length);
  else if (c.beeld.soort === "orden") plek = vakPlek(3, 4);
  if (plek) zet(l, { golf: { plek, keer: ++s.golf } });
}

/** Het goede antwoord in beeld (na goed of bij het samen voordoen). */
function toonAntwoord(l: Lesgids, v: Vraag, c: Ctx) {
  if (v.soort === "bij" || v.soort === "natien" || v.soort === "ongeveer") zet(l, { extra: [Number(v.goed)] });
  else if (v.soort === "wie") zet(l, { extra: [v.n!] });
  else if (v.soort === "meer") zet(l, { raketje: v.meer!.b, extra: [v.meer!.b] });
  golfBijGoed(l, v, c);
}

/* ---------- antwoorden: kiezen, tikken op een ding, op volgorde ---------- */

/** De keuzeknoppen tegelijk met de zinnen. Een tik tijdens de zin telt. Geen pijl (l.kies vervangt hem). */
async function kiesAntwoord(l: Lesgids, opties: string[], zinnen: string[]): Promise<string> {
  const p = l.kies(opties, { direct: true, weetniet: false });
  log(l, "vraag", { zin: zinnen.join(" "), opties });
  /* De vraag is 1 uiting (LESRECEPT, geleerd bij Tellen en Meer-minder). */
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  const eerst = await Promise.race([z.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
  if (eerst === "gezegd") log(l, "vraag-klaar");
  const x = (await p) ?? "";
  log(l, "tik", { x });
  return x;
}

/** "Wat staat er bij …? Tik erop.": een tik zet een vinkje op het ding (nog een tik haalt het weg); nakijken met het vinkje (6.5). */
async function wieAntwoord(l: Lesgids, zinnen: string[]): Promise<string> {
  let gekozen: string | null = null;
  zet(l, { wezens: { gekozen, tikbaar: true } });
  log(l, "vraag", { zin: zinnen.join(" "), opties: ["wezen"] });
  l.verderWeg?.();
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  void z.then(() => log(l, "vraag-klaar"), () => {});
  for (;;) {
    type Uit = { t: { soort: string; naam: string } | null };
    const tik: Promise<Uit> = l.wachtOpVlak<{ soort: string; naam: string }>("wezenTik").then((t) => ({ t }));
    const knop: Promise<Uit> | null = gekozen === null ? null : l.knoppen(["controleer"]).then(() => ({ t: null }));
    const r: Uit = await Promise.race(knop ? [tik, knop] : [tik]);
    if (!r.t) break;
    gekozen = gekozen === r.t.naam ? null : r.t.naam;
    log(l, "kies", { gekozen });
    speelLesgeluid("tik");
    zet(l, { wezens: { gekozen, tikbaar: true } });
  }
  log(l, "tik", { x: gekozen });
  zet(l, { wezens: { gekozen, tikbaar: false } });
  return gekozen as string;
}

/** Op volgorde: slepen of tikken; als alle vakken vol zijn komt het vinkje (6.5). Na ± 6 s stilte wijst het handje een leeg vak aan. */
async function ordenAntwoord(l: Lesgids, v: Vraag, c: Ctx, zinnen: string[]): Promise<string> {
  const s = st(l);
  const goed = v.goed.split(",").map(Number);
  let stand: (number | null)[] = [...v.vakken!];
  const volgende = () => goed.find((n, i) => stand[i] !== n && !stand.includes(n)) ?? null;
  zetTestAntwoord(volgende() === null ? null : String(volgende()));
  zet(l, { orden: { actief: true, terug: s.terug } });
  const eersteLeeg = () => {
    const i = stand.findIndex((n) => n === null);
    return i < 0 ? null : { plek: plekNaast(vakPlek(i, 4)) };
  };
  const hand = handKlok(l, eersteLeeg, () => variant("ordenHand", ZIN.ordenHand), () => {
    const i = stand.findIndex((n) => n === null);
    return i < 0 ? null : { soort: "vak", i };
  });
  const eerst = l.wachtOpVlak<{ soort: string; vakken: (number | null)[] }>("ordenStand");
  /* De eerste keer per les zegt Bliepo hoe het werkt (3.15). */
  const zin = s.ordenUitgelegd ? zinnen : [...zinnen, ZIN.ordenHoe];
  s.ordenUitgelegd = true;
  const zo = zegOpdracht(l, zin, eerst);
  void zo.then(() => {
    log(l, "vraag-klaar");
    hand.opnieuw();
  }, () => {});
  let melding: Promise<{ soort: string; vakken: (number | null)[] }> = eerst;
  for (;;) {
    type Uit = { t: { soort: string; vakken: (number | null)[] } | null };
    const vol = stand.every((n) => n !== null);
    const tik: Promise<Uit> = melding.then((t) => ({ t }));
    const knop: Promise<Uit> | null = vol ? l.knoppen(["controleer"]).then(() => ({ t: null })) : null;
    const r: Uit = await Promise.race(knop ? [tik, knop] : [tik]);
    if (!r.t) break;
    stand = r.t.vakken;
    log(l, "kaart", { stand });
    speelLesgeluid("tik");
    hand.opnieuw();
    zetTestAntwoord(volgende() === null ? null : String(volgende()));
    melding = l.wachtOpVlak<{ soort: string; vakken: (number | null)[] }>("ordenStand");
  }
  hand.stop();
  zetTestAntwoord(null);
  zet(l, { orden: { actief: false, terug: s.terug } });
  const x = stand.join(",");
  log(l, "tik", { x });
  void c;
  return x;
}

/* ---------- samen voordoen (2e fout; draaiboek §3 E.3 en F.3) ---------- */

/** Bliepo springt zelf over de lijn, 1 per keer; elke sprong krijgt een boog die blijft staan (draaiboek §0, §3 B). */
async function springSamen(l: Lesgids, lijn: Extract<GLBeeld, { soort: "lijn" }>, van: number, naar: number, telZin: (k: number, i: number) => string | null) {
  const stap = Math.sign(naar - van) || 1;
  const bogen: [number, number][] = [];
  let i = 0;
  for (let k = van + stap; stap > 0 ? k <= naar : k >= naar; k += stap) {
    i++;
    bogen.push([k - stap, k]);
    zet(l, { bogen: [...bogen], licht: lijn.labels.includes(k) ? { soort: "getal", n: k } : null });
    speelLesgeluid("tik");
    const z = telZin(k, i);
    /* De laatste sprong: geen eigen zin; de zin bij het doel komt meteen (de boog verschijnt intussen). */
    if (z) await zegDoor(l, z);
  }
  return bogen;
}

/**
 * Het samen voordoen na de 2e fout: Bliepo zet de getallen klaar en springt samen met het kind over de lijn (bogen
 * blijven staan), nu pas het antwoord in beeld (15.11). Dan de kleine stap van het kind: het getal of het ding
 * aantikken, of de laatste kaart in het vak slepen. Vangnet: 20 s niets of 3 keer mis = Bliepo doet het, zonder "Ja".
 */
async function samenDoen(l: Lesgids, v: Vraag, c: Ctx) {
  const s = st(l);
  zet(l, { ...LEEG });
  let zelf = false;
  let klaarLicht: (z: string) => GLLicht = () => null;

  if (v.soort === "orden") {
    const goed = v.goed.split(",").map(Number);
    s.terug++;
    zet(l, { orden: { actief: false, terug: s.terug } });
    await zegDoor(l, variant("samen", ZIN.samen(v)));
    const gelegd: { n: number; vak: number }[] = [];
    for (let i = 1; i < goed.length - 1; i++) {
      gelegd.push({ n: goed[i], vak: i });
      zet(l, { orden: { actief: false, terug: s.terug, zet: { kaarten: [...gelegd], k: ++s.zetK } }, licht: { soort: "vak", i } });
      speelLesgeluid("tik");
      await zegDoor(l, variant(i === 1 ? "samenOrden" : "samenOrdenDan", ZIN.samenOrden(goed[i - 1], goed[i], i === 1)));
    }
    zet(l, { licht: null });
    /* De kleine stap: de laatste kaart in het laatste vak (het handje doet het voor, het antwoord staat al in beeld). */
    const laatst = goed.at(-1)!;
    const van = kaartThuis(c.kaarten.indexOf(laatst), c.kaarten.length);
    const naar = vakPlek(goed.length - 1, goed.length);
    zet(l, { orden: { actief: true, terug: s.terug, zet: { kaarten: [...gelegd], k: ++s.zetK } } });
    haak(l, { soort: "ordenSamen", goed: String(laatst), vraag: v.id });
    zetTestAntwoord(String(laatst));
    const hand = handKlok(l, () => ({ plek: plekNaast(van), naar: plekNaast(naar) }), () => variant("samenHand", ZIN.samenHand(v)), () => ({ soort: "vak", i: goed.length - 1 }));
    let gedaan: (() => void) | null = null;
    const klaar = new Promise<void>((r) => (gedaan = r));
    void zegOpdracht(l, [variant("samenStap", ZIN.samenStap(v))], klaar).then(() => hand.opnieuw(), () => {});
    try {
      let mis = 0;
      for (;;) {
        const t = await Promise.race([l.wachtOpVlak<{ soort: string; vakken: (number | null)[] }>("ordenStand"), l.wacht(VANGNET_MS).then(() => null)]);
        (gedaan as (() => void) | null)?.();
        if (t && t.vakken.join(",") === v.goed) {
          log(l, "tik", { x: laatst, samen: true });
          break;
        }
        if (t === null || ++mis >= 3) {
          log(l, "vangnet", { mis });
          zelf = true;
          break;
        }
        /* Anders gelegd: alles weer zoals Bliepo het legde, en het handje doet het meteen voor. */
        log(l, "tik", { x: t.vakken.join(","), samen: true });
        zet(l, { orden: { actief: true, terug: s.terug, zet: { kaarten: [...gelegd], k: ++s.zetK } } });
        hand.nu();
      }
    } finally {
      hand.stop();
    }
    zet(l, { orden: { actief: false, terug: s.terug, zet: { kaarten: [...gelegd, { n: laatst, vak: goed.length - 1 }], k: ++s.zetK } } });
  } else {
    /* De lijn waarop Bliepo springt: bij "ongeveer" met alle streepjes, bij "meer" en "dichtst" een lijn met de getallen. */
    let lijn = lijnVan(c);
    if (v.soort === "ongeveer" && lijn) {
      lijn = { ...lijn, id: `${v.id}-samen`, streepjes: undefined };
      zet(l, { beeld: lijn, raketje: v.raketje ?? null });
    } else if (v.soort === "meer") {
      lijn = { soort: "lijn", id: `${v.id}-samen`, van: 10, tot: 20, labels: Array.from({ length: 11 }, (_, i) => 10 + i) };
      zet(l, { beeld: lijn, raketje: null });
    } else if (v.soort === "dichtst") {
      const labels = [...new Set([0, 20, v.n!, ...v.bordjes!])].sort((a, b) => a - b);
      lijn = { soort: "lijn", id: `${v.id}-samen`, van: 0, tot: 20, labels };
      zet(l, { beeld: lijn, raketje: null });
    }
    if (!lijn) return;
    const start = sprongStart(v);
    const doel = v.soort === "wie" ? v.n! : v.soort === "meer" ? v.meer!.b : v.soort === "dichtst" ? v.n! : Number(v.goed);
    /* S89 (2 dec 2026): het beginnetal licht op bij de zin die het noemt ("Ik begin bij de 5."), niet al bij "Kom, we
       springen samen." (was: aan vanaf het begin van het hele stuk). */
    const startLicht = (z: string): GLLicht => (getallenIn(z).includes(start) || /\bhier\b/i.test(z) ? { soort: "getal", n: start } : null);
    if (v.soort === "ongeveer") {
      await zegDoor(l, variant("samen", ZIN.samen(v)), variant("samenStreepjes", ZIN.samenStreepjes));
      zet(l, { licht: { soort: "getal", n: start } });
      await zegDoor(l, variant("samenBegin", ZIN.samenBegin(v)));
    } else await zegMetLicht(l, [variant("samen", ZIN.samen(v)), variant("samenBegin", ZIN.samenBegin(v))], startLicht);
    zet(l, { licht: { soort: "getal", n: start } });
    /* Samen springen. Bij "dichtst" telt Bliepo de sprongen (1, 2), anders zegt hij het getal waar het raketje landt. */
    await springSamen(l, lijn, start, doel, (k, i) => (k === doel ? null : v.soort === "dichtst" ? ZIN.samenTelSprong(i) : ZIN.samenSprong(k)));
    /* Bij het doel: het getal komt erbij (nu pas het antwoord in beeld, 15.11). */
    const doelGetal = v.soort === "dichtst" ? Number(v.goed) : doel;
    if (v.soort === "bij" || v.soort === "natien" || v.soort === "ongeveer" || v.soort === "wie") zet(l, { extra: [doel] });
    const doelLicht: GLLicht = v.soort === "wie" ? { soort: "wezen", naam: v.goed as Wezen } : { soort: "getal", n: doelGetal };
    zet(l, { licht: doelLicht });
    speelLesgeluid("tik");
    /* S89: "Hier is de 12. Daar staat de ufo.": eerst de 12, dan de ufo (was: de ufo bij allebei de zinnen). */
    const doelZin = variant("samenDoel", ZIN.samenDoel(v));
    if (v.soort === "wie" && /^Hier is de/.test(doelZin)) {
      const [a, ...rest] = doelZin.split(/(?<=\.) /);
      zet(l, { licht: { soort: "getal", n: v.n! } });
      await zegDoor(l, a);
      zet(l, { licht: doelLicht });
      await zegDoor(l, rest.join(" "));
    } else await zegDoor(l, doelZin);
    /* 15.68 (Sara, 29/30 nov 2026): geen vage plek. Het getal (of ding) houdt zijn felle rand tot het kind erop tikt, zodat
       "Wil jij erop tikken?" precies 1 plek aanwijst. */

    /* De kleine stap: het kind tikt het getal (of het ding) aan. */
    const wie = v.soort === "wie";
    const tikGetal = doelGetal;
    if (wie) zet(l, { wezens: { gekozen: null, tikbaar: true, alleen: v.goed } });
    else zet(l, { tik: [tikGetal] });
    const doelPlek: Punt = wie ? (() => { const p = wezenPlek(v.goed as Wezen, lijnX(lijn).x(v.n!)); return { x: p.x + 10, y: p.y + 20 }; })() : plekNaast(getalPlek(lijn, tikGetal));
    haak(l, { soort: wie ? "wezenSamen" : "getalSamen", goed: wie ? v.goed : String(tikGetal), vraag: v.id });
    zetTestAntwoord(wie ? v.goed : String(tikGetal));
    const hand = handKlok(l, () => ({ plek: doelPlek }), () => variant("samenHand", ZIN.samenHand(v)));
    let gedaan: (() => void) | null = null;
    const klaar = new Promise<void>((r) => (gedaan = r));
    void zegOpdracht(l, [variant("samenStap", ZIN.samenStap(v))], klaar).then(() => hand.opnieuw(), () => {});
    try {
      const t = await Promise.race([l.wachtOpVlak(wie ? "wezenTik" : "getalTik"), l.wacht(VANGNET_MS).then(() => null)]);
      (gedaan as (() => void) | null)?.();
      if (t === null) {
        log(l, "vangnet", {});
        zelf = true;
      } else log(l, "tik", { x: wie ? v.goed : tikGetal, samen: true });
    } finally {
      hand.stop();
      zet(l, { tik: null, wezens: null, licht: null });
    }
    if (v.soort === "meer") zet(l, { raketje: v.meer!.b });
    klaarLicht = (z: string) => (/\b(hier|daar)\b/i.test(z) ? doelLicht : null);
  }
  haak(l, null);
  zetTestAntwoord(null);
  await l.wacht(DENK_MS);
  golfBijGoed(l, v, c);
  speelLesgeluid("goed");
  bliepoScherm("goed");
  /* S89: "Kijk, hier is de 8.", "Precies, daar staat het raketje.": dat licht op zolang Bliepo het zegt. */
  await zegMetLicht(l, [zelf ? variant("samenZelf", ZIN.samenZelf(v)) : variant("samenKlaar", ZIN.samenKlaar(v))], klaarLicht);
}

/* ---------- een vraag ---------- */

async function speelVraag(l: Lesgids, v: Vraag, eersteVraag: boolean, stopNaFout?: () => boolean): Promise<Uitkomst> {
  const s = st(l);
  const c = maakCtx(v);
  const opties = v.soort === "orden" || v.soort === "wie" ? null : schud(v.opties);
  const fouten = foutenVan(v);
  /* Een nieuw beeld (Bliepo tovert het tevoorschijn); de zin van de vorige vraag gaat weg (geleerd bij Tellen). */
  void l.zeg().catch(() => {});
  zet(l, { ...LEEG, beeld: c.beeld, raketje: raketVan(v), orden: v.soort === "orden" ? { actief: false, terug: ++s.terug } : null });
  speelLesgeluid("verschijn");
  /* De vraag komt met het nieuwe beeld (zoals Synthesis), ±0,7 s na het einde van de vorige zin (15.27). */
  await l.wacht(150);

  let zinnen = ZIN.vraag(v);
  let eerder: Fout | null = null;
  let eersteX: string | null = null;
  let eersteZin = "";
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    let x: string;
    if (opties) {
      zetTestAntwoord(v.goed);
      haak(l, { soort: "kies", opties, goed: v.goed, poging, vraag: v.id }, poging === 1);
      x = await kiesAntwoord(l, opties, zinnen);
    } else if (v.soort === "wie") {
      zetTestAntwoord(v.goed);
      haak(l, { soort: "wie", opties: v.opties, goed: v.goed, poging, vraag: v.id }, poging === 1);
      x = await wieAntwoord(l, zinnen);
    } else {
      haak(l, { soort: "orden", goed: v.goed, kaarten: c.kaarten, fout: Object.keys(fouten), poging, vraag: v.id }, poging === 1);
      x = await ordenAntwoord(l, v, c, zinnen);
    }
    haak(l, null);
    await l.wacht(DENK_MS);
    if (x === v.goed) {
      zet(l, { wezens: null, licht: null });
      toonAntwoord(l, v, c);
      speelLesgeluid("goed");
      bliepoScherm("goed");
      const zz = poging === 1 ? lofZinnen(l, v, eersteVraag) : [bevestig(l)];
      log(l, "reactie", { soort: poging === 1 ? "goed" : "goed-na-fout", vraag: v.id, zin: zz.join(" ") });
      /* S89: "Ja, daar is de 12." licht de 12 op zolang Bliepo het zegt. */
      await zegMetLicht(l, zz, (z) => (/\b(hier|daar)\b/i.test(z) ? antwoordLicht(v, c, z) : null));
      return noteer(l, v.id, poging === 1 ? "goed" : "naFout");
    }
    /* Geen fout-geluidje en geen rood op de keuze; alleen Bliepo's scherm kleurt rood (BOUWREGELS 5.3). */
    bliepoScherm("fout");
    s.opRij = 0;
    const f = fouten[x] ?? lijnFout(x, v);
    legDenkfoutVast(l, { vraag: v.id, antwoord: x, denkfout: f.code, poging });
    if (stopNaFout?.()) {
      log(l, "reactie", { soort: "proef-stop", vraag: v.id, x, denkfout: f.code });
      zet(l, { wezens: null });
      return noteer(l, v.id, "gestopt");
    }
    const fz = foutZinnen(l, f, poging, eerder, x === eersteX, eersteZin, ZIN.weerGekozen(x, v)).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x, denkfout: f.code, zin: fz.join(" ") });
    /* Het vinkje gaat weg; gelegde kaarten blijven even liggen bij de hint en glijden daarna terug (geen schudden, geen rood). */
    zet(l, { wezens: null });
    if (poging === 1) {
      /* 1e fout: het rondje om wat Bliepo noemt (nooit om het antwoord, 15.17). S89: per zin, alleen zolang hij het zegt. */
      await zegMetLicht(l, fz, (z) => lichtZin(f.licht, z, x, c));
      if (v.soort === "orden") zet(l, { orden: { actief: false, terug: ++s.terug } });
      /* De vraag komt terug in andere woorden (3.23; zo staat er altijd een vraag of opdracht, F16). */
      zinnen = [variant("opnieuw", ZIN.opnieuw(v))];
      eerder = f;
      eersteX = x;
      eersteZin = fz[0];
      continue;
    }
    /* 2e fout (15.11): uitleg, dan samen springen; het kind doet de laatste stap. Het gekozen getal licht op als Bliepo het noemt (15.61). */
    await zegMetLicht(l, fz, (z) => lichtZin(null, z, x, c));
    await samenDoen(l, v, c);
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

/* ---------- de uitleg na Nee (draaiboek stap 4; BOUWREGELS 4.5: de 6 stappen) ---------- */

async function uitlegRoute(l: Lesgids, naProef: boolean) {
  const lijn: Extract<GLBeeld, { soort: "lijn" }> = { soort: "lijn", id: "uitleg", van: 0, tot: 10, labels: Array.from({ length: 11 }, (_, i) => i) };
  void l.zeg().catch(() => {});
  /* Voortgangsbalk: de uitleg heeft 2 stappen voor het kind (springen en "hoe ver sprong hij?"). */
  st(l).uitlegTotaal += 2;
  zet(l, { ...LEEG, beeld: lijn, raketje: null, orden: null });
  speelLesgeluid("verschijn");
  await l.wacht(300);
  /* 1. Samen beginnen en geruststellen. 2. 1 ding uitleggen en laten zien. */
  if (!naProef) await zegDoor(l, kiesNee(l.naam));
  await zegDoor(l, ...variantStukken("uitlegLijn", ZIN.uitlegLijn));
  /* S86 (Sara, 2 dec 2026, zoals Synthesis): waar het raketje begint en de opdracht samen op 1 scherm (3 zinnen). Was: "Het
     raketje begint bij de 0." als eigen stuk met de pijl, daarna de opdracht. De 0 licht op tot de opdracht gezegd is. */
  zet(l, { raketje: 0, licht: { soort: "getal", n: 0 } });
  const startZin = variant("uitlegStart", ZIN.uitlegStart);

  /* 3. De kleine stap: het raketje laten springen tot de 3 (draaiboek §3 A en B). Alleen de volgende getallen zijn wit. */
  const doel = 3;
  let nu = 0;
  const bogen: [number, number][] = [];
  const tikbaar = () => Array.from({ length: doel - nu }, (_, i) => nu + 1 + i);
  zet(l, { tik: tikbaar(), grijs: true });
  haak(l, { soort: "spring", goed: String(nu + 1), vraag: "uitleg-springen" }, true);
  zetTestAntwoord(String(nu + 1));
  const hand = handKlok(l, () => ({ plek: plekNaast(getalPlek(lijn, nu + 1)) }), () => variant("uitlegSpringHand", ZIN.uitlegSpringHand), () => ({ soort: "getal", n: nu + 1 }));
  let eerste: (() => void) | null = null;
  const gedaan = new Promise<void>((r) => (eerste = r));
  /* S89 (2 dec 2026): de 0 licht op bij "Het raketje begint bij de 0", de 3 bij "springen tot de 3", daarna niets (was: de 0
     tijdens alle 3 de zinnen). */
  void zegOpdrachtMetLicht(l, [startZin, ...variantStukken("uitlegSpring", ZIN.uitlegSpring)], gedaan, (z) => {
    const n = getallenIn(z)[0];
    return n === undefined ? null : { soort: "getal", n };
  }).then(() => {
    log(l, "vraag-klaar");
    /* Nog niets getikt: de 0 hoeft niet meer op te lichten. */
    if (nu === 0 && mis === 0) zet(l, { licht: null });
    hand.opnieuw();
  }, () => {});
  let mis = 0;
  let sinds = Date.now();
  let zelf = false;
  let wachtend: Promise<{ soort: string; n: number }> | null = null;
  while (nu < doel) {
    const rest = Math.max(500, VANGNET_MS - (Date.now() - sinds));
    const melding = wachtend ?? l.wachtOpVlak<{ soort: string; n: number }>("getalTik");
    wachtend = null;
    const t = await Promise.race([melding, l.wacht(rest).then(() => null)]);
    (eerste as (() => void) | null)?.();
    if (t === null || mis >= 3) {
      zelf = true;
      break;
    }
    log(l, "tik", { x: t.n, samen: true });
    /* Een getal waar het raketje al geweest is (dubbel getikt): niets. */
    if (t.n <= nu) continue;
    if (t.n === nu + 1) {
      /* Goed: het raketje springt, met een boog; Bliepo zegt niets tussen de sprongen (draaiboek §3 B.1). */
      bogen.push([nu, t.n]);
      nu = t.n;
      speelLesgeluid("tik");
      zet(l, { raketje: nu, bogen: [...bogen], tik: nu < doel ? tikbaar() : null });
      sinds = Date.now();
      hand.opnieuw();
      zetTestAntwoord(nu < doel ? String(nu + 1) : null);
      if (nu < doel) haak(l, { soort: "spring", goed: String(nu + 1), vraag: "uitleg-springen" });
      continue;
    }
    /* Een sprong overslaan (draaiboek §3 B.3 en B.5): het raketje blijft staan en Bliepo zegt "steeds 1". */
    mis++;
    hand.stop();
    /* Elke variant eindigt met wat het kind doet: de les wacht hierna op een tik (F16). */
    const zinnen = t.n === doel && nu === 0 && mis === 1 ? variantStukken("uitlegOverslaan", ZIN.uitlegHeleStuk) : mis === 1 ? variantStukken("uitlegOverslaan", ZIN.uitlegOverslaan) : variantStukken("uitlegOverslaan", ZIN.uitlegOverslaanWeer);
    /* Dit hoort bij de opdracht (het kind springt verder): geen pijl, en een tik tijdens de zin telt (zoals de klokles). */
    wachtend = l.wachtOpVlak<{ soort: string; n: number }>("getalTik");
    /* S89 (2 dec 2026): per zin wat hij noemt: "Daar wil het raketje straks heen" / "meteen op het eind" = het getal dat het
       kind tikte; "het getal vlak naast het raketje" / "het volgende getal" = het getal na het raketje. Was: het getal
       onder het raketje tijdens de hele opdracht. */
    const getikt = t.n;
    const naNu = nu + 1;
    if (mis < 3)
      await zegOpdrachtMetLicht(l, zinnen, wachtend, (z) =>
        /\bdaar\b|op het eind/i.test(z) ? { soort: "getal", n: getikt } : /vlak naast het raketje|volgende getal/i.test(z) ? { soort: "getal", n: naNu } : null,
      );
    zet(l, { licht: null });
    if (mis >= 3) {
      zelf = true;
      break;
    }
    hand.opnieuw();
  }
  hand.stop();
  if (zelf) {
    log(l, "vangnet", { mis });
    zet(l, { tik: null });
    while (nu < doel) {
      bogen.push([nu, nu + 1]);
      nu++;
      zet(l, { raketje: nu, bogen: [...bogen] });
      speelLesgeluid("tik");
      await l.wacht(SPRONG_MS);
    }
    await zegDoor(l, variant("uitlegSpringZelf", ZIN.uitlegSpringZelf));
  }
  zet(l, { tik: null, grijs: false });
  haak(l, null);
  zetTestAntwoord(null);
  uitlegStap(l);
  /* Na de laatste sprong even kijken (de boog komt erbij), dan de vraag (draaiboek §3 B.1: de laatste sprong + 1 à 2 s). */
  if (!zelf) await l.wacht(700);

  /* 4. De vraag (draaiboek stap 4.4: "hoe ver sprong hij?"). 5. Goed = bevestigen en uitleggen waarom. */
  const opties = schud(UITLEG_VRAAG.opties);
  let zinnen = [ZIN.uitlegVraag];
  let eerder: Fout | null = null;
  let eersteX: string | null = null;
  let eersteZin = "";
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    zetTestAntwoord(UITLEG_VRAAG.goed);
    haak(l, { soort: "kies", opties, goed: UITLEG_VRAAG.goed, poging, vraag: UITLEG_VRAAG.id }, poging === 1);
    const x = await kiesAntwoord(l, opties, zinnen);
    haak(l, null);
    await l.wacht(DENK_MS);
    if (x === UITLEG_VRAAG.goed) {
      speelLesgeluid("goed");
      bliepoScherm("goed");
      const zz = [poging === 1 ? lofZin(l, true, false) : bevestig(l), variant("uitlegWaarom", ZIN.uitlegWaarom)];
      log(l, "reactie", { soort: poging === 1 ? "goed" : "goed-na-fout", vraag: UITLEG_VRAAG.id, zin: zz.join(" ") });
      await zegDoor(l, ...zz);
      break;
    }
    bliepoScherm("fout");
    st(l).opRij = 0;
    const f = uitlegFout(x);
    legDenkfoutVast(l, { vraag: UITLEG_VRAAG.id, antwoord: x, denkfout: f.code, poging });
    const fz = foutZinnen(l, f, poging, eerder, x === eersteX, eersteZin, ZIN.weerGekozen(x, VRAGEN[0])).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: UITLEG_VRAAG.id, x, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      await zegMetLicht(l, fz, (z) => lichtZin(f.licht, z, null, { beeld: lijn, kaarten: [], bordjes: [] }));
      zinnen = [ZIN.uitlegVraagOpnieuw];
      eerder = f;
      eersteX = x;
      eersteZin = fz[0];
      continue;
    }
    /* 2e fout: uitleg, en samen de bogen tellen; het kind tikt de 3 aan (kleine stap). */
    await zegDoor(l, ...fz);
    await zegDoor(l, variant("samen", ZIN.uitlegSamen));
    for (let k = 1; k <= doel; k++) {
      zet(l, { licht: { soort: "getal", n: k } });
      speelLesgeluid("tik");
      await zegDoor(l, ZIN.uitlegSamenTel(k));
    }
    zet(l, { licht: null });
    await zegDoor(l, variant("uitlegSamenKlaar", ZIN.uitlegSamenKlaar));
    zet(l, { tik: [doel] });
    haak(l, { soort: "getalSamen", goed: String(doel), vraag: UITLEG_VRAAG.id });
    zetTestAntwoord(String(doel));
    const h = handKlok(l, () => ({ plek: plekNaast(getalPlek(lijn, doel)) }), () => variant("samenHand", ZIN.uitlegSamenHand));
    let klaar: (() => void) | null = null;
    const k2 = new Promise<void>((r) => (klaar = r));
    /* S89: "Tik jij de 3 aan?": de 3 licht op zolang Bliepo het zegt. */
    void zegOpdrachtMetLicht(l, [variant("samenStap", ZIN.uitlegSamenStap)], k2, () => ({ soort: "getal", n: doel })).then(() => h.opnieuw(), () => {});
    const t = await Promise.race([l.wachtOpVlak("getalTik"), l.wacht(VANGNET_MS).then(() => null)]);
    (klaar as (() => void) | null)?.();
    h.stop();
    zet(l, { tik: null });
    haak(l, null);
    zetTestAntwoord(null);
    if (t === null) log(l, "vangnet", {});
    else log(l, "tik", { x: doel, samen: true });
    await l.wacht(DENK_MS);
    speelLesgeluid("goed");
    bliepoScherm("goed");
    /* Het aantal sprongen is net gezegd ("1. 2. 3. Zoveel sprongen …"): niet nog een keer; na het vangnet geen "Ja". */
    /* S89: "Ja, daar staat het raketje nu." = de 3. */
    await zegMetLicht(l, [t === null ? variant("samenZelf", ZIN.uitlegSamenZelf) : variant("samenKlaar", ZIN.uitlegSamenNa)], (z) => (/\bdaar\b/i.test(z) ? { soort: "getal", n: doel } : null));
  }
  uitlegStap(l);
  /* 6. Met minder hulp verder. */
  await zegDoor(l, variant("nuJij", ZIN.nuJij));
}

/* ---------- de les ---------- */

const gouden: Lesdraaiboek = {
  id: "squla-getallenlijn-kat-1-gouden",
  titel: "Het raketje op de getallenlijn",
  /* Begint met "Squla": dan kleurt het lesscherm de getallen in Bliepo's tekst (data-squla; geleerd bij Tellen). */
  synthesis: "Squla groep 3 · Getallenlijn · Getallenlijn met een figuur · level 1 · gouden les (nieuwe versie van squla-getallenlijn-kat-1) · verloop draaiboek Getallenlijn (Count the Jumps)",
  indeling: "synthesis",
  browserstem: true,
  /* BOUWREGELS 15.27: zinnen van 1 stuk onder elkaar, pijl rechts als snelkoppeling, een tik stopt de stem. */
  pijlZoalsSynthesis: true,
  /* Bliepo praat zijn zinnen helemaal uit (15.27 punt 5; lib/stem.ts heelUitpraten). */
  stemHeelUitpraten: true,
  /* Elk woord licht op als Bliepo het zegt, ook met de browserstem (BOUWREGELS 3.7, 10 nov 2026; lib/stem.ts woordenMee). */
  woordenMeeMetStem: true,
  /* De oude kaart (KaartGetallenlijn) gebruikt deze les niet meer sinds het nieuwe eindscherm (27 nov 2026). */
  kaarttekening: KaartGetallenlijn,
  nacht: true,
  voorwerpen: GETALLENLIJN_VOORWERPEN,
  eindscherm: true,
  eindLeerzin: "Je kunt nu zien bij welk getal het raketje staat.",
  eindPlaatje: "/voorwerpen/raketje.png",
  eindOnderwerp: "De getallenlijn",
  eindKaartZin: EIND_TIK_KAART,
  async speel(l) {
    STAAT.delete(l);
    l.voortgang?.(0);
    log(l, "start");
    if (l.snelEinde) return snelNaarEinde(l);
    /* Het voorbeeld op het beginscherm (4.1): de lijn en het raketje van vraag 1. */
    const c0 = maakCtx(VRAGEN[0]);
    l.vlak<GLProps>(GetallenlijnGoudenVlak, { beeld: c0.beeld, raketje: raketVan(VRAGEN[0]) });
    speelLesgeluid("verschijn");
    await l.wacht(600);

    /* Stap 3. Groet en startvraag zijn 1 stuk (Sara, 10 november 2026): Ja = proef van 2 opgaven, 2 fouten = alsnog de
       uitleg; Nee = de uitleg. Zonder eerdere tik zegt Bliepo het hele stuk bij de eerste tik (lib/stem.ts heelUitpraten). */
    /* Verdergaan (15.53): Bliepo heet welkom terug; geen groet, startvraag, proef of uitleg, en verder waar het kind was. */
    if (l.hervat) {
      st(l).naamKeer = 1;
      st(l).naamVraag = 0;
      /* De balk staat weer waar hij was: de stappen van de uitleg die het kind al deed, tellen mee. */
      st(l).uitlegTel = st(l).uitlegTotaal = Number(l.hervat.extra.uitleg ?? 0);
      await zegDoor(l, l.openingsZin ?? NAAM_GROET);
      for (let i = 0; i < VRAGEN.length; i++) {
        if (klaarAl(l, VRAGEN[i].id)) continue;
        st(l).laatste = i === VRAGEN.length - 1;
        await speelVraag(l, VRAGEN[i], i === 0);
      }
      zet(l, { ...LEEG, beeld: { soort: "leeg", id: "einde" }, raketje: null, orden: null });
      l.voortgang?.(1);
      await eindeScherm(l);
      return;
    }
    /* Opnieuw doen na de beste kleur (15.60, zoals Synthesis): eerst de groet, dan "dit ken je al", en meteen de 15 vragen.
       Geen startvraag, proef of uitleg. */
    if (l.zonderUitleg) {
      st(l).naamKeer = 1;
      st(l).naamVraag = 0;
      await zegDoor(l, ...[NAAM_GROET, l.openingsZin ?? ""].filter(Boolean));
      for (let i = 0; i < VRAGEN.length; i++) {
        st(l).laatste = i === VRAGEN.length - 1;
        await speelVraag(l, VRAGEN[i], i === 0);
      }
      zet(l, { ...LEEG, beeld: { soort: "leeg", id: "einde" }, raketje: null, orden: null });
      l.voortgang?.(1);
      await eindeScherm(l);
      return;
    }
    log(l, "vraag", { zin: "startvraag", opties: ["Ja", "Nee"] });
    zetTestAntwoord("Nee");
    haak(l, { soort: "kies", opties: ["Ja", "Nee"], goed: "Nee", poging: 1, vraag: "start" }, true);
    const pStart = l.kies(["Ja", "Nee"], { direct: true, weetniet: false });
    /* Groet en vraag in 1 alinea (19 nov 2026, keuring F16/15.37): als 2 alinea's stond de groet soms 3 s alleen wit in beeld,
       met Ja en Nee al tikbaar en de vraag nog gedimd. Nu komen ze samen in beeld en worden ze samen uitgesproken. */
    /* Opnieuw doen (15.59): eerst zeggen dat het kind de les al deed. */
    void (l.openingsZin ? zegDoor(l, l.openingsZin, `${NAAM_GROET} ${variant("start", ZIN.start)}`) : zeg(l, `${NAAM_GROET} ${variant("start", ZIN.start)}`)).catch(() => {});
    st(l).naamKeer = 1;
    st(l).naamVraag = 0;
    const start = await pStart;
    haak(l, null);
    log(l, "tik", { x: start });
    await l.wacht(DENK_MS);

    let uitleg = start !== "Ja";
    let vanaf = 0;
    if (start === "Ja") {
      await zegDoor(l, variant("proefBegin", ZIN.proefBegin));
      let proefFouten = 0;
      st(l).proef = [];
      for (let i = 0; i < 2 && !uitleg; i++) {
        const uit = await speelVraag(l, VRAGEN[i], i === 0, () => ++proefFouten >= 2);
        if (uit === "gestopt") uitleg = true;
      }
      log(l, "proef", { fouten: proefFouten, uitleg });
      /* Verdergaan (15.53): alleen een gehaalde proef telt; dan pas worden de 2 vragen onthouden. */
      const proef = st(l).proef ?? [];
      st(l).proef = null;
      if (!uitleg) for (const [vraag, uit, fouten] of proef) l.stap?.(vraag, uit, fouten);
      if (uitleg) {
        await zegDoor(l, ...variantStukken("proefLastig", ZIN.proefLastig));
        /* De vragen uit de proef tellen niet: alle 15 komen na de uitleg. Voor de balk telt een afgemaakte proefvraag
           wel mee (hij gaat nooit terug; 28 nov 2026). */
        const s = st(l);
        s.uitlegTel += s.eerste.size;
        s.uitlegTotaal += s.eerste.size;
        if (s.uitlegTel) l.onthoud?.("uitleg", s.uitlegTel);
        st(l).eerste.clear();
        st(l).momenten.delete("eerste");
      } else {
        await zegDoor(l, variant("proefGoed", ZIN.proefGoed));
        vanaf = 2;
      }
    }
    if (uitleg) await uitlegRoute(l, start === "Ja");

    /* Stap 7. De 15 vragen van squla-getallenlijn-kat-1. */
    for (let i = vanaf; i < VRAGEN.length; i++) {
      st(l).laatste = i === VRAGEN.length - 1;
      await speelVraag(l, VRAGEN[i], i === 0);
    }

    /* Einde: het nieuwe eindscherm (27 nov 2026). Was: slotzin (ZIN.slot), de kaart (KaartGetallenlijn), een eindzin
       (EINDE / EINDE_VEEL_FOUTEN) met "Tik op de kaart." (ZIN.kaartTik) en het afscheid (afscheidNa). */
    zet(l, { ...LEEG, beeld: { soort: "leeg", id: "einde" }, raketje: null, orden: null });
    /* Voortgangsbalk (15.54): aan het eind precies vol. */
    l.voortgang?.(1);
    await eindeScherm(l);
  },
};

/**
 * Percentage goed in 1 keer en de denkfouten van deze speelbeurt (voor de kleur van de kaart en het bewaren). Op de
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
  const n = Math.min(totaal, l.snelEinde === "alles" ? 5 : l.snelEinde === "moeite" ? 1 : 3);
  l.vlak<GLProps>(GetallenlijnGoudenVlak, { beeld: maakCtx(VRAGEN[0]).beeld, raketje: raketVan(VRAGEN[0]) });
  /* Eerst de groet: bij een geplakte link komt dan de afspeelknop (15.38) en mag er daarna geluid klinken. */
  await zeg(l, NAAM_GROET);
  await l.wacht(300);
  for (let i = 0; i < n; i++) {
    l.voortgang?.((i + 1) / totaal);
    l.sleutel?.();
    await l.wacht(1100);
  }
  l.voortgang?.(1);
  await eindeScherm(l);
}

export const LESSEN_SQULA_GETALLENLIJN_GOUDEN: Lesdraaiboek[] = [gouden];
