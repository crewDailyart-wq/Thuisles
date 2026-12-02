/**
 * DE GOUDEN LES TIJD (11 november 2026; BOUWREGELS hoofdstuk 15, 15.22, 15.25, 15.27–15.30; LESRECEPT.md).
 *
 *   squla-tijd-dagen-1-gouden — een NIEUWE versie naast squla-tijd-dagen-1 "Dagen van de week" (level 1; BOUWREGELS
 *   15.8). De oude les (squla-tijd.tsx) en de oude weektrein (squla-tijd-trein.tsx) blijven precies zoals ze zijn; pas na
 *   akkoord van Sara vervangt deze versie de oude voor kinderen.
 *
 * Waarom deze Squla-les: het onderwerp "Tijd" heeft 7 lessen (dagen-1/2/3, kalender-1/2, tijden-1/2; KOPPELING.md §10).
 * Klokkijken heeft al een gouden les (squla-klok-hoelaat-1-gouden). Dit is de eerste Tijd-les, level 1, en nog zonder
 * gouden les. Zie KEUZES-VOOR-SARA.md, Ronde 40.
 *
 * Inhoud (15.22 punt 1): die van squla-tijd-dagen-1. Dezelfde 12 vragen in dezelfde volgorde, met dezelfde dagen,
 * dagkaarten, getallen en goede antwoorden, en daarna 3 vragen die terugkomen (eerst wat niet meteen goed was, aangevuld
 * met vraag 1, 3 en 9), zoals de oude les.
 *
 * Skelet: er is GEEN Synthesis-les over dagen of de week (KOPPELING.md §10). Volgens BOUWREGELS 15.25 krijgt Tijd EXACT
 * HETZELFDE SKELET als de andere gouden lessen (laag 1); het deel dat per onderwerp anders is (hulp in beeld, denkfouten,
 * hints, samen voordoen) is "EIGEN INVULLING, NIET VAN SYNTHESIS" (SYNTHESIS-ANALYSE/DRAAIBOEKEN-NIEUW/tijd.md). Het
 * verloop is dat van de gouden les Dagen (zelfde weektrein), met 2 soorten vragen erbij: getallen (knoppen bij Bliepo,
 * zoals "Wat is dit?" bij Geld) en kaarten met 2 dagen.
 *   begin    geen startvraag; de groet en het uitlegdeel in 1 stuk, met de hele weektrein in beeld;
 *   vraag    het beeld komt, de vraag met de keuzes tegelijk. Kaart: tik (alleen een vinkje erop, 6.5) en dan het vinkje
 *            van het lesscherm. Getal: tik op de knop is het antwoord;
 *   goed     scherm 1 s groen, lof + korte reactie, een lichtgolf; de lege plek wordt gevuld of de hele trein rijdt
 *            binnen; vanzelf door ±0,7 s (15.27);
 *   fout     1e fout: eerste zin uit de fouttabel (met een rood rondje om de gekozen kaart), dan de hint en het kind kiest
 *            opnieuw; 2e fout: uitleg, dan SAMEN (Bliepo wijst de dagen aan met het rondje, dan een rondje om de goede
 *            kaart en het kind tikt hem; bij een getal tikt het kind het getal); nooit stoppen (15.18);
 *   hulp     hulphandje alleen bij de kleine stap op een kaart, ± 6 s na de opdrachtzin; bij kiezen niets (15.19);
 *   snel     niets (er is geen draaiboek met een opmerking over snelheid; 6.10);
 *   terug    3 vragen komen terug (de oude les), met een korte aankondiging;
 *   einde    slotzin, de kaart, een eindzin uit het rijtje en "Tik op de kaart." (geen pijl op de kaart).
 *
 * De verder-pijl (15.27): Bliepo praat door; na elk stuk tekst gaat de les ±0,7 s na de stem vanzelf verder (`zegDoor`).
 * De pijl staat rechts onder de tekst als snelkoppeling. Bij vragen en opdrachten staat er geen pijl.
 *
 * Elke fout wordt met zijn denkfout vastgelegd en elke vraag met zijn uitkomst (goed in 1 keer, goed na een fout, samen
 * gedaan) in de tabel les_uitkomsten (bewaarUitkomst; zonder gekozen kind gebeurt er niets).
 */

import { WAS_NAKIJKEN } from "./squla-klok-gouden-zinnen";
import type { Lesdraaiboek, Lesgids } from "../soort";
import { TijdGoudenVlak, kaartPlekken, type Punt, type TijdGoudenProps } from "../vlakken/squla-tijd-gouden-vlak";
import { zetTestAntwoord } from "./squla-hulp";
import { speelLesgeluid } from "@/lib/lesgeluiden";
import { bliepoScherm } from "@/lib/bliepo-scherm";
import { bewaarUitkomst } from "@/app/lesuitkomstacties";
import { percentageGoed } from "@/lib/les-kleuren";
import { EIND_TIK_KAART, eindzin } from "../eindzinnen";
import { maakKiezer, type Kiezer } from "./nooit-dubbel";
import {
  AANMOEDIG_DOEN,
  ALLE,
  BEVESTIG,
  LOF,
  LOF_KIJK_INDEX,
  MOMENT,
  NAAM_GROET,
  NAAM_LOF,
  ONDUIDELIJK,
  ONDUIDELIJK_NOG_1_KEER,
  OVERGANG,
  REACTIE_JA,
  REACTIE_ROBOT,
  RESERVE,
  VRAGEN,
  WISSEL,
  ZIN,
  alsTerug,
  beeldVan,
  deeltGetal,
  foutStuk,
  foutenVan,
  kaartNaam,
  lofLicht,
  metNaam,
  na,
  naGoedBeeld,
  opnieuwZin,
  tijdReactie,
  type Fout,
  type Rijtje,
  type Vraag,
} from "./squla-tijd-gouden-zinnen";
import { alleenBijKeuze } from "./squla-klok-gouden-zinnen";
import { zegSamenMetLicht } from "./squla-zeg-samen";

