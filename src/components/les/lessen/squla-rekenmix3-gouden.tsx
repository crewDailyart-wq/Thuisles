/**
 * DE GOUDEN LES REKENMIX 3 "HEEL MOEILIJK" (12 november 2026; BOUWREGELS 15.25; LESRECEPT.md; KEUZES-VOOR-SARA.md Ronde 44 punt 7).
 *
 *   squla-rekenmix-mix3-4-gouden: een NIEUWE versie naast squla-rekenmix-mix3-4 "Rekenmix 3 (heel moeilijk)" (BOUWREGELS
 *   15.8). De oude les (squla-rekenmix.tsx) en het oude vlak blijven precies zoals ze zijn; pas na akkoord van Sara
 *   vervangt deze versie de oude voor kinderen.
 *
 * Inhoud (15.22 punt 1): die van squla-rekenmix-mix3-4 (Squla level 4). Dezelfde 15 vragen in dezelfde volgorde: "Er zijn 6
 * ballen. Hoeveel zitten er in de doos?" Het totaal, het deel dat je buiten ziet (ballen bij een doos, knikkers bij een
 * zak) en dezelfde 3 keuzes. Het splitsbeen (totaal, het deel dat je ziet, een vraagteken) staat linksboven, zoals in de
 * oude les.
 *
 * Elke vraag is een SPLITSVRAAG: hij volgt de gouden les Splitsen (het totaal, het deel dat je ziet, het deel dat je zoekt)
 * in het verloop van de gouden Rekenmix: openen zonder startvraag, vraag met 3 keuzes, 1e fout = eerste zin + hint, 2e fout
 * = uitleg en samen tellen (Bliepo telt wat buiten ligt; de ballen komen uit de doos en het kind tikt ze aan, Bliepo telt
 * verder), goed = lof en de doos gaat open, hulphandje alleen bij samen tellen, vangnet na 20 s, einde met slotzin en kaart.
 *
 * De verder-pijl (15.27): Bliepo praat door; na elk stuk tekst gaat de les ±0,7 s na de stem vanzelf verder (`zegDoor`).
 * Bij vragen en opdrachten (samen tellen) staat er geen pijl.
 *
 * Elke fout wordt met zijn denkfout vastgelegd en elke vraag met zijn uitkomst in de tabel les_uitkomsten
 * (bewaarUitkomst); mislukt dat, dan gaat de les gewoon door.
 */

import type { Lesdraaiboek, Lesgids } from "../soort";
import { GoudenRekenmixVlak, type GoudenRekenmixProps, type RmgOpgave } from "../vlakken/squla-rekenmix-gouden-vlak";
import { zegTelwoord, zetTestAntwoord } from "./squla-hulp";
import { speelLesgeluid } from "@/lib/lesgeluiden";
import { bliepoScherm } from "@/lib/bliepo-scherm";
import { bewaarUitkomst } from "@/app/lesuitkomstacties";
import { percentageGoed } from "@/lib/les-kleuren";
import { EIND_TIK_KAART, eindzin } from "../eindzinnen";
import { BEVESTIG, LOF, LOF_KIJK_INDEX, MOMENT, NAAM_GROET, NAAM_LOF, ONDUIDELIJK, ONDUIDELIJK_NOG_1_KEER, OVERGANG, RM3, SPLITSREACTIE_3, SPLITSREACTIE_JA, VRAGEN, WISSEL_3, binnenIdx, buitenIdx, deeltStuk3, foutReactie3, fouten3, gk, hard4, herhaling4, metNaam, opnieuw3, past4, plekken, type Fout, type Fout3, type Rijtje, type Vraag3 as Rmvraag } from "./squla-rekenmix3-gouden-zinnen";
import { maakKiezer } from "./nooit-dubbel";
import { alleenBijKeuze } from "./squla-klok-gouden-zinnen";
import { zegSamenMetLicht } from "./squla-zeg-samen";

const LES_ID = "squla-rekenmix-mix3-4-gouden";

/** Alle plaatjes van de les: vooruit tekenen. */
const ALLE_BEELDEN = [...new Set(VRAGEN.flatMap((v) => [v.ding.beeld, v.houder]))].sort();

/* ---------- tempo (draaiboek Tellen §5; zelfde als de gouden les Tellen) ---------- */

