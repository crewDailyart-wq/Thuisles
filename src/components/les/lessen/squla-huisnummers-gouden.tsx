/**
 * DE GOUDEN LES HUISNUMMERS (10 november 2026; BOUWREGELS hoofdstuk 15, 15.22, 15.25, 15.27–15.30; LESRECEPT.md).
 *
 *   squla-huisnummers-gouden — een NIEUWE versie naast squla-huisnummers "Huisnummers: wat komt erna?" (BOUWREGELS
 *   15.8). De oude les (squla-huisnummers.tsx) blijft precies zoals hij is; pas na akkoord van Sara vervangt deze versie
 *   de oude voor kinderen.
 *
 * Waarom deze Squla-les: bij Huisnummers is er maar 1 Squla-les (squla-huisnummers, 17 vragen, geen levels). Die past
 * bij het draaiboek Huisnummers (Counting On) voor "erna" en over het tiental (39 → 40). Zie KEUZES-VOOR-SARA.md,
 * Ronde 26.
 *
 * Inhoud (15.22 punt 1): die van squla-huisnummers. Dezelfde 17 vragen in dezelfde volgorde, dezelfde straten, getallen
 * en keuzes: 5 keer erna (2 keer typen), 3 keer ervoor (1 keer typen), 3 keer ertussen, 3 keer slepen, 3 keer terug.
 *
 * Skelet (15.22 punt 3): het draaiboek Huisnummers (SYNTHESIS-ANALYSE/DRAAIBOEKEN-NIEUW/huisnummers.md):
 *   stap 1  openen: geen startvraag (§0: "er is geen weet-je-dit-al"); Bliepo groet en zegt in hetzelfde stuk wat we
 *           gaan doen; de eerste straat staat er al; vanzelf door;
 *   vraag   de straat komt in beeld, de vraag met de keuzes tegelijk (een tik is het antwoord); typen: een echt invulvak
 *           op het bordje + het vinkje (§2 stap 6: vakje + vinkje; vinkje zonder nummer telt niet als fout); slepen
 *           (eigen invulling): het huis naar de lege plek;
 *   goed    scherm 1 s groen, korte lof met het getal (§3 A.1 en C.1), het nummer komt op het bordje en het huis wipt op;
 *           goed na een fout: korte bevestiging; vanzelf door ±0,7 s (15.27);
 *   1e fout een zin die past bij hoe ver het kind ernaast zit (§3 A.2 en C.2), een hint vanaf het buurhuis (rood rondje
 *           om dat huis) en de vraag in andere woorden (§3 A.2);
 *   2e fout uitleg, dan telt Bliepo zelf langs de huizen, 1 stap per keer, elk huis krijgt even het rondje (§3 C.5 en
 *           D.3); bij het gat komt het nummer op het bordje; de kleine stap: het kind tikt dat huis aan of sleept het
 *           goede huis naar de lege plek (15.11); daarna door. Nooit stoppen ("pauze" van Synthesis niet, 15.18);
 *   blok    bij grotere getallen een korte zin (§2 stap 2 en 4: "nu tellen we met grotere getallen");
 *   hulphandje alleen bij slepen (opdracht), na ± 6 s stilte, naar de lege plek (nooit naar het goede huis, 15.17);
 *           bij kiezen en typen niets (§4: bij verder tellen kwam er bij Synthesis nooit vanzelf hulp);
 *   heel snel: niets (§3 C.8: bij verder tellen zei Synthesis niets over snel);
 *   stap 10 einde: een slotzin, de kaart, een eindzin uit het rijtje en "Tik op de kaart." (geen pijl op de kaart).
 *   Wat Counting On verder doet (getal zoeken in het rooster, benoemen, 3 à 9 verder tellen, "hoeveel nog tot 50?",
 *   "wil je een moeilijkere?") zit er NIET in: de Squla-les heeft die vragen niet (15.22; KEUZES Ronde 26).
 *
 * De verder-pijl (15.27, zoals de andere gouden lessen): Bliepo praat door; na elk stuk tekst gaat de les ±0,7 s na de
 * stem vanzelf verder (`zegDoor`). De pijl staat rechts onder de tekst als snelkoppeling. Bij vragen en opdrachten
 * staat er geen pijl.
 *
 * Elke fout wordt met zijn denkfout vastgelegd en elke vraag met zijn uitkomst (goed in 1 keer, goed na een fout,
 * samen gedaan) in de tabel les_uitkomsten (bewaarUitkomst; zonder gekozen kind gebeurt er niets).
 */