const LES_ID = "squla-tijd-dagen-1-gouden";

/* ---------- tempo (laag 1, zoals de andere gouden lessen) ---------- */

/** Reactie na een tik (6.10a: 0,2 tot 0,4 s). */
const DENK_MS = 250;
/** Bij een opdracht: na zoveel stilte vanzelf het hulphandje (15.19: ± 6 s). */
const AANWIJZING_MS = 6000;
/** Zo lang na het einde van de stem komt het volgende stuk (zeg() wacht zelf al 0,3 s; samen ±0,7 s; 15.27). */
const DOOR_NA_MS = 400;
/** Vangnet bij een kleine stap (LESRECEPT, geleerd bij Splitsen en Meer-minder): na zoveel stilte doet Bliepo de stap zelf. */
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
  vraag: number;
  haak: number;
  laatste: boolean;
  eerste: Map<string, Uitkomst>;
  vraagFouten: Map<string, string[]>;
  /** Alle denkfouten van deze speelbeurt (voor het resultaat van de kaart op het eindscherm, 15.55). */
  alleDenkfouten: string[];
  log: unknown[];
  robotReactie: boolean;
  nakijk: number;
  nr: number;
  golf: number;
  kaartUitgelegd: boolean;
  /** De gedeelde kiezer (nooit-dubbel.ts): leeft de hele les, dus ook over vragen heen nooit 2 keer dezelfde zin. */
  kiezer: Kiezer;
  /** De hints die per vraag (nummer) al klonken: komt de vraag aan het eind terug, dan liefst een andere hint (5.10). */
  hints: Map<number, string[]>;
  /** Wat het vlak nu laat zien (om plekken uit te rekenen). */
  m: TijdGoudenProps;
};
const STAAT = new WeakMap<Lesgids, Staat>();

const LEEG: Omit<TijdGoudenProps, "beeld"> = { wagons: null, kaarten: [], licht: [], weekend: false, kies: null, hulphand: null };

const st = (l: Lesgids): Staat => {
  let s = STAAT.get(l);
  if (!s)
    STAAT.set(
      l,
      (s = { vorige: new Map(), recent: new Map(), zinNr: 0, robotNr: -99, namen: 0, naamKeer: 0, naamVraag: -99, opRij: 0, momenten: new Set(), vraag: 0, haak: 0, laatste: false, eerste: new Map(), vraagFouten: new Map(), alleDenkfouten: [...(l.hervat?.denkfouten ?? [])], log: [], robotReactie: false, nakijk: 0, nr: 0, golf: 0, kaartUitgelegd: false, kiezer: maakKiezer({ wissel: WISSEL }), hints: new Map(), m: { ...LEEG, beeld: "b0" } }),
    );
  return s;
};

/** Iets aan het beeld veranderen (en onthouden, voor de plekken). */
const zet = (l: Lesgids, p: Partial<TijdGoudenProps>) => {
  const s = st(l);
  s.m = { ...s.m, ...p };
  l.pasVlakAan<TijdGoudenProps>(p);
};
/** Een nieuw beeld (Bliepo tovert de trein tevoorschijn): alles van de vorige vraag weg. */
const nieuwBeeld = (l: Lesgids, p: Partial<TijdGoudenProps>) => {
  const s = st(l);
  zet(l, { ...LEEG, beeld: `b${++s.nr}`, ...p });
};
/**
 * WARME ZINNEN IN VARIANTEN (Sara, 18 november 2026; zoals de proefles Tellen en de lessen Geld en Klok): een zin uit een
 * rijtje versies, nooit 2 keer achter elkaar dezelfde binnen 1 `sleutel` (de situatie), ook niet over vragen heen.
 */
const variant = (l: Lesgids, sleutel: string, zinnen: readonly string[], mag?: (z: string) => boolean) => st(l).kiezer.kies(sleutel, zinnen, mag);
/** De lichtgolf bij goed (7.6: geen gloed om de keuze, wel een korte golf). */
const golf = (l: Lesgids, id: string) => zet(l, { golf: { id, n: ++st(l).golf } });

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