/** Reactie na een tik (6.10a: 0,2 tot 0,4 s). */
const DENK_MS = 200;
/** Bij een opdracht (samen tellen): na zoveel stilte vanzelf het hulphandje (15.19: ongeveer 6 s). */
const AANWIJZING_MS = 6000;
/** Samen natellen: zoveel tijd per nummer (draaiboek Tellen §3 A.1 b: 1,1 tot 1,2 s). */
const NATEL_MS = 1150;
/** Zo lang na het einde van de stem komt het volgende stuk (zeg() wacht zelf al 0,3 s; samen ±0,7 s; 15.27). */
const DOOR_NA_MS = 400;
/** Vangnet bij samen tellen: na zoveel stilte telt Bliepo de rest zelf. */
const VANGNET_MS = 20000;

/* ---------- staat per les ---------- */

type Uitkomst = "goed" | "naFout" | "samen";
type Staat = { vorige: Map<Rijtje, number>; zinNr: number; robotNr: number; naamVraag: number; naamKeer: number; namen: number; opRij: number; momenten: Set<string>; haak: number; goed: number; fout: number; vraag: number; laatste: boolean; eerste: Map<string, Uitkomst>; vraagFouten: Map<string, string[]>; alleDenkfouten: string[]; log: unknown[]; robotTel: boolean; telVorige: number; /** S89: de vraag waar Bliepo nu over praat (voor het licht). */ lichtV?: Rmvraag };
const STAAT = new WeakMap<Lesgids, Staat>();
const st = (l: Lesgids): Staat => {
  let s = STAAT.get(l);
  if (!s) STAAT.set(l, (s = { vorige: new Map(), zinNr: 0, robotNr: -99, naamVraag: -99, naamKeer: 0, namen: 0, opRij: 0, momenten: new Set(), haak: 0, goed: 0, fout: 0, vraag: 0, laatste: false, eerste: new Map(), vraagFouten: new Map(), alleDenkfouten: [...(l.hervat?.denkfouten ?? [])], log: [], robotTel: false, telVorige: -1 }));
  return s;
};

const zet = (l: Lesgids, p: Partial<GoudenRekenmixProps>) => l.pasVlakAan<GoudenRekenmixProps>(p);

/**
 * NOOIT 2 KEER HETZELFDE (Sara, 18 november 2026; zoals de gouden les Tellen): alle zinnen in varianten (RM3 en de
 * fouttabel) kiest de les met deze gedeelde kiezer. Nooit dezelfde zin 2 keer achter elkaar, ook niet over vragen heen.
 * "Je koos 3." en "Je koos 5." tellen als dezelfde zin, net als "in de doos" en "in de zak".
 */
const KIEZER = maakKiezer({ wissel: WISSEL_3 });
const variant = (sleutel: string, zinnen: readonly string[], mag?: (z: string) => boolean) => KIEZER.kies(sleutel, zinnen, mag);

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

/** Voor de eigen test: wat de les nu vraagt (window.__phaser.telTaak). Verandert niets aan de les. */
function haak(l: Lesgids, info: Record<string, unknown> | null) {
  if (typeof window === "undefined") return;
  const s = st(l);
  window.__phaser = { ...window.__phaser, telTaak: info ? { ...info, n: ++s.haak, v: s.vraag } : null } as typeof window.__phaser;
}

/* ---------- denkfouten en uitkomsten bewaren (zoals de gouden les Tellen) ---------- */

function legDenkfoutVast(l: Lesgids, d: { vraag: string; antwoord: string; denkfout: string; poging: number }) {
  const s = st(l);
  s.vraagFouten.set(d.vraag, [...(s.vraagFouten.get(d.vraag) ?? []), d.denkfout]);
  if (typeof window === "undefined") return;
  const regel = { les: LES_ID, tijd: new Date().toISOString(), ...d };
  const w = window as unknown as { __denkfouten?: unknown[] };
  (w.__denkfouten ??= []).push(regel);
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
     squla-extra-basis.ts): zegt de server "al verdiend", dan vliegt er geen sleutel. */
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
  l.voortgang?.(Math.min(1, s.eerste.size / balkTotaal()));
  return al;
}

/** "Volgende keer gaat het nog beter" alleen als de helft of meer niet in 1 keer goed was (15.13 punt 3). */
function veelFouten(l: Lesgids): boolean {
  const alle = [...st(l).eerste.values()];
  return alle.length > 0 && alle.filter((x) => x !== "goed").length * 2 >= alle.length;
}

/* ---------- het vaste rijtje (zelfde regels als de gouden les Tellen) ---------- */