import { WAS_NAKIJKEN } from "./squla-klok-gouden-zinnen";
import { inStukken } from "./hooguit-3-zinnen";
import type { Lesdraaiboek, Lesgids, Vlakgebeurtenis } from "../soort";
import { KaartHuisnummers } from "../vlakken/squla-huisnummers-straat";
import { HuisnummersGoudenVlak, huisMidden, losMidden, type HNProps, type Punt } from "../vlakken/squla-huisnummers-gouden-vlak";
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
  NAAM_GROET,
  NAAM_LOF,
  ONDUIDELIJK,
  ONDUIDELIJK_NOG_1_KEER,
  REACTIE_JA,
  REACTIE_ROBOT,
  VRAGEN,
  ZIN,
  blok,
  buurPlek,
  foutStuk,
  foutenVan,
  gat,
  hintNoemtHuis,
  huisFout,
  huisReactie,
  metNaam,
  opnieuwZin,
  vooruit,
  type Fout,
  type Rijtje,
  type Vraag,
} from "./squla-huisnummers-gouden-zinnen";
import { maakKiezer } from "./nooit-dubbel";
import { alleenBijKeuze } from "./squla-klok-gouden-zinnen";

/**
 * NOOIT 2 KEER HETZELFDE (Sara, 18 november 2026; zelfde aanpak als de proefles Tellen en de les Splitsen): alle zinnen in
 * varianten (ZIN en de fouttabel) kiest de les met de gedeelde kiezer. Nooit dezelfde zin 2 keer achter elkaar, ook niet
 * over vragen heen. "Je koos 9." en "Je koos 27." tellen als dezelfde zin.
 */
const KIEZER = maakKiezer();
const variant = (sleutel: string, zinnen: readonly string[], mag?: (z: string) => boolean) => KIEZER.kies(sleutel, zinnen, mag);

const LES_ID = "squla-huisnummers-gouden";

/* ---------- tempo (draaiboek Huisnummers §5) ---------- */

/** Reactie na een tik (6.10a: 0,2 tot 0,4 s; draaiboek: stem 0,15–0,5 s na een tik). */
const DENK_MS = 250;
/** Bij een opdracht: na zoveel stilte vanzelf het hulphandje (15.19: ± 6 s). */
const AANWIJZING_MS = 6000;
/** Zo lang na het einde van de stem komt het volgende stuk (zeg() wacht zelf al 0,3 s; samen ±0,7 s; 15.27; draaiboek 0,5–0,6 s). */
const DOOR_NA_MS = 400;
/** Vangnet bij de kleine stap (LESRECEPT, geleerd bij Splitsen en Meer-minder): na zoveel stilte, of 3 keer mis, doet Bliepo de stap zelf. */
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
  /** Alle denkfouten van deze speelbeurt (voor het eindscherm). */
  alleDenkfouten: string[];
  log: unknown[];
  robotReactie: boolean;
  nakijk: number;
  gezien: Set<string>;
  typNr: number;
  terug: number;
  goed: number;
  /** S89: de vraag (en het antwoord van het kind) waar Bliepo's zinnen nu over gaan, voor `lichtVan`. */
  lichtV?: Vraag | null;
  lichtX?: number | null;
  /** S89: het licht van het stuk dat Bliepo nu zegt (undefined = zegDoor raakt het licht niet aan). */
  stukLicht?: number | null;
};
const STAAT = new WeakMap<Lesgids, Staat>();
const st = (l: Lesgids): Staat => {
  let s = STAAT.get(l);
  if (!s)
    STAAT.set(
      l,
      (s = { vorige: new Map(), recent: new Map(), zinNr: 0, robotNr: -99, namen: 0, naamKeer: 0, naamVraag: -99, opRij: 0, momenten: new Set(), vraag: 0, haak: 0, laatste: false, eerste: new Map(), vraagFouten: new Map(), alleDenkfouten: [...(l.hervat?.denkfouten ?? [])], log: [], robotReactie: false, nakijk: 0, gezien: new Set(), typNr: 0, terug: 0, goed: 0 }),
    );
  return s;
};

const zet = (l: Lesgids, p: Partial<HNProps>) => l.pasVlakAan<HNProps>(p);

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