/** Voor de eigen test: wat de les nu vraagt (window.__phaser.tijdTaak). */
function haak(l: Lesgids, info: Record<string, unknown> | null, nieuw = false) {
  if (typeof window === "undefined") return;
  const s = st(l);
  if (nieuw) s.vraag++;
  window.__phaser = { ...window.__phaser, tijdTaak: info ? { ...info, n: ++s.haak, v: s.vraag } : null } as typeof window.__phaser;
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
const balkTotaal = (): number => VRAGEN.length + 3;

function noteer(l: Lesgids, vraag: string, uit: Uitkomst): Uitkomst {
  const s = st(l);
  const nieuweVraag = !s.eerste.has(vraag);
  if (nieuweVraag) s.eerste.set(vraag, uit);
  l.voortgang?.(Math.min(1, s.eerste.size / balkTotaal()));
  const fouten = s.vraagFouten.get(vraag) ?? [];
  s.vraagFouten.delete(vraag);
  s.alleDenkfouten.push(...fouten);
  /* Verdergaan waar je was (15.53): na elke vraag onthouden waar het kind is. */
  l.stap?.(vraag, uit, fouten);
  if (typeof window === "undefined") return uit;
  const naamU = { goed: "goed in één keer", naFout: "goed na een fout", samen: "samen gedaan" } as const;
  /* Een sleutel per vraag is maar 1 keer te verdienen, ook bij opnieuw spelen (15.52, 15.55; zoals noteer in
     squla-extra-basis.ts): zegt de server "al verdiend", dan vliegt er geen sleutel; weet hij niets, dan wel. */
  /* Een vraag die terugkomt ("-terug") is dezelfde vraag: geen 2e sleutel (15.55: 1 sleutel per vraag). */
    const eerstKeer = uit === "goed" && nieuweVraag && !vraag.endsWith("-terug");
  try {
    void bewaarUitkomst({ lesId: LES_ID, vraagId: vraag, uitkomst: naamU[uit], denkfouten: uit === "goed" ? [] : fouten, pogingen: uit === "goed" ? 1 : 2 })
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

/**
 * Verdergaan waar je was (15.53; zoals klaarAl in squla-extra-basis.ts): is deze vraag al gemaakt vóór het kind wegging, dan
 * telt het antwoord van toen (resultaat en voortgangsbalk) en slaat de les de vraag over. Geeft de uitkomst van toen, of null.
 */
function klaarAl(l: Lesgids, vraag: string): Uitkomst | null {
  const al = l.hervat?.antwoorden.find((a) => a[0] === vraag)?.[1];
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

/** Lof bij goed in 1 keer: een speciaal moment, soms de naam, anders een lofzin; met een korte reactie. */
function lofZinnen(l: Lesgids, v: Vraag, eerste: boolean): string[] {
  const s = st(l);
  s.opRij++;
  const moment = (n: keyof typeof MOMENT, nu: boolean) => {
    /* LOFZINNEN.md: "meerdere goed achter elkaar" hooguit 2 keer per les (na 3, 5 of 7), de andere momenten 1 keer. */
    const sleutel = n === "drieOpRij" && s.momenten.has("drieOpRij") ? "drieOpRij2" : n;
    if (!nu || s.momenten.has(sleutel)) return null;
    s.momenten.add(sleutel);
    return kies(l, MOMENT[n]);
  };
  let lof = moment("laatste", s.laatste) ?? moment("eerste", eerste) ?? moment("drieOpRij", s.opRij === 3 || s.opRij === 5 || s.opRij === 7);
  if (!lof && s.naamKeer < 2 && s.namen < 2 && s.vraag - s.naamVraag >= 4 && s.opRij >= 2 && l.naam) {
    s.naamKeer++;
    s.naamVraag = s.vraag;
    lof = kies(l, NAAM_LOF);
  }
  /* "Dat heb je goed gezien" niet: dit zijn geen kijkvragen (je zoekt niets in beeld, je weet het). */
  lof ??= kies(l, LOF, [LOF_KIJK_INDEX, ...alleenBijKeuze(l, LOF)]);
  const reactie = tijdReactie(v);
  /* Lof en reactie beginnen niet met hetzelfde woord, en nooit 2 keer "Ja" (ook "ja" midden in de lofzin telt). */
  const zonder = reactie.zinnen.map((_, i) => i).filter((i) => woord(reactie.zinnen[i]) === woord(lof));
  if (/\bja\b/i.test(lof)) zonder.push(...REACTIE_JA);
  /* Een getal klinkt niet 2 keer vlak achter elkaar ("Al 3 goed achter elkaar! …"; Sara, 18 nov 2026). */
  zonder.push(...reactie.zinnen.map((_, i) => i).filter((i) => deeltGetal(lof, reactie.zinnen[i])));
  /* Een robotreactie hooguit 1 keer per les. */
  if (s.robotReactie || s.zinNr - s.robotNr <= 2) zonder.push(REACTIE_ROBOT);
  const r = kies(l, reactie, zonder, `reactie-${v.soort}`);
  if (r === reactie.zinnen[REACTIE_ROBOT]) s.robotReactie = true;
  return [lof, r];
}
const bevestig = (l: Lesgids) => {
  st(l).opRij = 0;
  return kies(l, BEVESTIG, alleenBijKeuze(l, BEVESTIG));
};
/** "Kom, we kijken samen." in 5 versies (de eerste zin bij een ander antwoord de 2e keer, "Nu koos je …", staat in het zinnenbestand: `foutStuk`). */
const samenZin = (l: Lesgids) => variant(l, "samen", ZIN.samen);

function schud<T>(lijst: T[]): T[] {
  const a = [...lijst];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------- DE VERDER-PIJL (15.27, zoals de andere gouden lessen) ---------- */

/** Bliepo zegt een stuk tekst; de les gaat ±0,7 s na de stem vanzelf door. De pijl staat erbij; een tik = meteen door. */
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

/** De zin bij een opdracht: geen pijl; de les wacht daarna op de opdracht. Doet het kind hem al tijdens de zin, dan meteen door. */
async function zegOpdracht(l: Lesgids, zinnen: string[], melding: Promise<unknown>) {
  log(l, "opdrachtzin", { zin: zinnen.join(" ") });
  l.verderWeg?.();
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  await Promise.race([z, melding]);
}

/** Het hulphandje na ± 6 s stilte (gerekend vanaf het einde van de opdrachtzin), met 1 korte zin (alleen de 1e keer per opdracht). */
function handKlok(l: Lesgids, plek: () => Punt | null, sleutel: string, zinnen: readonly string[]) {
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
      zet(l, { hulphand: { plek: p, sleutel: `hand-${Date.now()}` } });
      if (!gezegd) {
        gezegd = true;
        void zeg(l, `${variant(l, "aanmoedig", AANMOEDIG_DOEN)} ${variant(l, sleutel, zinnen)}`).catch(() => {});
      }
    }, AANWIJZING_MS);
  };
  return {
    opnieuw: () => {
      zet(l, { hulphand: null });
      zetAan();
    },
    /** Meteen het handje (bij het samen voordoen na een tik op iets anders: het antwoord staat dan al in beeld). */
    nu: () => {
      const p = plek();
      if (p && !weg) zet(l, { hulphand: { plek: p, sleutel: `hand-${Date.now()}` } });
    },
    stop: () => {
      weg = true;
      clearTimeout(klok);
      zet(l, { hulphand: null });
    },
  };
}

/** Wat Bliepo zegt bij een antwoord dat niet goed is: uit de fouttabel, met de gedeelde kiezer (`foutStuk` in het zinnenbestand). */
function foutZinnen(l: Lesgids, f: Fout, v: Vraag, poging: 1 | 2, eerder: Fout | null, x: string, zelfdeAntwoord: boolean, vorigeEerste?: string): string[] {
  const eerdereHints = st(l).hints.get(v.nr) ?? [];
  const uit = foutStuk((sleutel, zinnen, mag) => variant(l, sleutel, zinnen, mag), f, v, poging, eerder, { x, zelfdeAntwoord, eerdereHints, vorigeEerste, onduidelijk: () => kies(l, ONDUIDELIJK, poging === 2 ? [ONDUIDELIJK_NOG_1_KEER] : []) }).filter(Boolean);
  if (poging === 1 && uit[1]) st(l).hints.set(v.nr, [...eerdereHints, uit[1]]);
  return uit;
}
/* Vangnet (komt in deze les niet voor: alle keuzes zijn vast). */
const ONDUIDELIJK_HINT = "De dagen staan op volgorde in de trein. Kijk goed.";
const ONDUIDELIJK_UITLEG = "De week begint met maandag en eindigt met zondag.";
const onduidelijk = (): Fout => ({ code: "onduidelijk", soort: "onduidelijk", denkfout: "niet duidelijk", eerste: "", hint: ONDUIDELIJK_HINT, uitleg: ONDUIDELIJK_UITLEG, weer: [], v: { eerste: [], hint: [ONDUIDELIJK_HINT], uitleg: [ONDUIDELIJK_UITLEG] }, scherm: "", rondje: false, bewering: { soort: "alleen-c" }, over: [] });

/* ---------- plekken (punten van het vlak) ---------- */

/** Het handje schuin rechtsonder bij een kaart, niet over het plaatje zelf (geleerd bij Tellen). */
function handBij(l: Lesgids, sl: string): Punt | null {
  const k = st(l).m.kaarten ?? [];
  const i = k.indexOf(sl);
  /* De kaarten staan rechts onder Bliepo's zin (Sara 20 nov 2026, 15.32): het handje schuin rechtsonder bij de kaart. */
  const p = kaartPlekken(k)[i];
  return i < 0 || !p ? null : { x: p.x + p.b * 0.38, y: p.y + 6 };
}

/* ---------- kiezen: tik op een kaart (vinkje) en dan op het vinkje van het lesscherm ---------- */

/**
 * Het kind tikt een kaart (alleen een vinkje erop; nog een tik haalt het weg, een andere neemt het over) en dan het
 * vinkje van het lesscherm (6.5). Een tik tijdens de vraagzin telt. Geen pijl.
 */
async function kiesKaart(l: Lesgids, ids: string[], zinnen: string[]): Promise<string> {
  let gekozen: string | null = null;
  zet(l, { kies: { gekozen, tikbaar: ids, vinkjes: [] } });
  log(l, "vraag", { zin: zinnen.join(" "), opties: ids });
  l.verderWeg?.();
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  void z.then(() => log(l, "vraag-klaar"), () => {});
  for (;;) {
    type Uit = { t: { soort: string; id: string } | null };
    const tik: Promise<Uit> = l.wachtOpVlak<{ soort: string; id: string }>("dagKies").then((t) => ({ t }));
    const knopP: Promise<Uit> | null = gekozen === null ? null : l.knoppen(["controleer"]).then(() => ({ t: null }));
    const r: Uit = await Promise.race(knopP ? [tik, knopP] : [tik]);
    if (!r.t) break;
    gekozen = gekozen === r.t.id ? null : r.t.id;
    log(l, "kies", { gekozen });
    speelLesgeluid("tik");
    zet(l, { kies: { gekozen, tikbaar: ids, vinkjes: [] } });
  }
  log(l, "tik", { x: gekozen });
  zet(l, { kies: { gekozen, tikbaar: [], vinkjes: [] } });
  return gekozen as string;
}

/** De keuzeknoppen bij Bliepo tegelijk met de vraag (een getal). Een tik tijdens de zin telt. Geen pijl (l.kies vervangt hem). */
async function kiesGetal(l: Lesgids, opties: string[], zinnen: string[]): Promise<string> {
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

/**
 * De kleine stap bij het samen voordoen: het kind tikt de kaart met het rondje aan. Een tik op een andere kaart: het
 * handje wijst meteen de goede aan (het antwoord staat al in beeld). Vangnet: 20 s niets of 3 keer iets anders, dan doet
 * Bliepo het zelf. Geeft terug of Bliepo het zelf deed.
 */
async function tikSamen(l: Lesgids, o: { ids: string[]; goed: string; zin: string; vraag: string }): Promise<boolean> {
  zet(l, { kies: { gekozen: null, tikbaar: o.ids, vinkjes: [] } });
  haak(l, { soort: "samenTik", goed: o.goed, vraag: o.vraag });
  zetTestAntwoord(kaartNaam(o.goed));
  const hand = handKlok(l, () => handBij(l, o.goed), "samenHand", ZIN.handKaart);
  let eersteTik: (() => void) | null = null;
  const gedaan = new Promise<void>((r) => (eersteTik = r));
  void zegOpdracht(l, [o.zin], gedaan).then(() => hand.opnieuw(), () => {});
  let zelf = false;
  try {
    let mis = 0;
    for (;;) {
      const t = await Promise.race([l.wachtOpVlak<{ soort: string; id: string }>("dagKies"), l.wacht(VANGNET_MS).then(() => null)]);
      (eersteTik as (() => void) | null)?.();
      if (t === null || (t.id !== o.goed && ++mis >= 3)) {
        log(l, "vangnet", { mis });
        zelf = true;
        break;
      }
      log(l, "tik", { x: t.id, samen: true });
      if (t.id === o.goed) break;
      hand.nu();
    }
  } finally {
    hand.stop();
  }
  haak(l, null);
  zetTestAntwoord(null);
  zet(l, { kies: { gekozen: o.goed, tikbaar: [], vinkjes: [] } });
  return zelf;
}

/** De kleine stap bij een getal: het kind tikt het getal (de enige knop bij Bliepo; zoals de klokles). */
async function tikGetalSamen(l: Lesgids, v: Vraag): Promise<boolean> {
  zetTestAntwoord(v.goed);
  haak(l, { soort: "samenGetal", goed: v.goed, vraag: v.id });
  const p = l.kies([v.goed], { direct: true, weetniet: false });
  /* Het getal noemt Bliepo niet nog een keer (het klonk net; er staat maar 1 knop). */
  const jij = variant(l, "samenGetalJij", ZIN.samenGetalJij);
  log(l, "opdrachtzin", { zin: jij });
  const z = zeg(l, jij);
  z.catch(() => {});
  await Promise.race([z, p]);
  /* S54 (keurder B, 1 dec 2026): doet het kind ±20 s niets, dan maakt Bliepo het af (zoals bij de kaarten, tikSamen). De knop
     gaat weg door een lege rij knoppen; die belofte blijft open en wordt bij de volgende vraag vervangen. */
  const zelf = await Promise.race([p.then(() => false), l.wacht(VANGNET_MS).then(() => true)]);
  if (zelf) {
    log(l, "vangnet", { samenGetal: v.goed });
    void l.knoppen([]).catch(() => {});
  } else log(l, "tik", { x: v.goed, samen: true });
  haak(l, null);
  zetTestAntwoord(null);
  return zelf;
}

/** Samen voordoen (2e fout, 15.11): Bliepo wijst de dagen aan met het rondje, dan doet het kind de kleine stap. */
async function samenDoen(l: Lesgids, v: Vraag, kaarten: string[]) {
  const V = (sleutel: string, zinnen: readonly string[]) => variant(l, sleutel, zinnen);
  zet(l, { kies: null });
  const start = samenZin(l);
  /* De hele weektrein in beeld (de kaarten blijven staan). */
  const trein = () => zet(l, { wagons: ALLE, licht: [] });
  /* S86 (Sara, 2 dec 2026): de samen-zin en wat Bliepo aanwijst samen op 1 scherm als het hooguit 3 zinnen zijn; het rondje
     om de wagons nog per zin (was: elke zin een eigen scherm). Past het niet, dan zoals vroeger 1 voor 1. */
  const samenStuk = (zinnen: string[], lichten: string[][]) =>
    zegSamenMetLicht(l, [start, ...zinnen], { zeg, zegDoor, log, doorNaMs: DOOR_NA_MS, licht: (z, i) => {
      if (z === null || i === 0) return;
      if (i === 1) trein();
      zet(l, { licht: lichten[i - 1] });
    } });
  let klaar: readonly string[] = [];
  let zelfZin: readonly string[] = [];
  if (v.soort === "eerste" || v.soort === "laatste") {
    const d = v.soort === "eerste" ? 0 : 6;
    await samenStuk([v.soort === "eerste" ? V("samenEerste", ZIN.samenEerste) : V("samenLaatste", ZIN.samenLaatste)], [[`w${d}`]]);
    klaar = v.soort === "eerste" ? ZIN.samenEersteKlaar : ZIN.samenLaatsteKlaar;
    zelfZin = v.soort === "eerste" ? ZIN.samenEersteZelf : ZIN.samenLaatsteZelf;
  } else if (v.soort === "weekendWelke") {
    await samenStuk([V("samenSchool", ZIN.samenSchool), V("samenWeekendDagen", ZIN.samenWeekendDagen)], [["w0", "w1", "w2", "w3", "w4"], ["w5", "w6"]]);
    klaar = ZIN.samenWelkeKlaar;
    zelfZin = ZIN.samenWelkeZelf;
  } else if (v.soort === "na") {
    const d = v.dag;
    await samenStuk([V("samenHier", ZIN.samenHier(d)), V("samenNa", ZIN.samenNa(d))], [[`w${d}`], [`w${na(d)}`]]);
    klaar = ZIN.samenNaKlaar(d);
    zelfZin = ZIN.samenNaZelf(d);
  } else if (v.soort === "weekendHoeveel") {
    await samenStuk([V("samenSchool", ZIN.samenSchool), V("samenWeekendTel", ZIN.samenWeekendTel)], [["w0", "w1", "w2", "w3", "w4"], ["w5", "w6"]]);
  } else {
    await zegDoor(l, start);
    trein();
    /* Hoeveel dagen heeft een week: met het rondje langs de wagons (vast tempo; een tik op de pijl zet alles klaar). */
    let snel = await zegDoor(l, V("samenTelBegin", ZIN.samenTelBegin));
    for (let i = 0; i < 7 && !snel; i++) {
      zet(l, { licht: [`w${i}`] });
      snel = await zegDoor(l, ZIN.samenTelDag(i));
    }
    /* Geen rondje om de hele trein: dat zou tot onder het tekstvak lopen (15.30). */
    zet(l, { licht: [] });
    await zegDoor(l, V("samenWeekTel", ZIN.samenWeekTel));
  }
  if (v.invoer === "getal") {
    /* Het getal is een knop bij Bliepo: het rondje blijft om de wagons waar Bliepo over praat. */
    const zelfGetal = await tikGetalSamen(l, v);
    zet(l, { licht: [] });
    await l.wacht(DENK_MS);
    speelLesgeluid("goed");
    bliepoScherm("goed");
    /* Na het vangnet: "Kijk, ik tik hem aan." en dan de zin met het getal (het kind deed het niet zelf). */
    const klaarGetal = V("samenKlaar", v.soort === "weekendHoeveel" ? ZIN.samenWeekendKlaar : ZIN.samenWeekKlaar);
    const kern = klaarGetal.replace(/^(Ja|Goed zo!|Precies),? /, "");
    /* S89: "Dat klopt, op die dagen ben je vrij." = zaterdag en zondag lichten op zolang Bliepo het zegt. */
    const klaarZinGetal = zelfGetal ? `Kijk, ik tik hem aan. ${kern.charAt(0).toUpperCase()}${kern.slice(1)}` : klaarGetal;
    const weekendLicht = v.soort === "weekendHoeveel" && /\b(die|deze)\b|zaterdag|zondag|weekend/i.test(klaarZinGetal) ? ["w5", "w6"] : [];
    await zegSamenMetLicht(l, [klaarZinGetal], { zeg, zegDoor, log, doorNaMs: DOOR_NA_MS, licht: (z) => zet(l, { licht: z !== null ? weekendLicht : [] }) });
    zet(l, { licht: [] });
    return;
  }
  /* Een rondje om de goede kaart; het kind tikt hem aan. "Nu jij" noemt de dag niet nog een keer: hij zegt waar. */
  zet(l, { licht: [`k${v.goed}`] });
  const zelf = await tikSamen(l, { ids: kaarten, goed: v.goed, zin: V("samenJij", ZIN.samenKaartJij), vraag: v.id });
  zet(l, { licht: [], kaarten: [], kies: null, weekend: v.soort === "weekendWelke" });
  golf(l, v.soort === "na" ? `w${na(v.dag)}` : `w${v.soort === "eerste" ? 0 : v.soort === "laatste" ? 6 : 5}`);
  await l.wacht(DENK_MS);
  speelLesgeluid("goed");
  bliepoScherm("goed");
  /* S89 (Sara, 2 dec 2026): "Dit is het weekend", "op die dagen is er geen school": zaterdag en zondag lichten op zolang
     Bliepo het zegt (was: niets licht op). */
  const klaarZin = zelf ? V("samenZelf", zelfZin) : V("samenKlaar", klaar);
  const wijst = v.soort === "weekendWelke" && /\b(dit|die|deze)\b/i.test(klaarZin);
  if (wijst) zet(l, { licht: ["w5", "w6"] });
  await zegSamenMetLicht(l, [klaarZin], { zeg, zegDoor, log, doorNaMs: DOOR_NA_MS, licht: (z) => zet(l, { licht: z !== null && wijst ? ["w5", "w6"] : [] }) });
  zet(l, { licht: [] });
}

/* ---------- een vraag ---------- */

async function speelVraag(l: Lesgids, v: Vraag, eersteVraag: boolean): Promise<Uitkomst> {
  const s = st(l);
  const id = v.id;
  const kaarten = v.invoer === "kaart" ? schud(v.keuzes) : [];
  const knoppen = v.invoer === "getal" ? schud(v.keuzes) : [];
  void l.zeg().catch(() => {});
  nieuwBeeld(l, { wagons: beeldVan(v), kaarten });
  speelLesgeluid("verschijn");
  await l.wacht(150);
  const fouten = foutenVan(v);
  let zinnen = ZIN.vraag(v, v.invoer === "kaart" && !s.kaartUitgelegd);
  if (v.invoer === "kaart") s.kaartUitgelegd = true;
  let eerder: Fout | null = null;
  let eersteX: string | null = null;
  let eersteZin: string | undefined;
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    const opties = v.invoer === "kaart" ? kaarten : knoppen;
    zetTestAntwoord(v.invoer === "kaart" ? kaartNaam(v.goed) : v.goed);
    haak(l, { soort: v.invoer, opties, goed: v.goed, fout: opties.filter((x) => x !== v.goed), poging, vraag: id }, poging === 1);
    const x = v.invoer === "kaart" ? await kiesKaart(l, kaarten, zinnen) : await kiesGetal(l, knoppen, zinnen);
    haak(l, null);
    zetTestAntwoord(null);
    await l.wacht(DENK_MS);
    if (x === v.goed) {
      /* De lege plek wordt gevuld (de kaarten weg), of de hele trein rijdt binnen, zoals in de oude les. */
      zet(l, { wagons: naGoedBeeld(v), kaarten: [], kies: null, weekend: v.soort === "weekendWelke" });
      const plek = v.soort === "na" ? `w${na(v.dag)}` : v.soort === "eerste" ? "w0" : v.soort === "laatste" ? "w6" : "w5";
      golf(l, plek);
      speelLesgeluid("goed");
      bliepoScherm("goed");
      const zz = poging === 1 ? lofZinnen(l, v, eersteVraag) : [bevestig(l)];
      log(l, "reactie", { soort: poging === 1 ? "goed" : "goed-na-fout", vraag: id, zin: zz.join(" ") });
      /* Het rondje om zaterdag en zondag alleen als de reactie ze noemt (7.8; alle reacties bij het weekend doen dat). */
      /* S89 (2 dec 2026): alleen bij de zin die het weekend noemt ("op die dagen ben je vrij"), niet al bij "Top, daar word
         ik blij van!" (was: het licht tijdens alle zinnen, en na een fout helemaal niet). */
      const weekend = lofLicht(v);
      const noemt = (z: string) => weekend.length > 0 && /\b(die|deze|dit)\b|zaterdag|zondag|weekend/i.test(z) && !/^(Top|Super|Goed zo|Knap)\b[^.]*!$/.test(z);
      await zegSamenMetLicht(l, zz, { zeg, zegDoor, log, doorNaMs: DOOR_NA_MS, licht: (z) => zet(l, { licht: z !== null && noemt(z) ? weekend : [] }) });
      zet(l, { licht: [] });
      return noteer(l, id, poging === 1 ? "goed" : "naFout");
    }
    /* Geen fout-geluidje en geen rood op de keuze; alleen Bliepo's scherm kleurt rood (BOUWREGELS 5.3). Het vinkje gaat weg. */
    bliepoScherm("fout");
    s.opRij = 0;
    zet(l, { kies: null });
    const f = fouten[x] ?? onduidelijk();
    legDenkfoutVast(l, { vraag: id, antwoord: v.invoer === "kaart" ? kaartNaam(x) : x, denkfout: f.code, poging });
    /* Hetzelfde antwoord 2 keer: "Je koos weer …"; een ander antwoord de 2e keer: nooit dezelfde eerste zin (`foutStuk`). */
    const fz = foutZinnen(l, f, v, poging, eerder, x, x === eersteX, eersteZin);
    log(l, "reactie", { soort: `fout${poging}`, vraag: id, x, denkfout: f.code, zin: fz.join(" ") });
    /* Het rondje om de gekozen kaart zolang Bliepo hem noemt (7.8; nooit om het antwoord, 15.17). Bij een getal geen
       rondje: het antwoord is een knop bij Bliepo. */
    /* S86 (2 dec 2026): 2e keer zonder rondje: de eerste zin en de uitleg horen bij elkaar, samen op 1 scherm (hooguit 3 zinnen). */
    if (poging === 2) {
      if (f.rondje) log(l, "rondje", { ids: [x], wanneer: "fout", goed: v.goed });
      /* Het rondje om de gekozen kaart alleen tijdens de eerste zin (7.8). */
      await zegSamenMetLicht(l, fz, { zeg, zegDoor, log, doorNaMs: DOOR_NA_MS, licht: (z, i) => zet(l, { licht: z !== null && i === 0 && f.rondje ? [`k${x}`] : [] }) });
      await samenDoen(l, v, kaarten);
      return noteer(l, id, "samen");
    }
    if (f.rondje) {
      zet(l, { licht: [`k${x}`] });
      log(l, "rondje", { ids: [x], wanneer: "fout", goed: v.goed });
    }
    await zegDoor(l, fz[0]);
    zet(l, { licht: [] });
    if (poging === 1) {
      /* 1e fout: de hint en de vraag kort erachter zijn de nieuwe vraagzin (F1, F16: altijd een vraag in beeld; nooit
         precies dezelfde zin als de 1e keer); de keuzes komen meteen terug (LESRECEPT Ronde 30). */
      zinnen = [...fz.slice(1), opnieuwZin((sleutel, lijst, mag) => variant(l, sleutel, lijst, mag), v, fz.slice(1).join(" "))].filter(Boolean);
      eerder = f;
      eersteX = x;
      eersteZin = fz[0];
      continue;
    }
    /* 2e fout (15.11): uitleg, dan samen; het kind tikt de goede kaart of het goede getal. */
    await zegDoor(l, ...fz.slice(1));
    await samenDoen(l, v, kaarten);
    return noteer(l, id, "samen");
  }
  return noteer(l, id, "samen");
}

/* ---------- de les ---------- */

const gouden: Lesdraaiboek = {
  id: "squla-tijd-dagen-1-gouden",
  titel: "Dagen van de week",
  /* Begint met "Squla": dan kleurt het lesscherm de getallen in Bliepo's tekst (data-squla; geleerd bij Tellen). */
  synthesis: "Squla groep 3 · Tijd · Dagen van de week · level 1 · gouden les (nieuwe versie van squla-tijd-dagen-1) · geen Synthesis-les: skelet van de gouden lessen, eigen invulling",
  indeling: "synthesis",
  browserstem: true,
  /* BOUWREGELS 15.27: zinnen van 1 stuk onder elkaar, pijl rechts als snelkoppeling, een tik stopt de stem. */
  pijlZoalsSynthesis: true,
  /* Bliepo praat zijn zinnen helemaal uit (15.27 punt 5; lib/stem.ts heelUitpraten). */
  stemHeelUitpraten: true,
  /* Elk woord licht op als Bliepo het zegt, ook met de browserstem (BOUWREGELS 3.7; lib/stem.ts woordenMee). */
  woordenMeeMetStem: true,
  nacht: true,
  /* Het nieuwe eindscherm (15.55, EINDSCHERM-INBOUW.md, 27 nov 2026). De oude kaart (KaartWeektrein) blijft in
     squla-dagen-trein.tsx staan; deze les gebruikt hem niet meer. */
  eindscherm: true,
  eindLeerzin: "Je kunt nu zeggen welke dag erna komt.",
  eindPlaatje: "/squla/trein-glow/locomotief.png",
  eindOnderwerp: "Dagen van de week",
  eindKaartZin: EIND_TIK_KAART,
  async speel(l) {
    STAAT.delete(l);
    log(l, "start");
    if (l.snelEinde) return snelNaarEinde(l);
    l.voortgang?.(0);
    /* Het beeld op het beginscherm (4.1): de hele weektrein, zoals de oude les. */
    const s = st(l);
    s.m = { ...LEEG, beeld: `b${++s.nr}`, wagons: ALLE };
    l.vlak<TijdGoudenProps>(TijdGoudenVlak, { ...s.m });
    speelLesgeluid("verschijn");
    await l.wacht(600);

    /* Het begin (geen startvraag): de groet en het uitlegdeel in 1 stuk. Zonder eerdere tik zegt Bliepo het bij de
       eerste tik (lib/stem.ts heelUitpraten). */
    /* Verdergaan (15.53): "welkom terug" in plaats van de groet en het uitlegdeel. Opnieuw doen: eerst zeggen dat het kind
       de les al deed, daarna de les zoals altijd. */
    if (l.hervat) await zegDoor(l, l.openingsZin ?? NAAM_GROET);
    /* Opnieuw doen na de beste kleur (15.60, zoals Synthesis): eerst de groet, dan "Dit ken je al", geen uitlegdeel. */
    else if (l.zonderUitleg) await zegDoor(l, NAAM_GROET, l.openingsZin ?? "");
    else await zegDoor(l, ...(l.openingsZin ? [l.openingsZin] : []), NAAM_GROET, variant(l, "start", ZIN.start));
    st(l).naamKeer = 1;
    st(l).naamVraag = 0;

    /* De 12 vragen van squla-tijd-dagen-1. */
    const mis: number[] = [];
    for (let i = 0; i < VRAGEN.length; i++) {
      /* Verdergaan (15.53): een vraag die al gemaakt is, telt met de uitkomst van toen (ook voor de vragen die terugkomen) en
         wordt met zijn overgangszin overgeslagen. */
      const al = klaarAl(l, VRAGEN[i].id);
      if (al) {
        /* Verdergaan: "Tik op de goede kaart." hoorde het kind al bij een eerdere kaartvraag; niet nog een keer. */
        if (VRAGEN[i].invoer === "kaart") st(l).kaartUitgelegd = true;
        if (al !== "goed") mis.push(i);
        continue;
      }
      /* Af en toe een overgangszin (BLIEPO-KARAKTER.md §12); meestal niet, het tempo gaat voor. */
      if (i === 8) await zegDoor(l, kies(l, OVERGANG));
      if ((await speelVraag(l, VRAGEN[i], i === 0)) !== "goed") mis.push(i);
    }

    /* Daarna 3 vragen terug: eerst wat niet meteen goed was, aangevuld met de vaste reserve (zoals de oude les). */
    const terug = [...mis, ...RESERVE.filter((i) => !mis.includes(i))].slice(0, 3);
    /* Verdergaan (15.53): de overgangszin alleen als de eerste vraag die terugkomt nog niet gemaakt is. */
    const terugAl = terug.map((i) => klaarAl(l, alsTerug(VRAGEN[i]).id));
    if (!terugAl[0]) {
      void l.zeg().catch(() => {});
      nieuwBeeld(l, { wagons: ALLE });
      await zegDoor(l, variant(l, "terug", mis.length ? (terug.length === 1 ? ZIN.terug1 : ZIN.terugN(terug.length)) : terug.length === 1 ? ZIN.extra1 : ZIN.extraN(terug.length)));
    }
    let weerFout = 0;
    for (const [n, i] of terug.entries()) {
      st(l).laatste = n === terug.length - 1;
      if ((terugAl[n] ?? (await speelVraag(l, alsTerug(VRAGEN[i]), false))) !== "goed") weerFout++;
    }
    /* Gestopt na de laatste vraag (15.53 punt 4): meteen naar het eindscherm. */
    if (weerFout && !terugAl.every(Boolean)) await zegDoor(l, variant(l, "terugLastig", ZIN.terugLastig));

    /* Einde: het nieuwe eindscherm (15.55; EINDSCHERM-INBOUW.md, 27 nov 2026). Was: slotzin, de kaart, een eindzin uit het
       rijtje, "Tik op de kaart." en het afscheid. */
    void l.zeg().catch(() => {});
    nieuwBeeld(l, { wagons: ALLE });
    await eindeScherm(l);
  },
};

/**
 * Percentage goed in 1 keer en de denkfouten van deze speelbeurt, voor de kleur van de kaart en het bewaren (15.55; zoals
 * Tellen extra). De 12 vragen en de 3 vragen die terugkomen tellen (zoals de voortgangsbalk). Op de voorbeeldpagina kun je met `&snel=p72` een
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
  const s = st(l);
  s.m = { ...LEEG, beeld: `b${++s.nr}`, wagons: ALLE };
  l.vlak<TijdGoudenProps>(TijdGoudenVlak, { ...s.m });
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

export const LESSEN_SQULA_TIJD_GOUDEN: Lesdraaiboek[] = [gouden];