function kies(l: Lesgids, r: Rijtje, zonder: number[] = []): string {
  const s = st(l);
  s.zinNr++;
  const vorige = s.vorige.get(r) ?? -1;
  const robotMag = s.zinNr - s.robotNr > 6;
  const mag = r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !zonder.includes(i) && (robotMag || !r.robot.includes(i)));
  const keuze = mag.length ? mag : r.zinnen.map((_, i) => i).filter((i) => i !== vorige);
  const i = keuze[Math.floor(Math.random() * keuze.length)] ?? 0;
  s.vorige.set(r, i);
  if (r.robot.includes(i)) s.robotNr = s.zinNr;
  return r.zinnen[i];
}

/** Lof bij goed in 1 keer: een speciaal moment, soms de naam, anders een lofzin; daarna het aantal (zoals Tellen). */
function lofZinnen(l: Lesgids, v: Rmvraag, eerste: boolean): string[] {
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
  lof ??= kies(l, LOF, [LOF_KIJK_INDEX, ...alleenBijKeuze(l, LOF)]);
  /* De zin met wat er in de doos zat (18 nov 2026: in varianten, 1 sleutel voor de hele les, dus nooit 2 keer achter
     elkaar dezelfde zin, ook niet bij een andere vraag). Harde eisen: niet met hetzelfde woord beginnen als de lof, geen
     "Ja" na een lof met "ja" (ook midden in de zin), geen woord 2 keer met de lof samen. */
  const woord = (z: string) => z.split(/[\s,:!.]/)[0].toLowerCase();
  const r = SPLITSREACTIE_3(v);
  const zonder = r.map((_, i) => i).filter((i) => woord(r[i]) === woord(lof));
  if (/\bja\b/i.test(lof)) zonder.push(...SPLITSREACTIE_JA);
  const mag = r.filter((_, i) => !zonder.includes(i));
  const aantal = variant("splitsreactie", hard4(mag.length ? mag : r, (z) => herhaling4([lof, z]) === null));
  return [lof, aantal];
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

/** De zin bij een opdracht: geen pijl; de les wacht daarna op de opdracht. */
function zegOpdracht(l: Lesgids, zin: string): Promise<void> {
  log(l, "opdrachtzin", { zin });
  l.verderWeg?.();
  const z = zeg(l, zin);
  z.catch(() => {});
  return z;
}

/** De keuzeknoppen tegelijk met de zinnen (de vraag, of bij de 2e poging de hint). Een tik tijdens de zin telt. */
async function vraagMetKnoppen(l: Lesgids, opties: string[], zinnen: string[], lichtUit?: () => void, v?: Rmvraag): Promise<string> {
  const p = l.kies(opties, { direct: true, weetniet: false });
  log(l, "vraag", { zin: zinnen.join(" "), opties });
  /* De vraag is 1 uiting: tikt het kind al tijdens de 1e zin, dan begint Bliepo niet alsnog aan de 2e. */
  /* S89 (Sara, 2 dec 2026): per zin licht op wat die zin noemt (de hint de dingen buiten, de vraag de doos), en alleen
     zolang Bliepo die zin zegt. Was: wat de eerste hintzin noemde, ook tijdens de vraag erna. */
  const lichten = v ? zinnen.map((x) => JSON.stringify(lichtVan(v, x))) : [];
  const wisselt = !!v && zinnen.length > 1 && new Set(lichten).size > 1 && !!l.zegBijOpdracht;
  if (v && !wisselt) zet(l, lichtVan(v, zinnen.join(" ")));
  let tikt = false;
  const z: Promise<void> = wisselt
    ? (async () => {
        const eerder: string[] = [];
        for (const zin of zinnen) {
          if (tikt) return;
          zet(l, lichtVan(v as Rmvraag, zin));
          await (eerder.length ? l.zegBijOpdracht!(eerder, zin) : zeg(l, zin));
          eerder.push(zin);
        }
      })()
    : zeg(l, zinnen.join(" "));
  z.catch(() => {});
  if (v) void z.then(() => lichtUit?.(), () => {});
  const eerst = await Promise.race([z.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
  tikt = eerst === "getikt";
  /* S44 (keurder B, 1 dec 2026): wat de hint noemt licht alleen op terwijl Bliepo praat; daarna (of na een tik) is het weer uit. */
  lichtUit?.();
  const klaar = eerst === "gezegd" ? performance.now() : null;
  if (klaar) log(l, "vraag-klaar");
  const x = (await p) ?? "";
  log(l, "tik", { x, naVraag: klaar ? Math.round(performance.now() - klaar) : -1 });
  return x;
}

/** Wat Bliepo zegt bij een fout: foutReactie3 uit het zinnenbestand (het fouttabel-script keurt precies die functie). */
function foutZinnen(l: Lesgids, f: Fout3, v: Rmvraag, x: string, poging: 1 | 2, eerder: Fout | null, eersteX: string, eersteZin: string): string[] {
  return foutReactie3(variant, f, v, { x: Number(x), poging, eerder, eersteX: eersteX ? Number(eersteX) : null, eersteZin, onduidelijk: () => kies(l, ONDUIDELIJK, poging === 2 ? [ONDUIDELIJK_NOG_1_KEER] : []) });
}

/** Wat Bliepo bij deze vraag al zei: bij samen tellen zegt hij geen stuk van 3 woorden nog een keer (wens, geen eis). */
const GEZEGD = new WeakMap<Lesgids, string[]>();
const gezegd = (l: Lesgids) => GEZEGD.get(l) ?? GEZEGD.set(l, []).get(l)!;
const nieuwBijVraag = (l: Lesgids) => (z: string) => !gezegd(l).some((x) => deeltStuk3(x, z, 3));
async function zegDoorVraag(l: Lesgids, sleutel: string, zinnen: readonly string[]) {
  const z = variant(sleutel, zinnen, nieuwBijVraag(l));
  gezegd(l).push(z);
  /* S89 (Sara, 2 dec 2026): noemt Bliepo de doos of de dingen buiten, dan licht dat op zolang hij het zegt; anders niets. */
  const v = st(l).lichtV;
  if (v) return zegMetLicht(l, v, [z]);
  return zegDoor(l, z);
}

/* ---------- het beeld ---------- */

const opgaveVan = (v: Rmvraag): RmgOpgave => ({ id: `${LES_ID}-${v.nr}`, reserveer: 240, dingen: plekken(v).map((p) => ({ beeld: p.beeld, x: p.x, y: p.y, m: p.m, boven: p.boven })) });
const leeg = (v: Rmvraag) => plekken(v).map(() => 0);
/** Alleen de nummers van wat buiten ligt (1 t/m het deel dat je ziet). */
const buitenNummers = (v: Rmvraag) => {
  const a = leeg(v);
  buitenIdx(v).forEach((d, k) => (a[d] = k + 1));
  return a;
};
/** Alle nummers: buiten 1 t/m b, in de doos verder tot het totaal. */
const alle = (v: Rmvraag) => {
  const a = buitenNummers(v);
  binnenIdx(v).forEach((d, k) => (a[d] = v.buiten + k + 1));
  return a;
};
/** Het vlak van een vraag: de dingen, het splitsbeen en wat er in de doos zit (verborgen). */
const beeldVan = (v: Rmvraag): Partial<GoudenRekenmixProps> => ({ opgave: opgaveVan(v), nummers: [], kleur: v.ding.kleur, tikbaar: false, tikbaarOp: undefined, hand: null, licht: [], lichtBeen: [], verborgen: binnenIdx(v), splitsbeen: { tot: v.tot, deel: v.buiten, kleur: v.ding.kleur } });

/**
 * Oplichten wat Bliepo noemt (Sara, 29/30 nov 2026, BOUWREGELS 15.61 en 15.67): de dingen buiten de doos, de doos zelf, of
 * een rondje van het splitsbeen (het totaal, het deel dat je ziet, het vraagteken) krijgt alleen een felle gele rand.
 */
function lichtVan(v: Rmvraag, zin: string): Partial<GoudenRekenmixProps> {
  const licht: number[] = [];
  const been: ("tot" | "deel" | "vraag")[] = [];
  if (/vraagteken/i.test(zin)) been.push("vraag");
  if (/buiten|zie je al|ernaast/i.test(zin)) {
    licht.push(...buitenIdx(v));
    been.push("deel");
  } else if (/verstopt|niet ziet|\bin (de|het) /i.test(zin)) {
    licht.push(0);
    if (!been.includes("vraag")) been.push("vraag");
  } else if (/\buit (de|het) |gaat open/i.test(zin)) {
    /* S89 (2 dec 2026): "Nu komen de ballen uit de doos", "De doos gaat open": de doos licht op (niet het vraagteken). */
    licht.push(0);
  }
  if (/allemaal|alle .* samen|zijn er samen|tot \{?\d/i.test(zin)) been.push("tot");
  /* S89: "Begin bij 3", "Tel verder vanaf 3": het deel dat je ziet (het rondje met 3). */
  if (/begin bij|vanaf/i.test(zin) && !been.includes("deel")) been.push("deel");
  return { licht, lichtBeen: been };
}
/** Zinnen na elkaar; bij elke zin licht op wat hij noemt (het licht verhuist mee). */
async function zegMetLicht(l: Lesgids, v: Rmvraag, zinnen: string[]) {
  /* S86 (Sara, 2 dec 2026): de zinnen samen op 1 scherm (hooguit 3), het licht nog per zin (was: elke zin een eigen scherm). */
  await zegSamenMetLicht(l, zinnen, { zeg, zegDoor, log, doorNaMs: DOOR_NA_MS, licht: (z) => zet(l, z === null ? { licht: [], lichtBeen: [] } : lichtVan(v, z)) });
  zet(l, { licht: [], lichtBeen: [] });
}

/**
 * Draaiboek Tellen §3 A.1 (b): Bliepo telt zelf hardop, bij elk ding komt om de beurt een nummer (± 1,15 s per nummer).
 * Tekst van Bliepo, geen opdracht: de pijl staat erbij als snelkoppeling (15.27); een tik zet alle nummers er meteen bij.
 */
async function natellen(l: Lesgids, v: Rmvraag) {
  const nummers = buitenNummers(v);
  /* De doos gaat open: wat er in zat komt tevoorschijn; Bliepo telt verder vanaf wat buiten lag. */
  zet(l, { nummers: [...nummers], verborgen: [] });
  const p = l.verder();
  let getikt = false;
  void p.then(() => (getikt = true));
  await Promise.race([l.wacht(300), p]);
  const binnen = binnenIdx(v);
  for (let i = 0; i < v.binnen && !getikt; i++) {
    nummers[binnen[i]] = v.buiten + i + 1;
    /* 15.67: het ding dat Bliepo nu telt, licht op. */
    zet(l, { nummers: [...nummers], licht: [binnen[i]] });
    log(l, "natel", { n: v.buiten + i + 1 });
    /* Het laatste getal (het totaal) zegt Bliepo in de zin hierna ("En 6! …"): zo klinkt het maar 1 keer (18 nov 2026). */
    if (i === v.binnen - 1) break;
    void zeg(l, `${gk(v.buiten + i + 1, v.ding)}.`).catch(() => {});
    await Promise.race([l.wacht(NATEL_MS), p]);
  }
  if (getikt) {
    log(l, "pijl-getikt");
    zet(l, { nummers: alle(v) });
  }
  zet(l, { licht: [] });
  log(l, "nageteld", { n: v.binnen });
  const klaarZin = getikt ? variant("natellenKlaarSnel", RM3.natellenKlaarSnel(v)) : variant("natellenKlaar", RM3.natellenKlaar(v));
  /* S89 (2 dec 2026): "Kijk, daar zijn ze" = de dingen die uit de doos kwamen; anders licht op wat de zin noemt (de doos). */
  if (/\bdaar (is|zijn) /i.test(klaarZin)) {
    zet(l, { licht: binnenIdx(v), lichtBeen: [] });
    await zegDoor(l, klaarZin);
    zet(l, { licht: [], lichtBeen: [] });
  } else await zegMetLicht(l, v, [klaarZin]);
}

/**
 * Draaiboek Tellen §3 A.3: samen tellen na de 2e fout. Het kind tikt elk ding aan (in elke volgorde); er komt een
 * nummer bij en Bliepo zegt het getal. Een ding met een nummer telt niet nog een keer. Na ± 6 s stilte komt vanzelf
 * het hulphandje (15.19): de eerste keer met een aanmoediging en 1 korte zin, daarna alleen het handje.
 */
async function samenTellen(l: Lesgids, v: Rmvraag) {
  const nummers = buitenNummers(v);
  let geteld = 0;
  let handGezegd = false;
  const doel = binnenIdx(v);
  /* Bliepo telt wat buiten ligt; dan komen de dingen uit de doos. */
  /* 15.67: eerst lichten de dingen buiten op, dan de doos waar de rest uit komt. */
  zet(l, { nummers: [...nummers], hand: null, licht: buitenIdx(v), lichtBeen: ["deel"] });
  await zegDoorVraag(l, "samenBuiten", RM3.samenBuiten(v));
  zet(l, { licht: [0], lichtBeen: [] });
  await zegDoorVraag(l, "samenKomen", RM3.samenKomen(v));
  zet(l, { verborgen: [], tikbaar: true, tikbaarOp: doel, licht: [] });
  await l.wacht(400);
  const volgende = () => doel.find((d) => nummers[d] === 0) ?? -1;
  zetTestAntwoord(`tel-${volgende()}`);
  haak(l, { soort: "tel", goed: `tel-${volgende()}`, vraag: v.id });
  let klok: ReturnType<typeof setTimeout> | undefined;
  const wachtOpHand = () => {
    clearTimeout(klok);
    klok = setTimeout(() => {
      const i = volgende();
      if (i < 0) return;
      log(l, "aanwijzing", { i });
      zet(l, { hand: i });
      if (!handGezegd) {
        handGezegd = true;
        /* Het kind moet tikken, niet nadenken (14.35). 1 uiting. */
        void zeg(l, `${variant("aanmoedigTikken", RM3.aanmoedigTikken)} ${variant("samenHand", RM3.samenHand(v))}`).catch(() => {});
      }
    }, AANWIJZING_MS);
  };
  log(l, "samen-tellen", { vraag: v.id });
  const opdracht = variant("samenTik", RM3.samenTik(v), nieuwBijVraag(l));
  void zegOpdracht(l, opdracht).then(() => log(l, "vraag-klaar"), () => {});
  wachtOpHand();
  let zelf = false;
  let sinds = Date.now();
  try {
    while (geteld < v.binnen) {
      const rest = Math.max(500, VANGNET_MS - (Date.now() - sinds));
      const t = await Promise.race([l.wachtOpVlak<{ soort: string; index: number }>("telTik"), l.wacht(rest).then(() => null)]);
      if (t === null) {
        zelf = true;
        log(l, "vangnet", { geteld });
        break;
      }
      log(l, "tik", { x: `tel-${t.index}`, samen: true });
      if (nummers[t.index] > 0) continue;
      sinds = Date.now();
      geteld++;
      nummers[t.index] = v.buiten + geteld;
      /* 15.68: wat het kind aantikt, licht op (tot de volgende tik). */
      zet(l, { nummers: [...nummers], hand: null, licht: [t.index], ...(geteld === v.binnen ? { tikbaar: false } : {}) });
      speelLesgeluid("tik");
      log(l, "tel-tik", { i: t.index, n: geteld });
      if (geteld < v.binnen) {
        zetTestAntwoord(`tel-${volgende()}`);
        haak(l, { soort: "tel", goed: `tel-${volgende()}`, vraag: v.id });
        void zegTelwoord(l, opdracht, `${gk(v.buiten + geteld, v.ding)}.`).catch(() => {}); /* 15.47: de opdracht blijft in beeld */
        wachtOpHand();
      }
    }
  } finally {
    clearTimeout(klok);
    zet(l, { tikbaar: false, hand: null, licht: [] });
    haak(l, null);
    zetTestAntwoord(null);
  }
  if (zelf) {
    /* Bliepo zet de rest van de nummers erbij, 1 voor 1, zonder te praten; daarna "Kijk, …" (geen "Ja", geen "samen"). */
    while (geteld < v.binnen) {
      nummers[volgende()] = v.buiten + ++geteld;
      zet(l, { nummers: [...nummers] });
      speelLesgeluid("tik");
      await l.wacht(250);
    }
    /* 15.40 (F20): ook na samen tellen het groene scherm en het geluid (goed-na-hulp). */
    speelLesgeluid("goed");
    bliepoScherm("goed");
    await zegDoorVraag(l, "samenZelf", RM3.samenZelf(v));
    return;
  }
  await l.wacht(DENK_MS);
  speelLesgeluid("goed");
  bliepoScherm("goed");
  await zegDoorVraag(l, "samenKlaar", RM3.samenKlaar(v));
}

/* ---------- 1 telvraag: 2 pogingen (zoals de gouden les Tellen) ---------- */

async function telVraag(l: Lesgids, v: Rmvraag, eersteVraag: boolean): Promise<Uitkomst> {
  const s = st(l);
  s.vraag++;
  s.lichtV = v;
  const opties = schud(v.keuzes).map(String);
  const fouten = fouten3(v);
  GEZEGD.set(l, []);
  const goed = String(v.binnen);
  /* De zin van de vorige vraag weg zodra de nieuwe dingen komen. */
  if (!eersteVraag) void l.zeg().catch(() => {});
  zet(l, beeldVan(v));
  if (!eersteVraag) speelLesgeluid("verschijn");
  await l.wacht(150);
  let eerder: Fout | null = null;
  let eersteX = "";
  let eersteZin = "";
  let zinnen = RM3.vraag(v, eersteVraag);
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    zetTestAntwoord(goed);
    haak(l, { soort: "kies", opties, goed, poging, vraag: v.id, fout: v.keuzes.filter((k) => k !== v.binnen).map(String) });
    /* De hint noemt iets (de dingen buiten, de doos, het vraagteken): dat licht op terwijl Bliepo de hint zegt (15.61, S44:
       alleen tijdens het praten, 1 ding: wat de eerste hintzin noemt; keurder B 1 dec 2026). */
    /* S89 (2 dec 2026): het licht per zin staat nu in vraagMetKnoppen (ook de vraag zelf: "in de doos" = de doos). */
    zet(l, { licht: [], lichtBeen: [] });
    const x = await vraagMetKnoppen(l, opties, zinnen, () => zet(l, { licht: [], lichtBeen: [] }), v);
    zet(l, { licht: [], lichtBeen: [] });
    haak(l, null);
    await l.wacht(DENK_MS);
    if (x === goed) {
      speelLesgeluid("goed");
      bliepoScherm("goed");
      zet(l, { goed: ++s.goed, ...(poging === 1 && eersteVraag && !l.zonderUitleg ? {} : { nummers: alle(v), verborgen: [] }) });
      if (poging === 1) {
        const lof = lofZinnen(l, v, eersteVraag);
        log(l, "reactie", { soort: "goed", vraag: v.id, zin: lof.join(" ") });
        /* Opnieuw doen na de beste kleur (15.60): geen samen natellen bij de eerste vraag. */
        if (eersteVraag && !l.zonderUitleg) {
          await zegMetLicht(l, v, [lof[0], variant("natellen", hard4(RM3.natellen(v), (z) => past4(lof[0], z)))]);
          await natellen(l, v);
        } else await zegMetLicht(l, v, lof); /* S89: "in de doos" / "buiten" licht op zolang Bliepo het zegt */
        return noteer(l, v.id, "goed");
      }
      const z = bevestig(l);
      log(l, "reactie", { soort: "goed-na-fout", vraag: v.id, zin: z });
      await zegMetLicht(l, v, [z]);
      return noteer(l, v.id, "naFout");
    }
    /* Geen fout-geluidje en geen rood op de keuze; alleen Bliepo's scherm kleurt rood (5.3). */
    bliepoScherm("fout");
    zet(l, { fout: ++s.fout });
    s.opRij = 0;
    const f: Fout3 = fouten[x] ?? { code: "onduidelijk", soort: "onduidelijk", denkfout: "niet duidelijk", eerste: "", hint: "", uitleg: "", weer: [], scherm: "", v: { eerste: [], hint: [], uitleg: [], weerEerste: [], weerUitleg: [] } };
    legDenkfoutVast(l, { vraag: v.id, antwoord: x, denkfout: f.code, poging });
    /* Hetzelfde getal 2 keer ("Je koos weer …"), dezelfde denkfout ("weer …"), geen woord 2 keer: zie foutReactie3. */
    const fz = foutZinnen(l, f, v, x, poging, eerder, eersteX, eersteZin).filter(Boolean);
    gezegd(l).push(...fz);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      /* 1e fout (draaiboek Tellen §3 A.2): de vraag verdwijnt; de eerste zin (vanzelf door), dan komen de knoppen terug
         met de hint (een vraag: geen pijl). */
      await zegMetLicht(l, v, [fz[0]]);
      /* Na de hint komt de vraag terug, zodat het kind weet wat het moet doen (F16, BOUWREGELS 15.37); niet als de hint zelf een vraag is. */
      zinnen = [...fz.slice(1), opnieuw3(variant, v, fz[0], fz.slice(1).join(" "))].filter(Boolean);
      eerder = f;
      eersteX = x;
      eersteZin = fz[0];
    } else {
      /* 2e fout (draaiboek Tellen §3 A.3, 15.11): uitleg, samen tellen, door. */
      await zegMetLicht(l, v, fz);
      await zegDoorVraag(l, "samenHelp", RM3.samenHelp(v));
      await samenTellen(l, v);
      return noteer(l, v.id, "samen");
    }
  }
  return noteer(l, v.id, "samen");
}

/* ---------- de les ---------- */

const gouden: Lesdraaiboek = {
  id: "squla-rekenmix-mix3-4-gouden",
  titel: "Rekenmix 3 (heel moeilijk)",
  /* Begint met "Squla": dan kleurt het lesscherm de getallen in Bliepo's tekst (data-squla). */
  synthesis: "Squla groep 3 · Rekenmix · Rekenmix 3 · level 4 · gouden les (nieuwe versie van squla-rekenmix-mix3-4) · alle vragen zijn splitsvragen (hoeveel zitten er in de doos): verloop van de gouden les Splitsen en de gouden Rekenmix",
  indeling: "synthesis",
  browserstem: true,
  nacht: true,
  /* BOUWREGELS 15.27: zinnen van 1 stuk onder elkaar, pijl rechts als snelkoppeling, een tik stopt de stem. */
  pijlZoalsSynthesis: true,
  /* Bliepo praat zijn zinnen helemaal uit (15.27 punt 5); de eindkaart staat links van het tekstvak. */
  stemHeelUitpraten: true,
  /* Elk woord licht op als Bliepo het zegt (BOUWREGELS 3.7). */
  woordenMeeMetStem: true,
  voorwerpen: ALLE_BEELDEN,
  /* Het nieuwe eindscherm (15.55, EINDSCHERM-INBOUW.md). De oude kaart (KaartRekenmixGouden) blijft in
     squla-rekenmix-gouden-vlak.tsx staan; deze les gebruikt hem niet meer. */
  eindscherm: true,
  eindOnderwerp: "Rekenmix 3",
  eindLeerzin: "Je kunt nu splitsen tot 10.",
  eindPlaatje: "/voorwerpen/doos.png",
  eindKaartZin: EIND_TIK_KAART,
  async speel(l) {
    STAAT.delete(l);
    log(l, "start");
    if (l.snelEinde) return snelNaarEinde(l);
    l.voortgang?.(0);
    /* Stap 1. Openen: de appels van vraag 1 verschijnen; Bliepo groet en zegt wat we gaan doen, in 1 stuk. */
    l.vlak<GoudenRekenmixProps>(GoudenRekenmixVlak, { opgave: opgaveVan(VRAGEN[0]), ...beeldVan(VRAGEN[0]), voorraad: ALLE_BEELDEN });
    speelLesgeluid("verschijn");
    await l.wacht(600);
    st(l).naamKeer = 1;
    st(l).naamVraag = 0;
    /* Groet en beginzin samen 1 stuk: dat moet in het tekstvak passen (harde eis, 15.30). */
    /* Verdergaan (15.53): "welkom terug" in plaats van de groet en het uitlegdeel. Opnieuw doen: eerst zeggen dat het kind
       de les al deed, daarna de les zoals altijd. */
    if (l.hervat) await zegDoor(l, l.openingsZin ?? NAAM_GROET);
    /* Opnieuw doen na de beste kleur (15.60, zoals Synthesis): eerst de groet, dan "Dit ken je al", geen uitlegdeel. */
    else if (l.zonderUitleg) await zegDoor(l, NAAM_GROET, l.openingsZin ?? "");
    else await zegDoor(l, ...(l.openingsZin ? [l.openingsZin] : []), NAAM_GROET, variant("begin", hard4(RM3.begin, (z) => past4(metNaam(NAAM_GROET, l.naam), z))));

    /* Stap 3 en 4. De 15 vragen van squla-rekenmix-mix3-4. */
    for (const [i, v] of VRAGEN.entries()) {
      /* Verdergaan (15.53): een vraag die al gemaakt is, wordt met zijn overgangszin overgeslagen. */
      if (klaarAl(l, v.id)) continue;
      st(l).laatste = i === VRAGEN.length - 1;
      /* Af en toe een overgangszin (BLIEPO-KARAKTER.md §12); meestal niet (zoals Tellen: 1 keer, halverwege). */
      if (i === 7) await zegDoor(l, kies(l, OVERGANG));
      await telVraag(l, v, i === 0);
    }

    /* Stap 10. Einde: het nieuwe eindscherm (15.55). Was: slotzin (RM3.slot), de kaart en een eindzin uit het rijtje. */
    void l.zeg().catch(() => {});
    zet(l, { opgave: null, nummers: [], hand: null, tikbaar: false, splitsbeen: null, verborgen: [] });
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
  l.vlak<GoudenRekenmixProps>(GoudenRekenmixVlak, { opgave: opgaveVan(VRAGEN[0]), ...beeldVan(VRAGEN[0]), voorraad: ALLE_BEELDEN });
  /* Eerst de groet: bij een geplakte link komt dan de afspeelknop (15.38) en mag er daarna geluid klinken. */
  await zeg(l, NAAM_GROET);
  await l.wacht(300);
  for (let i = 0; i < n; i++) {
    l.voortgang?.(Math.min(1, ((i + 1) * 3) / totaal));
    l.sleutel?.();
    await l.wacht(1100);
  }
  l.voortgang?.(1);
  zet(l, { opgave: null, nummers: [], hand: null, tikbaar: false, splitsbeen: null, verborgen: [] });
  await eindeScherm(l);
}

export const LESSEN_SQULA_REKENMIX3_GOUDEN: Lesdraaiboek[] = [gouden];