/** Voor de eigen test: wat de les nu vraagt (window.__phaser.hnTaak). */
function haak(l: Lesgids, info: Record<string, unknown> | null, nieuw = false) {
  if (typeof window === "undefined") return;
  const s = st(l);
  if (nieuw) s.vraag++;
  window.__phaser = { ...window.__phaser, hnTaak: info ? { ...info, n: ++s.haak, v: s.vraag } : null } as typeof window.__phaser;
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

/**
 * Verdergaan waar je was (15.53): is deze vraag al gemaakt vóór het kind wegging, dan telt het antwoord van toen en slaat de
 * les de vraag (met zijn overgangszin) over. Zoals `klaarAl` in squla-extra-basis.
 */
function klaarAl(l: Lesgids, vraag: string): boolean {
  const al = l.hervat?.antwoorden.find((a) => a[0] === vraag)?.[1];
  if (!al) return false;
  const s = st(l);
  if (!s.eerste.has(vraag)) s.eerste.set(vraag, al);
  l.voortgang?.(Math.min(1, s.eerste.size / balkTotaal()));
  return true;
}

function noteer(l: Lesgids, vraag: string, uit: Uitkomst): Uitkomst {
  const s = st(l);
  const nieuweVraag = !s.eerste.has(vraag);
  if (nieuweVraag) s.eerste.set(vraag, uit);
  l.voortgang?.(Math.min(1, s.eerste.size / balkTotaal()));
  const fouten = s.vraagFouten.get(vraag) ?? [];
  s.vraagFouten.delete(vraag);
  /* Voor het eindscherm: alle denkfouten van deze speelbeurt (bewaard bij de kaart). */
  s.alleDenkfouten.push(...fouten);
  /* Verdergaan waar je was (15.53): na elke vraag onthouden waar het kind is. */
  l.stap?.(vraag, uit, fouten);
  if (typeof window === "undefined") return uit;
  const naam = { goed: "goed in één keer", naFout: "goed na een fout", samen: "samen gedaan" } as const;
  try {
    /* Een sleutel per vraag is maar 1 keer te verdienen, ook bij opnieuw spelen (Sara, 25 nov 2026, 15.52): zegt de server
       "al verdiend", dan vliegt er geen sleutel; weet hij niets (geen kind gekozen), dan wel. Zoals squla-extra-basis. */
    const eerstKeer = uit === "goed" && nieuweVraag;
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

/** Lof bij goed in 1 keer: een speciaal moment, soms de naam, anders een lofzin; daarachter een korte reactie met het getal (draaiboek §3 C.1). */
function lofZinnen(l: Lesgids, v: Vraag, eerste: boolean): string[] {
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
  /* "Dat heb je goed gezien" alleen bij kijkvragen: hier tel je (verder of terug), dus niet. */
  lof ??= kies(l, LOF, [LOF_KIJK_INDEX, ...alleenBijKeuze(l, LOF)]);
  const reactie = huisReactie(v);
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

/* ---------- DE VERDER-PIJL (15.27, zoals de andere gouden lessen) ---------- */

/**
 * S89 (Sara, 2 dec 2026): welk huis licht op bij deze zin. Noemt Bliepo het buurhuis ("Kijk naar huis 39", "het huis links
 * van het vraagteken"), dan dat huis; wijst hij de plek aan ("hoort hier niet", "deze plek", "dit huis", "hier staat huis
 * 24"), dan het vraagteken of de lege plek; zegt hij dat het nummer van het kind er al staat, dan dat huis. Anders niets.
 * "De nummers hier", "Dat is hier een 3" en "Daar staan de kleinere nummers" wijzen niets aan.
 */
function lichtVan(zin: string, v: Vraag, x: number | null | undefined): number | null {
  const t = zin.replace(/\{([^}:]+):[a-zA-Z]+\}/g, "$1");
  if (/huis (links|rechts) van|begin bij huis|kijk naar huis \d/i.test(t)) return buurPlek(v);
  if (x != null && v.huizen.includes(x) && /staat (al|er al|er ook al)|is er al|er al staat/i.test(t)) return v.huizen.indexOf(x);
  if (/\b(hoort hier|past hier|deze plek|dit huis|hierheen|hier staat|daar staat|daar hoort|hier moet|dit is huis|dat is huis|op dat huis)\b/i.test(t)) return gat(v);
  return null;
}

/** Bliepo zegt een stuk tekst; de les gaat ±0,7 s na de stem vanzelf door. De pijl staat erbij; een tik = meteen door. */
async function zegDoor(l: Lesgids, ...zinnen: string[]): Promise<boolean> {
  zinnen = zinnen.filter(Boolean);
  if (!zinnen.length) return false;
  /* S89: noemt een zin een huis of de plek, dan licht precies dat huis op, alleen tijdens die zin. Zinnen met een ander
     licht (of zonder) zijn elk een eigen stuk. Noemt geen enkele zin iets, dan blijft het licht zoals de les het zette
     (bij het samen tellen zet de les het rondje zelf per huis). */
  const s = st(l);
  if (s.lichtV && s.stukLicht === undefined) {
    const v = s.lichtV;
    const k = zinnen.map((z) => lichtVan(z, v, s.lichtX));
    if (k.some((n) => n !== null)) {
      const delen: { n: number | null; z: string[] }[] = [];
      zinnen.forEach((z, i) => (i > 0 && k[i] === k[i - 1] ? delen[delen.length - 1].z.push(z) : delen.push({ n: k[i], z: [z] })));
      let tik = false;
      try {
        for (const d of delen) {
          s.stukLicht = d.n;
          tik = (await zegDoor(l, ...d.z)) || tik;
        }
      } finally {
        s.stukLicht = undefined;
      }
      return tik;
    }
  }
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
  const aan = s.stukLicht;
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

/** De zin bij een opdracht: geen pijl; de les wacht daarna op de opdracht. Doet het kind hem al tijdens de zin, dan meteen door. */
async function zegOpdracht(l: Lesgids, zinnen: string[], melding: Promise<unknown>) {
  log(l, "opdrachtzin", { zin: zinnen.join(" ") });
  l.verderWeg?.();
  /* S89: wijst de opdracht een huis aan ("Tik op dat huis"), dan licht dat huis op zolang Bliepo het zegt. */
  const v = st(l).lichtV;
  const n = v ? lichtVan(zinnen.join(" "), v, null) : null;
  if (n !== null) zet(l, { licht: n });
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  if (n !== null) void z.then(() => zet(l, { licht: null }), () => zet(l, { licht: null }));
  await Promise.race([z, melding]);
}

/** Het hulphandje na ± 6 s stilte (gerekend vanaf het einde van de opdrachtzin), met 1 korte zin (alleen de 1e keer per opdracht). */
function handKlok(l: Lesgids, plek: () => { plek: Punt; naar?: Punt | null } | null, zin: () => string) {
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
        const tekst = `${variant("aanmoedig", AANMOEDIG_TIKKEN)} ${zin()}`;
        /* S89: "Hier moet een huis staan", "deze plek", "hierheen": de lege plek licht op zolang Bliepo het zegt. */
        const v = st(l).lichtV;
        const n = v ? lichtVan(tekst, v, null) : null;
        if (n !== null) zet(l, { licht: n });
        const z = zeg(l, tekst);
        z.catch(() => {});
        if (n !== null) void z.then(() => zet(l, { licht: null }), () => zet(l, { licht: null }));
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
 * Wat Bliepo zegt bij een antwoord dat niet goed is, uit de fouttabel. Elke zin heeft varianten (18 november 2026); welke
 * het wordt, staat in `foutStuk` (zinnenbestand), zodat het fouttabel-script precies dezelfde keuze naspeelt.
 */
function foutZinnen(l: Lesgids, f: Fout, v: Vraag, poging: 1 | 2, eerder: Fout | null, x: number, zelfdeAntwoord: boolean): string[] {
  return foutStuk(variant, f, v, poging, eerder, { x, zelfdeAntwoord, onduidelijk: () => kies(l, ONDUIDELIJK, poging === 2 ? [ONDUIDELIJK_NOG_1_KEER] : []) });
}

/* ---------- het beeld ---------- */

const LEEG: Partial<HNProps> = { licht: null, typ: null, tikHuis: null, sleepbaar: false, hulphand: null };

/** Een nieuwe straat (Bliepo tovert hem tevoorschijn); de zin van de vorige vraag gaat weg (geleerd bij Tellen). */
function toonStraat(l: Lesgids, v: Vraag, losse: number[]) {
  zet(l, { ...LEEG, huizen: v.huizen, beeld: v.id, losse });
}

/** De straat met het goede nummer op het gat. */
const ingevuld = (v: Vraag) => v.huizen.map((h, i) => (i === gat(v) ? v.goed : h));

/** Bliepo loopt terug langs de huizen en zegt elk nummer (de reeks van de oude les bij terugtellen); het huis krijgt het rondje. */
async function loopTerug(l: Lesgids, v: Vraag) {
  const g = gat(v);
  const plekken = v.huizen.map((_, i) => i).filter((i) => i !== g).reverse();
  for (const i of plekken) {
    zet(l, { licht: i });
    await zegDoor(l, ZIN.samenTel(v.huizen[i] as number));
  }
  zet(l, { licht: null });
}

/* ---------- antwoorden: kiezen, typen, slepen ---------- */

/** De keuzeknoppen tegelijk met de zinnen. Een tik tijdens de zin telt. Geen pijl (l.kies vervangt hem). */
async function kiesAntwoord(l: Lesgids, opties: string[], zinnen: string[]): Promise<number> {
  const p = l.kies(opties, { direct: true, weetniet: false });
  log(l, "vraag", { zin: zinnen.join(" "), opties });
  /* De vraag is 1 uiting (LESRECEPT, geleerd bij Tellen). */
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  const eerst = await Promise.race([z.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
  if (eerst === "gezegd") log(l, "vraag-klaar");
  const x = (await p) ?? "";
  log(l, "tik", { x });
  return Number(x);
}

/**
 * Typen in het echte invulvak op het bordje (HARDE REGEL 5). Het vinkje van het lesscherm staat er pas als er een nummer
 * in het vak staat (zoals bij Meer-minder: pas na een keuze); Enter werkt ook. Geen "Weet ik niet" (1.27).
 */
async function typAntwoord(l: Lesgids, v: Vraag, zinnen: string[]): Promise<number> {
  const s = st(l);
  const invul = { waarde: "" };
  zet(l, { typ: { sleutel: `typ-${v.id}-${++s.typNr}` }, zetWaarde: (w) => (invul.waarde = w) });
  log(l, "vraag", { zin: zinnen.join(" "), opties: ["typ"] });
  l.verderWeg?.();
  const z = zeg(l, zinnen.join(" "));
  z.catch(() => {});
  void z.then(() => log(l, "vraag-klaar"), () => {});
  let vol = false;
  for (;;) {
    type Uit = { g: Vlakgebeurtenis | null };
    const tik: Promise<Uit> = l.wachtOpVlak(["typVol", "typKlaar"]).then((g) => ({ g }));
    const knop: Promise<Uit> | null = vol ? l.knoppen(["controleer"]).then(() => ({ g: null })) : null;
    const r: Uit = await Promise.race(knop ? [tik, knop] : [tik]);
    if (r.g?.soort === "typVol") {
      vol = !!r.g.vol;
      continue;
    }
    if (invul.waarde) break;
  }
  log(l, "tik", { x: invul.waarde });
  return Number(invul.waarde);
}

/** Slepen: het kind sleept een huis naar de lege plek (of tikt het aan). Na ± 6 s stilte wijst het handje de lege plek aan. */
async function sleepAntwoord(l: Lesgids, v: Vraag, zinnen: string[]): Promise<number> {
  zet(l, { sleepbaar: true });
  const gelegd = l.wachtOpVlak<{ soort: string; n: number }>("gelegd");
  const hand = handKlok(l, () => ({ plek: plekNaast(huisMidden(v.huizen, gat(v))) }), () => variant("sleepHand", ZIN.sleepHand));
  const zo = zegOpdracht(l, zinnen, gelegd);
  void zo.then(() => hand.opnieuw(), () => {});
  const g = await gelegd;
  hand.stop();
  zet(l, { sleepbaar: false });
  log(l, "tik", { x: g.n });
  return g.n;
}

/** Het handje schuin naast een plek, in de lege ruimte (niet over een ander huis; geleerd bij Tellen). */
const plekNaast = (p: Punt): Punt => ({ x: p.x + 20, y: p.y + 30 });

/* ---------- samen voordoen (2e fout; draaiboek §3 C.5 en D.3) ---------- */

/**
 * Bliepo telt zelf langs de huizen, 1 stap per keer; elk huis krijgt even het rondje en hij zegt het nummer. Bij het gat
 * komt het nummer op het bordje (nu pas het antwoord in beeld, 15.11). Dan de kleine stap van het kind: het huis met het
 * nieuwe nummer aantikken, of het goede huis naar de lege plek slepen. Vangnet: 20 s niets of 3 keer mis = Bliepo doet het.
 */
async function samenDoen(l: Lesgids, v: Vraag, losse: number[]) {
  const s = st(l);
  const g = gat(v);
  zet(l, { ...LEEG });
  await zegDoor(l, variant("samen", ZIN.samen), variant("samenBegin", ZIN.samenBegin(v)));
  const plekken = v.huizen.map((_, i) => i).filter((i) => (vooruit(v) ? i < g : i > g));
  for (const i of vooruit(v) ? plekken : plekken.reverse()) {
    zet(l, { licht: i });
    speelLesgeluid("tik");
    await zegDoor(l, ZIN.samenTel(v.huizen[i] as number));
  }
  /* Bij het gat: het nummer komt op het bordje (bij slepen blijft de plek leeg: daar komt het huis van het kind). */
  if (v.soort !== "sleep") zet(l, { huizen: ingevuld(v) });
  zet(l, { licht: g });
  speelLesgeluid("tik");
  await zegDoor(l, variant("samenGat", ZIN.samenGat(v)));
  zet(l, { licht: null });

  let zelf = false;
  if (v.soort === "sleep") {
    const k = losse.indexOf(v.goed);
    const van = losMidden(losse.length, k);
    const naar = huisMidden(v.huizen, g);
    zet(l, { sleepbaar: true });
    haak(l, { soort: "sleepSamen", goed: String(v.goed), vraag: v.id });
    zetTestAntwoord(String(v.goed));
    const hand = handKlok(l, () => ({ plek: plekNaast(van), naar: plekNaast(naar) }), () => variant("samenHand", ZIN.samenHand(v)));
    let eersteTik: (() => void) | null = null;
    const gedaan = new Promise<void>((r) => (eersteTik = r));
    void zegOpdracht(l, [variant("samenStap", ZIN.samenStap(v))], gedaan).then(() => hand.opnieuw(), () => {});
    try {
      let mis = 0;
      for (;;) {
        const t = await Promise.race([l.wachtOpVlak<{ soort: string; n: number }>("gelegd"), l.wacht(VANGNET_MS).then(() => null)]);
        (eersteTik as (() => void) | null)?.();
        if (t && t.n === v.goed) {
          log(l, "tik", { x: t.n, samen: true });
          break;
        }
        if (t === null || ++mis >= 3) {
          log(l, "vangnet", { mis });
          zelf = true;
          break;
        }
        /* Een ander huis: het glijdt terug en het handje doet het meteen voor (het antwoord staat al in beeld). */
        log(l, "tik", { x: t.n, samen: true });
        zet(l, { losTerug: ++s.terug });
        hand.nu();
      }
    } finally {
      hand.stop();
      zet(l, { sleepbaar: false });
    }
  } else {
    zet(l, { tikHuis: g });
    haak(l, { soort: "huisTik", goed: `huis-${v.goed}`, vraag: v.id });
    zetTestAntwoord(`huis-${v.goed}`);
    const hand = handKlok(l, () => ({ plek: plekNaast(huisMidden(v.huizen, g)) }), () => variant("samenHand", ZIN.samenHand(v)));
    let eersteTik: (() => void) | null = null;
    const gedaan = new Promise<void>((r) => (eersteTik = r));
    void zegOpdracht(l, [variant("samenStap", ZIN.samenStap(v))], gedaan).then(() => hand.opnieuw(), () => {});
    try {
      const t = await Promise.race([l.wachtOpVlak("huisTik"), l.wacht(VANGNET_MS).then(() => null)]);
      (eersteTik as (() => void) | null)?.();
      if (t === null) {
        log(l, "vangnet", {});
        zelf = true;
      } else log(l, "tik", { x: `huis-${v.goed}`, samen: true });
    } finally {
      hand.stop();
      zet(l, { tikHuis: null });
    }
  }
  haak(l, null);
  zetTestAntwoord(null);
  await l.wacht(DENK_MS);
  zet(l, { huizen: ingevuld(v), losse: [], goed: ++s.goed });
  speelLesgeluid("goed");
  bliepoScherm("goed");
  await zegDoor(l, zelf ? variant("samenZelf", ZIN.samenZelf(v)) : variant("samenKlaar", ZIN.samenKlaar(v)));
}

/* ---------- een vraag ---------- */

async function speelVraag(l: Lesgids, v: Vraag, i: number): Promise<Uitkomst> {
  const s = st(l);
  const opties = v.opties ? schud(v.opties) : null;
  /* Herstel 7 november (BOUWREGELS 1.23): de keuzes en de losse huizen staan elke keer op een andere plek. */
  const losse = v.losse ? schud(v.losse) : [];
  const fouten = foutenVan(v);
  /* S89: vanaf hier gaan Bliepo's zinnen over deze straat (lichtVan). */
  s.lichtV = v;
  s.lichtX = null;
  /* Een nieuw blok met grotere getallen (draaiboek §2 stap 2 en 4), nog bij de oude straat. */
  if (i > 0 && blok(v) !== blok(VRAGEN[i - 1])) await zegDoor(l, ZIN.blok[blok(v)]);
  if (i > 0) {
    void l.zeg().catch(() => {});
    toonStraat(l, v, losse);
    speelLesgeluid("verschijn");
    /* De vraag komt met het nieuwe beeld (zoals Synthesis), ±0,7 s na het einde van de vorige zin (15.27). */
    await l.wacht(150);
  } else zet(l, { losse });
  /* De zin van de oude les vóór de vraag: de eerste keer per soort; bij terugtellen elke keer (dan weet het kind dat we terug lopen). */
  /* S86 (Sara, 2 dec 2026, zoals Synthesis): bij het vraagteken en de lege plek staan de aanloopzin en de vraag samen op 1
     scherm. Was: "Kijk, op 1 bordje staat een vraagteken." als eigen stuk met de pijl, daarna de vraag. Bij terugtellen
     blijft de aanloopzin apart: daarna loopt Bliepo eerst hardop terug langs de huizen. */
  const aanloop = ZIN.aanloop(v).length && (v.soort === "terug" || !s.gezien.has(v.soort)) ? variant("aanloop", ZIN.aanloop(v)) : "";
  if (aanloop && v.soort === "terug") await zegDoor(l, aanloop);
  s.gezien.add(v.soort);
  /* Terugtellen: Bliepo loopt eerst terug langs de huizen (de reeks van de oude les). */
  if (v.soort === "terug") await loopTerug(l, v);

  let zinnen = aanloop && v.soort !== "terug" ? [aanloop, ...ZIN.vraag(v)] : ZIN.vraag(v);
  let eerder: Fout | null = null;
  let eersteX: number | null = null;
  for (let poging = 1 as 1 | 2; poging <= 2; poging++) {
    let x: number;
    if (opties) {
      zetTestAntwoord(String(v.goed));
      haak(l, { soort: "kies", opties: opties.map(String), goed: String(v.goed), poging, vraag: v.id }, poging === 1);
      x = await kiesAntwoord(l, opties.map(String), zinnen);
    } else if (v.losse) {
      zetTestAntwoord(String(v.goed));
      haak(l, { soort: "sleep", goed: String(v.goed), fout: losse.filter((n) => n !== v.goed).map(String), poging, vraag: v.id }, poging === 1);
      x = await sleepAntwoord(l, v, zinnen);
    } else {
      zetTestAntwoord(v.goed);
      haak(l, { soort: "typ", goed: String(v.goed), fout: Object.keys(fouten), poging, vraag: v.id }, poging === 1);
      x = await typAntwoord(l, v, zinnen);
    }
    haak(l, null);
    s.lichtX = x;
    await l.wacht(DENK_MS);
    if (x === v.goed) {
      zet(l, { ...LEEG, huizen: ingevuld(v), losse: [], goed: ++s.goed });
      speelLesgeluid("goed");
      bliepoScherm("goed");
      const zz = poging === 1 ? lofZinnen(l, v, i === 0) : [bevestig(l)];
      log(l, "reactie", { soort: poging === 1 ? "goed" : "goed-na-fout", vraag: v.id, zin: zz.join(" ") });
      await zegDoor(l, ...zz);
      return noteer(l, v.id, poging === 1 ? "goed" : "naFout");
    }
    /* Geen fout-geluidje en geen rood op de keuze; alleen Bliepo's scherm kleurt rood (BOUWREGELS 5.3). */
    bliepoScherm("fout");
    s.opRij = 0;
    const f = fouten[String(x)] ?? huisFout(x, v);
    legDenkfoutVast(l, { vraag: v.id, antwoord: String(x), denkfout: f.code, poging });
    /* Hetzelfde antwoord 2 keer: "Je koos weer …" (of "weer" van de denkfout); nooit 2 keer dezelfde eerste zin. */
    const fz = foutZinnen(l, f, v, poging, eerder, x, x === eersteX).filter(Boolean);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x, denkfout: f.code, zin: fz.join(" ") });
    /* Het invulvak gaat leeg weg, een gesleept huis glijdt terug (geen schudden, geen rood). */
    zet(l, { typ: null, ...(v.losse ? { losTerug: ++s.terug } : {}) });
    if (poging === 1) {
      /* 1e fout: het rondje om het buurhuis als de hint dat huis noemt (7.8; nooit om het antwoord, 15.17). S89 (2 dec
         2026): alleen tijdens de hintzin zelf (zegDoor/lichtVan); was: het hele stuk, ook bij "Dat huis past hier niet". */
      await zegDoor(l, ...fz);
      zet(l, { licht: null });
      /* De vraag in andere woorden, zonder een getal dat Bliepo net al noemde. */
      zinnen = [opnieuwZin(variant, v, fz)];
      eerder = f;
      eersteX = x;
      continue;
    }
    /* 2e fout (15.11): uitleg, dan samen tellen; het kind doet de laatste stap. "Kom, we tellen samen." staat in het
       volgende stuk, zodat een stuk nooit meer dan 2 zinnen heeft (het vaste tekstvak, 15.30). */
    await zegDoor(l, ...fz);
    await samenDoen(l, v, losse);
    return noteer(l, v.id, "samen");
  }
  return noteer(l, v.id, "samen");
}

/* ---------- de les ---------- */

const gouden: Lesdraaiboek = {
  id: "squla-huisnummers-gouden",
  titel: "Huisnummers: wat komt erna?",
  /* Begint met "Squla": dan kleurt het lesscherm de getallen in Bliepo's tekst (data-squla; geleerd bij Tellen). */
  synthesis: "Squla groep 3 · Tellen · Telrij · gouden les (nieuwe versie van squla-huisnummers) · verloop draaiboek Huisnummers (Counting On)",
  indeling: "synthesis",
  browserstem: true,
  /* BOUWREGELS 15.27: zinnen van 1 stuk onder elkaar, pijl rechts als snelkoppeling, een tik stopt de stem. */
  pijlZoalsSynthesis: true,
  /* Bliepo praat zijn zinnen helemaal uit (15.27 punt 5; lib/stem.ts heelUitpraten). */
  stemHeelUitpraten: true,
  /* Elk woord licht op als Bliepo het zegt, ook met de browserstem (BOUWREGELS 3.7, 10 nov 2026; lib/stem.ts woordenMee). */
  woordenMeeMetStem: true,
  /* De oude kaart (KaartHuisnummers) gebruikt deze les niet meer sinds het nieuwe eindscherm (27 nov 2026). */
  kaarttekening: KaartHuisnummers,
  nacht: true,
  eindscherm: true,
  eindLeerzin: "Je kunt nu verder en terug tellen tot 50.",
  eindPlaatje: "/squla/huizen-2d/house1.png",
  eindOnderwerp: "Huizen tellen",
  eindKaartZin: EIND_TIK_KAART,
  async speel(l) {
    STAAT.delete(l);
    l.voortgang?.(0);
    log(l, "start");
    if (l.snelEinde) return snelNaarEinde(l);
    /* Stap 1. Openen: de straat van vraag 1 staat er; Bliepo groet en zegt in hetzelfde stuk wat we gaan doen. */
    l.vlak<HNProps>(HuisnummersGoudenVlak, { huizen: VRAGEN[0].huizen, beeld: VRAGEN[0].id, losse: [] });
    await l.wacht(600);
    st(l).naamKeer = 1;
    st(l).naamVraag = 0;
    /* Verdergaan (15.53): "welkom terug" in plaats van de groet. Opnieuw doen: eerst zeggen dat het kind de les al deed. */
    if (l.hervat) await zegDoor(l, l.openingsZin ?? NAAM_GROET);
    /* Opnieuw doen na de beste kleur (15.60, zoals Synthesis): eerst de groet, dan "Dit ken je al", geen uitlegdeel. */
    else if (l.zonderUitleg) await zegDoor(l, NAAM_GROET, l.openingsZin ?? "");
    else await zegDoor(l, ...(l.openingsZin ? [l.openingsZin] : []), NAAM_GROET, variant("begin", ZIN.begin));

    /* De 17 vragen van squla-huisnummers. */
    for (const [i, v] of VRAGEN.entries()) {
      /* Verdergaan: al gemaakt vóór het weggaan? Overslaan; de aanloopzin van die soort is dan al gezegd. */
      if (klaarAl(l, v.id)) {
        st(l).gezien.add(v.soort);
        continue;
      }
      st(l).laatste = i === VRAGEN.length - 1;
      await speelVraag(l, v, i);
    }

    /* Stap 10. Einde: het nieuwe eindscherm (27 nov 2026). Was: slotzin (ZIN.slot), de kaart (KaartHuisnummers), een eindzin
       (EINDE / EINDE_VEEL_FOUTEN) met "Tik op de kaart." (ZIN.kaartTik) en het afscheid (afscheidNa). */
    zet(l, { ...LEEG, huizen: null, beeld: "einde", losse: [] });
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
  l.vlak<HNProps>(HuisnummersGoudenVlak, { huizen: VRAGEN[0].huizen, beeld: VRAGEN[0].id, losse: [] });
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

export const LESSEN_SQULA_HUISNUMMERS_GOUDEN: Lesdraaiboek[] = [gouden];
