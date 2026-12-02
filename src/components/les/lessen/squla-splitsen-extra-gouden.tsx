/**
 * DE EXTRA LES SPLITSEN (12 november 2026; besluit Sara 21.7; BOUWREGELS hoofdstuk 15; LESRECEPT.md).
 *
 *   squla-splits-splitsen1-1-gouden-extra — een APARTE les naast de gouden les squla-splits-splitsen1-1-gouden. De gouden
 *   les verandert niet. Dit zijn de Synthesis-opdrachten uit het draaiboek Splitsen (Part Part Whole) die niet in de
 *   Squla-les zitten: de splitsmachine met het totaal boven en 2 delen onder (een min en een plus bij elk deel), de
 *   somvraag "welke som heb je gemaakt?", het lijstje met gevonden sommen, een andere manier voor 5, een nieuw totaal,
 *   "zoek 2 delen die samen 7 maken", "nog een manier", en kiezen tussen 8 en 10 (SYNTHESIS-ANALYSE/DRAAIBOEKEN-NIEUW/splitsen.md,
 *   stap 7 t/m 16; getallen 5, 7, 8 en 10). Einde: het nieuwe eindscherm (27 nov 2026, EINDSCHERM-INBOUW.md).
 *
 * Niet gebouwd (de stof past niet bij Squla of is Engels; draaiboek §10): de woorden "samenstellen" en "ontleden", de piano,
 * "weet je nog hoe dat heet?" en de tegel van 5. Het getal 12 uit "Larger" is 10 geworden: Squla splitsen gaat tot 10.
 *
 * Laag 1 (Bliepo): 2 pogingen (15.11): 1e fout = eerste zin (de denkfout) en een hint uit de fouttabel, daarna nog 1 keer;
 * 2e fout = uitleg en samen voordoen, de les gaat door. Het hulphandje komt vanzelf na ± 6 s stilte bij een opdracht (15.19),
 * niet bij een keuzevraag. Rood scherm 1,5 s, groen 1 s, geen fout-geluidje. Heel snel antwoorden: Bliepo zegt niets
 * (draaiboek §3 B.7, F.8). Bliepo praat door (15.27); de pijl staat rechts.
 *
 * Elke fout wordt met zijn denkfout vastgelegd en elke vraag met zijn uitkomst (goed in 1 keer, goed na een fout, samen
 * gedaan) in de tabel les_uitkomsten (bewaarUitkomst; alleen als er een kind gekozen is); mislukt dat, dan gaat de les door.
 */

import type { Lesdraaiboek, Lesgids } from "../soort";
import { KaartSplitsenExtra, SplitsExtraVlak, type Knop, type Kop, type Som, type SplitsExtraProps, type Wijs } from "../vlakken/squla-splitsen-extra-vlak";
import { speelLesgeluid } from "@/lib/lesgeluiden";
import { zetTestAntwoord } from "./squla-hulp";
import { percentageGoed } from "@/lib/les-kleuren";
import { EIND_TIK_KAART, eindzin } from "../eindzinnen";
import { zegSamenMetLicht } from "./squla-zeg-samen";
import { DOOR_NA_MS, maakBasis, schud, type Fout, type FoutLicht, type Uitkomst } from "./squla-extra-basis";
import { zegPerLicht } from "./licht-per-zin";
import { deeltStuk, maakKiezer } from "./nooit-dubbel";
import {
  AANMOEDIG_TIKKEN,
  KEUZE_GELIJK,
  KEUZE_GROTER,
  NAAM_GROET,
  NIEUWKEUZES,
  SOMKEUZES,
  SPLITSREACTIE,
  SPLITSREACTIE_ROBOT,
  TOTAAL5,
  TOTAAL7,
  TUSSENKEUZES,
  ZIN,
  foutenNieuw,
  foutenSom,
  foutenTotaal,
  splitsFout,
  tussenFout,
  A,
  B_DEEL,
  type FoutV,
} from "./squla-splitsen-extra-zinnen";

const LES_ID = "squla-splits-splitsen1-1-gouden-extra";
const B = maakBasis(LES_ID);
const VANGNET_MS = 20000;
const DENK_MS = 200;
const ALLE_KNOPPEN: Knop[] = ["min0", "plus0", "min1", "plus1"];
const zet = (l: Lesgids, p: Partial<SplitsExtraProps>) => l.pasVlakAan<SplitsExtraProps>(p);
const robotGehad = new WeakSet<Lesgids>();

/**
 * NOOIT 2 KEER HETZELFDE (Sara, 18 november 2026; zelfde aanpak als de proefles Tellen): alle zinnen in varianten kiest de
 * les met de gedeelde kiezer (nooit-dubbel.ts). Nooit dezelfde zin 2 keer achter elkaar, ook niet over vragen heen;
 * "Je koos 3." en "Je koos 2." tellen als dezelfde zin.
 */
const KIEZER = maakKiezer();
const variant = (sleutel: string, zinnen: readonly string[], mag?: (z: string) => boolean) => KIEZER.kies(sleutel, zinnen, mag);
const aanmoedig = () => variant("aanmoedigTikken", AANMOEDIG_TIKKEN);

/**
 * Kiest per fout de zinnen uit de varianten van de fouttabel, precies de zinnen die Bliepo gaat zeggen (zelfde regels als
 * squla-extra-basis: 1e keer eerste zin + hint; 2e keer eerste zin + uitleg, of "weer" bij dezelfde denkfout of
 * hetzelfde antwoord). Eén kiezer per vraag: hij onthoudt de 1e fout. (Zelfde functie als in de extra les Tellen.)
 */
function foutKiezer() {
  let eerder: { x: string; f: Fout } | null = null;
  return (x: string, f: FoutV): Fout => {
    const v = f.v;
    if (!v) {
      eerder ??= { x, f };
      return f;
    }
    if (!eerder) {
      const eerste = v.eerste.length ? variant("eerste", v.eerste) : f.eerste;
      const uit = { ...f, eerste, hint: variant("hint", v.hint, (z) => !deeltStuk(eerste, z)) };
      eerder = { x, f: uit };
      return uit;
    }
    const zelfde = eerder.f.soort === f.soort && !eerder.f.noot && f.code !== "onduidelijk";
    if (v.weerEerste.length && (zelfde || x === eerder.x)) {
      const weer = variant("weer", v.weerEerste);
      return { ...f, weer: [weer, ...(v.weerUitleg.length ? [variant("uitleg", v.weerUitleg, (z) => !deeltStuk(weer, z))] : [])] };
    }
    const vorige = eerder.f.eerste;
    const eersten = v.eerste.filter((z) => z !== vorige);
    const eerste = variant("eerste", eersten.length ? eersten : v.eerste);
    return { ...f, eerste, uitleg: variant("uitleg", v.uitleg, (z) => !deeltStuk(eerste, z)) };
  };
}

type Paar = [number, number];
/** `gekozen` (S89): het deel dat het kind koos bij "Wat staat er in het totaal?" (daar wijst "1 van de delen" naar). */
type Stand = { delen: [number, number]; lijst: Som[]; gekozen?: Wijs };
const stand = new WeakMap<Lesgids, Stand>();
const S = (l: Lesgids): Stand => {
  let x = stand.get(l);
  if (!x) stand.set(l, (x = { delen: [0, 0], lijst: [] }));
  return x;
};
const zetDelen = (l: Lesgids) => zet(l, { delen: [...S(l).delen] as [number, number] });
const zelfde = (p: Paar, a: number, b: number) => p[0] === a && p[1] === b;

/**
 * Waar gaat deze zin over? Die cirkel(s) lichten op zolang hij in beeld staat.
 * S89 (Sara, 2 dec 2026): ook "1 van de delen" / "een deel" (het deel dat het kind koos), "een deel is leeg" (het lege
 * deel), "Welke 2 delen staan er onderaan?", "allebei de delen" en "het andere deel". Met `s` erbij weet de les welk deel.
 */
function wijsVan(zin: string, s?: Stand): Wijs {
  const t = zin.replace(/\{([^}:]+):[a-zA-Z]+\}/g, "$1");
  if (s && /\b(leeg|nog geen stippen|zonder stippen)\b/i.test(t) && !/allebei|elk deel/i.test(t)) {
    const i = s.delen.indexOf(0);
    if (i >= 0 && s.delen[1 - i] > 0) return i === 0 ? "deel0" : "deel1";
  }
  if (s?.gekozen && /\b(1|een) (van (de|je) delen|deel)\b/i.test(t) && !/allebei|elk deel|2 delen/i.test(t)) return s.gekozen;
  if (/delen onderaan|Onderaan staan|De delen zijn|2 delen samen|bij de 2 delen|\b2 delen\b|\bonderaan\b|allebei de delen|elk deel|de delen andersom/i.test(t)) return "delen";
  if (/bovenaan|het totaal|Dat is het totaal/i.test(t)) return "totaal";
  if (/deel links|links sta|in het deel links/i.test(t)) return "deel0";
  if (/andere deel/i.test(t)) return "deel1";
  return null;
}
/** S89: zinnen die iets anders aanwijzen elk apart (het licht zet l.zeg zelf, zie speel), zinnen met hetzelfde samen. */
const zegWijs = (l: Lesgids, ...zinnen: string[]) => zegPerLicht(zinnen, (z) => wijsVan(z, S(l)), () => {}, (...z) => B.zegDoor(l, ...z));
/** Voor de keuzevragen (de hint en de zinnen na een fout). De 2e zin van een hint zet het licht zelf (niet via l.zeg). */
const keuzeLicht = (l: Lesgids): FoutLicht => ({ van: (_x, z) => wijsVan(z, S(l)), zet: (w) => zet(l, { wijs: (w as Wijs) ?? null }) });

/**
 * 2 zinnen samen op 1 scherm (S86, Sara 2 dec 2026), met het licht per zin (15.67): Bliepo zegt zin 1 (die cirkel licht
 * op); zin 1 blijft staan en zin 2 komt eronder (dan licht wat zin 2 noemt). Pijl erbij als snelkoppeling, zoals zegDoor.
 */
async function zegSamenPerZin(l: Lesgids, a: string, b: string): Promise<boolean> {
  /* l.zeg zet zelf het licht bij zin 1 (zie speel); bij zin 2 zet de licht-functie het. */
  return zegSamenMetLicht(l, [a, b], {
    zeg: (g, ...z) => g.zeg(...z),
    zegDoor: B.zegDoor,
    log: B.log,
    doorNaMs: DOOR_NA_MS,
    licht: (z, i) => {
      if (z === null) zet(l, { wijs: null });
      else if (i > 0) zet(l, { wijs: wijsVan(z) });
    },
  });
}

/* ---------- stap 7: de machine stap voor stap (doe-stappen zonder goed of fout) ---------- */

async function tikTot(l: Lesgids, o: { id: string; deel: 0 | 1; d: 1 | -1; doel: number; knop: Knop; zin: string; hand: string }) {
  const s = S(l);
  const test = `${o.d > 0 ? "plus" : "min"}-${o.deel}`;
  zet(l, { actief: [o.knop], ring: o.knop, hand: null });
  zetTestAntwoord(test);
  B.haak(l, { soort: "tel", goed: test, vraag: o.id });
  const hk = B.handKlok(l, { aan: () => zet(l, { hand: o.knop }), uit: () => zet(l, { hand: null }), zin: `${aanmoedig()} ${o.hand}` });
  void B.zegOpdracht(l, o.zin).catch(() => {});
  hk.opnieuw();
  let sinds = Date.now();
  try {
    while (s.delen[o.deel] !== o.doel) {
      const rest = Math.max(500, VANGNET_MS - (Date.now() - sinds));
      const t = await Promise.race([l.wachtOpVlak<{ soort: string; deel: number; d: number }>("knop"), l.wacht(rest).then(() => null)]);
      if (t === null) {
        /* Vangnet: 20 s geen tik; Bliepo doet de rest zelf (de les loopt nooit vast). */
        B.log(l, "vangnet", { id: o.id });
        while (s.delen[o.deel] !== o.doel) {
          s.delen[o.deel] += o.d;
          zetDelen(l);
          speelLesgeluid("tik");
          await l.wacht(450);
        }
        break;
      }
      if (t.deel !== o.deel || t.d !== o.d) continue;
      B.log(l, "tik", { x: test });
      s.delen[o.deel] += o.d;
      zetDelen(l);
      speelLesgeluid("tik");
      sinds = Date.now();
      hk.opnieuw();
    }
  } finally {
    hk.stop();
    zet(l, { actief: [], ring: null, hand: null });
    B.haak(l, null);
    zetTestAntwoord(null);
  }
  await l.wacht(DENK_MS);
}

/** Bliepo telt de stippen van het totaal, een voor een (nummers 1 t/m n). */
async function telTotaal(l: Lesgids, n: number) {
  for (let i = 1; i <= n; i++) {
    zet(l, { telTotaal: i, ring: "totaal" });
    await l.wacht(420);
  }
  await l.wacht(300);
}

/** Lof + de zin met het aantal: de lofzin en de reactie beginnen niet allebei met hetzelfde woord, de robotzin hooguit 1 keer. */
function reactie(l: Lesgids, a: number, b: number, t: number, lofZin: string): string {
  const r = SPLITSREACTIE(a, b, t);
  const woord = (z: string) => z.split(/[\s,:!.]/)[0].toLowerCase();
  const zonder = r.zinnen.map((_, i) => i).filter((i) => woord(r.zinnen[i]) === woord(lofZin));
  if (robotGehad.has(l)) zonder.push(SPLITSREACTIE_ROBOT);
  /* De gedeelde kiezer onthoudt de vorige reactie over alle vragen heen (B.kies deed dat alleen binnen 1 vraag). */
  const mag = r.zinnen.filter((_, i) => !zonder.includes(i));
  const z = variant("reactie", mag.length ? mag : r.zinnen);
  if (z === r.zinnen[SPLITSREACTIE_ROBOT]) robotGehad.add(l);
  return z;
}

/* ---------- stap 7 en 11: "wat staat er in het totaal?" en "welk getal is het?" ---------- */

async function totaalVraag(l: Lesgids) {
  zet(l, { totaal: null, ring: null, actief: [] });
  const kiesFout = foutKiezer();
  return B.keuzeVraag(l, {
    id: "totaal-5",
    opties: schud(["3", "2", "5"]),
    goed: "5",
    zinnen: [ZIN.vraagTotaal],
    eerste: true,
    fout: (x) => kiesFout(x, foutenTotaal()[x]),
    licht: keuzeLicht(l),
    bijGoed: async (poging, lofZin) => {
      S(l).gekozen = null;
      zet(l, { goed: B.st(l).goed });
      /* S89: de rand om het totaal alleen bij "Het totaal is 5, en het staat altijd in de cirkel bovenaan." (was: ook al
         tijdens de lofzin, en ook bij alleen "Goed zo!" na een fout). */
      if (poging === 1) await zegPerLicht([lofZin, ZIN.totaalGoed], (z) => (wijsVan(z) === "totaal" ? "totaal" : null), (w) => zet(l, { ring: w as "totaal" | null }), (...z) => B.zegDoor(l, ...z));
      else await B.zegDoor(l, lofZin);
      zet(l, { ring: null });
    },
    bijFout: (x) => {
      /* S89: "Je koos 3. Dat is 1 van de delen.": dat deel licht op. */
      const i = S(l).delen.indexOf(Number(x));
      S(l).gekozen = i === 0 ? "deel0" : i === 1 ? "deel1" : null;
      zet(l, { fout: B.st(l).fout });
    },
    samen: async () => {
      S(l).gekozen = null;
      await telTotaal(l, TOTAAL5);
      await B.zegDoor(l, ZIN.totaalTel(TOTAAL5));
      zet(l, { telTotaal: 0, ring: null });
    },
  });
}

async function nieuwTotaalVraag(l: Lesgids) {
  const s = S(l);
  s.delen = [0, 0];
  s.lijst = [];
  void l.zeg().catch(() => {});
  zet(l, { id: "nieuw7", delen: [0, 0], totaal: TOTAAL7, ring: null, actief: [], kop: null, lijst: [], hand: null, telTotaal: 0 });
  l.opdracht?.(null);
  speelLesgeluid("verschijn");
  await l.wacht(150);
  const kiesFout = foutKiezer();
  return B.keuzeVraag(l, {
    id: "nieuw-totaal-7",
    opties: schud(NIEUWKEUZES),
    goed: String(TOTAAL7),
    zinnen: ZIN.nieuwTotaal,
    fout: (x) => kiesFout(x, foutenNieuw()[x]),
    licht: keuzeLicht(l),
    bijGoed: async (poging, lofZin) => {
      zet(l, { goed: B.st(l).goed });
      if (poging === 1) await B.zegDoor(l, lofZin, ZIN.nieuwGoed);
      else await B.zegDoor(l, lofZin);
    },
    bijFout: () => zet(l, { fout: B.st(l).fout }),
    samen: async () => {
      await telTotaal(l, TOTAAL7);
      await B.zegDoor(l, ZIN.nieuwTel);
      zet(l, { telTotaal: 0, ring: null });
    },
  });
}

/* ---------- stap 9: welke som heb je gemaakt? (met de tussenvraag na een fout) ---------- */

async function somVraag(l: Lesgids) {
  const s = S(l);
  const goed: Som = { a: A, b: B_DEEL, t: TOTAAL5 };
  const voegToe = () => {
    s.lijst = [...s.lijst, goed];
    zet(l, { lijst: s.lijst });
  };
  const kiesFout = foutKiezer();
  return B.keuzeVraag(l, {
    id: "som-3-2-5",
    opties: schud(SOMKEUZES),
    goed: SOMKEUZES[0],
    zinnen: ZIN.vraagSom,
    fout: (x) => kiesFout(x, foutenSom()[x]),
    licht: keuzeLicht(l),
    bijGoed: async (poging, lofZin) => {
      voegToe();
      zet(l, { goed: B.st(l).goed });
      if (poging === 1) await B.zegDoor(l, lofZin, ZIN.somGoed);
      else await B.zegDoor(l, lofZin);
    },
    bijFout: () => zet(l, { fout: B.st(l).fout }),
    samen: async () => {
      /* Draaiboek §3 C.2: de tussenvraag "en wat is 3 + 2?". 1 poging; daarna zegt Bliepo het (samen voordoen). */
      const opties = schud(TUSSENKEUZES);
      zetTestAntwoord("5");
      B.haak(l, { soort: "kies", opties, goed: "5", poging: 1, vraag: "tussen-3-2", fout: ["4", "32"] });
      const x = await B.vraagMetKnoppen(l, opties, [ZIN.tussen]);
      B.haak(l, null);
      await l.wacht(DENK_MS);
      voegToe();
      if (x === "5") {
        B.goedMoment(l);
        zet(l, { goed: B.st(l).goed });
        await B.zegDoor(l, ZIN.tussenGoed);
        return;
      }
      B.foutMoment(l);
      zet(l, { fout: B.st(l).fout });
      const f = tussenFout(x);
      B.legDenkfoutVast(l, { vraag: "som-3-2-5", antwoord: x, denkfout: f.code, poging: 2 });
      B.log(l, "reactie", { soort: "tussen-fout", x, denkfout: f.code, zin: f.uitleg });
      await B.zegDoor(l, f.uitleg);
    },
  });
}

/* ---------- stap 10, 12, 14, 15: een splitsopdracht (de delen zoeken met de plus en de min) ---------- */

type Opdracht = {
  id: string;
  /** Het totaal dat het kind moet maken. */
  T: number;
  /** Het totaal staat vast in de bovenste cirkel (anders groeit het mee). */
  vast: boolean;
  kop: Kop | null;
  opdracht: string;
  hand: string;
  /** Met het vinkje (anders vanzelf nagekeken zodra het klopt, na 0,7 s rust). */
  vinkje: boolean;
  /** Een omgedraaide som telt goed (bij 5) of niet (bij 7). */
  ruil: "goed" | "niet";
  gehad: Paar[];
  /** Wat Bliepo zegt bij goed (de les zet er de lofzin voor); leeg = de standaardreactie. */
  goedZinnen?: (lofZin: string, a: number, b: number, poging: 1 | 2) => string[];
  /** Het kind moet tikken (niet kiezen): na een "al gevonden" blijft dezelfde opdracht staan. */
  eerste?: boolean;
};

/** Het eerste paar dat nog niet gehad is (voor de test en voor het samen voordoen). */
function nieuwPaar(T: number, gehad: Paar[]): Paar {
  for (let k = 1; k < T; k++) if (!gehad.some((p) => (p[0] === k && p[1] === T - k) || (p[0] === T - k && p[1] === k))) return [k, T - k];
  return [1, T - 1];
}

async function splitsOpdracht(l: Lesgids, o: Opdracht): Promise<{ uitkomst: Uitkomst; paar: Paar }> {
  const s = S(l);
  const st = B.st(l);
  st.vraag++;
  s.delen = [0, 0];
  zet(l, { id: o.id, delen: [0, 0], totaal: o.vast ? o.T : null, actief: ALLE_KNOPPEN, kop: null, ring: null, hand: null, lijst: s.lijst, telTotaal: 0 });
  /* 29 nov 2026 (Sara): de opdracht staat niet meer bovenaan in het vlak, alleen rechtsboven bij Bliepo. */
  l.opdracht?.(null);
  await l.wacht(150);
  let eerder: Fout | null = null;
  let eersteX = "";
  const kiesFout = foutKiezer();
  let zin: Promise<void> = B.zegOpdracht(l, o.opdracht);
  const testStap = () => {
    const doel = nieuwPaar(o.T, o.gehad);
    if (s.delen[0] < doel[0]) return "plus-0";
    if (s.delen[0] > doel[0]) return "min-0";
    if (s.delen[1] < doel[1]) return "plus-1";
    if (s.delen[1] > doel[1]) return "min-1";
    return null;
  };
  let poging: 1 | 2 = 1;
  for (;;) {
    const hk = B.handKlok(l, { aan: () => zet(l, { hand: s.delen[0] <= s.delen[1] ? "plus0" : "plus1" }), uit: () => zet(l, { hand: null }), zin: poging === 1 && !s.lijst.length ? `${aanmoedig()} ${o.hand}` : null });
    zet(l, { actief: ALLE_KNOPPEN });
    hk.opnieuw();
    B.haak(l, { soort: o.vinkje ? "maak" : "auto", poging, vraag: o.id });
    try {
      for (;;) {
        zetTestAntwoord(testStap());
        const auto = !o.vinkje && s.delen[0] + s.delen[1] === o.T && s.delen[0] > 0 && s.delen[1] > 0;
        const volgend = l.wachtOpVlak<{ soort: string; deel: number; d: number }>("knop");
        const klaar = o.vinkje ? l.knoppen(["controleer"]).then(() => null) : auto ? l.wacht(700).then(() => null) : new Promise<null>(() => {});
        const r = await Promise.race([klaar, volgend]);
        if (r === null) break;
        s.delen[r.deel] = Math.max(0, Math.min(10, s.delen[r.deel] + r.d));
        B.log(l, "tik", { x: `${r.d > 0 ? "plus" : "min"}-${r.deel}` });
        zetDelen(l);
        speelLesgeluid("tik");
        hk.opnieuw();
      }
    } finally {
      hk.stop();
      zetTestAntwoord(null);
      B.haak(l, null);
    }
    void zin.catch(() => {});
    await l.wacht(DENK_MS);
    const [a, b] = s.delen;
    const klopt = a + b === o.T && a > 0 && b > 0;
    if (klopt) {
      const exact = o.gehad.some((p) => zelfde(p, a, b));
      const omgedraaid = !exact && o.gehad.some((p) => zelfde(p, b, a));
      if (exact || (omgedraaid && o.ruil === "niet")) {
        /* Al gevonden of omgedraaid (bij 7): telt niet als fout (draaiboek §3 F.4 en F.5). Het kind probeert opnieuw. */
        zet(l, { actief: [] });
        await B.zegDoor(l, exact ? variant("alGevonden", ZIN.alGevonden(a, b, o.T)) : variant("omgedraaid", ZIN.omgedraaid));
        s.delen = [0, 0];
        zet(l, { delen: [0, 0] });
        zin = Promise.resolve();
        continue;
      }
      B.goedMoment(l);
      zet(l, { actief: [], goed: st.goed });
      s.lijst = [...s.lijst, { a, b, t: o.T }];
      zet(l, { lijst: s.lijst });
      o.gehad.push([a, b]);
      const lofZin = poging === 1 ? B.lof(l, !!o.eerste) : B.bevestig(l);
      const zinnen = o.goedZinnen ? o.goedZinnen(lofZin, a, b, poging) : poging === 1 ? [lofZin, reactie(l, a, b, o.T, lofZin)] : [lofZin];
      await zegWijs(l, ...(omgedraaid && o.ruil === "goed" ? [lofZin, ZIN.omgedraaid5] : zinnen));
      return { uitkomst: B.noteer(l, o.id, poging === 1 ? "goed" : "naFout"), paar: [a, b] };
    }
    B.foutMoment(l);
    zet(l, { actief: [], fout: st.fout });
    const sleutel = `${a}+${b}`;
    const f = kiesFout(sleutel, splitsFout(a, b, o.T, st.vraag));
    B.legDenkfoutVast(l, { vraag: o.id, antwoord: sleutel, denkfout: f.code, poging });
    const fz = B.foutZinnen(l, f, poging, eerder).filter(Boolean);
    if (poging === 2 && sleutel === eersteX && fz[0] === f.eerste && f.weer.length) fz.splice(0, fz.length, ...f.weer);
    B.log(l, "reactie", { soort: `fout${poging}`, vraag: o.id, x: sleutel, denkfout: f.code, zin: fz.join(" ") });
    if (poging === 1) {
      /* 1e fout: de eerste zin (vanzelf door), dan de hint terwijl het kind weer mag tikken. De delen blijven staan. */
      await zegWijs(l, fz[0]);
      zin = B.zegOpdracht(l, fz.slice(1).join(" "));
      eerder = f;
      eersteX = sleutel;
      poging = 2;
      continue;
    }
    /* 2e fout: uitleg en samen voordoen (draaiboek §3 F.6): Bliepo zet het linkerdeel, het kind zoekt het andere deel. */
    await zegWijs(l, ...fz);
    const [k, rest] = nieuwPaar(o.T, o.gehad);
    s.delen = [k, 0];
    zet(l, { delen: [k, 0], actief: ["plus1", "min1"], ring: "plus1", hand: null });
    zetTestAntwoord("plus-1");
    B.haak(l, { soort: "tel", goed: "plus-1", vraag: o.id });
    const finishSamen = async (zelf: boolean) => {
      await l.wacht(DENK_MS);
      s.lijst = [...s.lijst, { a: k, b: rest, t: o.T }];
      zet(l, { lijst: s.lijst });
      o.gehad.push([k, rest]);
      /* 15.40 (F20): ook na samen doen het groene scherm en het geluid (goed-na-hulp). */
      B.goedMoment(l);
      await B.zegDoor(l, zelf ? variant("samenZelf", ZIN.samenZelf(k, o.T)) : variant("samenKlaar", ZIN.samenKlaar(k, o.T)));
    };
    const hk2 = B.handKlok(l, { aan: () => zet(l, { hand: "plus1" }), uit: () => zet(l, { hand: null }), zin: `${aanmoedig()} ${variant("tikPlus", ZIN.tikPlus)}` });
    void B.zegOpdracht(l, variant("samenZet", ZIN.samenZet(k))).catch(() => {});
    hk2.opnieuw();
    let sinds = Date.now();
    try {
      while (s.delen[1] !== rest) {
        const wacht = Math.max(500, VANGNET_MS - (Date.now() - sinds));
        const t = await Promise.race([l.wachtOpVlak<{ soort: string; deel: number; d: number }>("knop"), l.wacht(wacht).then(() => null)]);
        if (t === null) {
          B.log(l, "vangnet", { id: o.id });
          while (s.delen[1] < rest) {
            s.delen[1]++;
            zetDelen(l);
            speelLesgeluid("tik");
            await l.wacht(450);
          }
          await finishSamen(true);
          return { uitkomst: B.noteer(l, o.id, "samen"), paar: [k, rest] };
        }
        if (t.deel !== 1) continue;
        s.delen[1] = Math.max(0, Math.min(10, s.delen[1] + t.d));
        zetDelen(l);
        speelLesgeluid("tik");
        sinds = Date.now();
        hk2.opnieuw();
      }
    } finally {
      hk2.stop();
      zet(l, { actief: [], ring: null, hand: null });
      B.haak(l, null);
      zetTestAntwoord(null);
    }
    await finishSamen(false);
    return { uitkomst: B.noteer(l, o.id, "samen"), paar: [k, rest] };

  }
}
/* ---------- stap 15: kiezen (geen goed of fout) ---------- */

async function keuzeGetal(l: Lesgids): Promise<number> {
  const s = S(l);
  s.lijst = [];
  void l.zeg().catch(() => {});
  zet(l, { id: "keuze", delen: [0, 0], totaal: null, ring: null, actief: [], kop: null, lijst: [], hand: null, telTotaal: 0 });
  l.opdracht?.(null);
  await l.wacht(150);
  const opties = schud([ZIN.keuzeGelijk, ZIN.keuzeGroter]);
  zetTestAntwoord(ZIN.keuzeGelijk);
  B.st(l).vraag++;
  B.haak(l, { soort: "kies", opties, goed: ZIN.keuzeGelijk, poging: 1, vraag: "keuze-getal", fout: [] });
  const x = await B.vraagMetKnoppen(l, opties, ZIN.keuzeVraag);
  B.haak(l, null);
  zetTestAntwoord(null);
  await l.wacht(DENK_MS);
  return x === ZIN.keuzeGroter ? KEUZE_GROTER : KEUZE_GELIJK;
}

/* ---------- de les ---------- */

const gouden: Lesdraaiboek = {
  id: "squla-splits-splitsen1-1-gouden-extra",
  titel: "Splitsen, extra",
  /* Begint met "Squla": dan kleurt het lesscherm de getallen in Bliepo's tekst (data-squla). */
  synthesis: "Squla groep 3 · Splitsen · Splitsen tot 10 · level 1 · gouden les, extra (Synthesis-opdrachten uit het draaiboek Splitsen die niet in de Squla-les zitten: de splitsmachine, welke som heb je gemaakt, zoek 2 delen)",
  indeling: "synthesis",
  browserstem: true,
  nacht: true,
  pijlZoalsSynthesis: true,
  opdrachtInVlak: true,
  stemHeelUitpraten: true,
  woordenMeeMetStem: true,
  /* De oude kaart (KaartSplitsenExtra) gebruikt deze les niet meer sinds het nieuwe eindscherm (27 nov 2026). */
  kaarttekening: KaartSplitsenExtra,
  eindscherm: true,
  eindLeerzin: "Je kunt nu getallen tot 10 op veel manieren splitsen.",
  eindPlaatje: "/voorwerpen/splitsmachine.png",
  eindOnderwerp: "Splitsen tot 10",
  eindKaartZin: EIND_TIK_KAART,
  async speel(l) {
    stand.delete(l);
    /* Elke zin van Bliepo licht op waar hij over gaat (29 nov 2026, Sara: duidelijk oplichten wat Bliepo noemt). */
    const spreek = l.zeg.bind(l);
    /* S44 (keurder B, 1 dec 2026): het licht alleen terwijl Bliepo praat; klaar met praten (en geen nieuwe zin) = licht uit. */
    let zinNr = 0;
    l.zeg = (...zinnen) => {
      const nr = ++zinNr;
      zet(l, { wijs: wijsVan(zinnen.join(" "), S(l)) });
      const p = spreek(...zinnen);
      p.then(() => { if (nr === zinNr) zet(l, { wijs: null }); }, () => {});
      return p;
    };
    B.log(l, "start");
    if (l.snelEinde) return snelNaarEinde(l);
    /* Voortgangsbalk (15.54): 8 vragen (totaal, de som, een andere manier voor 5, het nieuwe totaal, 2x splitsen van 7,
       2x splitsen van het gekozen getal). */
    B.st(l).totaal = 8;
    l.voortgang?.(0);
    /* Stap 1. Openen: de lege machine; Bliepo groet en zegt wat we gaan doen, in 1 stuk. */
    l.vlak<SplitsExtraProps>(SplitsExtraVlak, { id: "start", delen: [0, 0], totaal: null, actief: [] });
    speelLesgeluid("verschijn");
    await l.wacht(600);
    B.st(l).naamKeer = 1;
    B.st(l).naamVraag = 0;
    /* Verdergaan (15.53): "welkom terug" in plaats van de groet. Opnieuw doen: eerst zeggen dat het kind de les al deed. */
    if (l.hervat) await B.zegDoor(l, l.openingsZin ?? NAAM_GROET);
    /* Opnieuw doen na de beste kleur (15.60, zoals Synthesis): eerst de groet, dan "dit ken je al", zonder het uitlegdeel en
       zonder de machine stap voor stap; meteen de eerste vraag. */
    else if (l.zonderUitleg) await B.zegDoor(l, ...[NAAM_GROET, l.openingsZin ?? ""].filter(Boolean));
    else {
      /* 15.67 (30 nov 2026): de uitleg van de machine per zin, zodat eerst het totaal bovenaan oplicht en daarna de 2 delen
         onderaan (was 1 stuk; dan lichtten alleen de delen op). Zelfde woorden. */
      await B.zegDoor(l, ...(l.openingsZin ? [l.openingsZin] : []), NAAM_GROET, variant("begin", ZIN.begin));
      /* S86 (Sara, 2 dec 2026): de 2 zinnen over de machine samen op 1 scherm (was: 2 losse schermen). Het licht volgt nog
         steeds de zin die Bliepo zegt (15.67): eerst het totaal, dan de 2 delen. */
      const [kijk1, ...kijkRest] = ZIN.beginKijk.split(/(?<=\.)\s+/);
      await zegSamenPerZin(l, kijk1, kijkRest.join(" "));
    }
    /* Voortgangsbalk (28 nov 2026, zoals Klok): de 3 opdrachten van de machine stap voor stap lopen mee, als ze er zijn. */
    if (!l.zonderUitleg) B.st(l).uitlegTotaal = 3;
    /* Verdergaan (15.53): het gekozen getal en de gevonden delen bepalen de volgende vragen; die worden onthouden. */
    const eerder = (k: string) => l.hervat?.extra[k];
    const paarVan = (k: string): Paar | null => {
      const m = /^(\d+)-(\d+)$/.exec(String(eerder(k) ?? ""));
      return m ? [Number(m[1]), Number(m[2])] : null;
    };
    const sv = S(l);

    if (B.klaarAl(l, "totaal-5")) {
      /* Verdergaan: de machine staat weer op 3 en 2, zoals na de vraag. De 3 opdrachten ervoor waren al gedaan. */
      if (!l.zonderUitleg) {
        B.st(l).uitleg = 3;
        B.balk(l);
      }
      sv.delen = [A, B_DEEL];
      zetDelen(l);
    } else if (l.zonderUitleg) {
      /* Zonder uitleg (15.60): de machine staat meteen op 3 en 2 (wat het kind anders zelf maakt), en dan de vraag. */
      sv.delen = [A, B_DEEL];
      zetDelen(l);
      await l.wacht(400);
      await totaalVraag(l);
    } else {
      /* Stap 7. De machine stap voor stap: 4 maken, 1 eraf (3), en 2 in het andere deel (totaal 5). */
      await tikTot(l, { id: "machine-plus-4", deel: 0, d: 1, doel: 4, knop: "plus0", zin: ZIN.a1, hand: variant("tikPlus", ZIN.tikPlus) });
      B.uitlegStap(l);
      await B.zegDoor(l, ZIN.a1Klaar);
      await tikTot(l, { id: "machine-min-3", deel: 0, d: -1, doel: 3, knop: "min0", zin: ZIN.a2, hand: ZIN.a2Hand });
      B.uitlegStap(l);
      zet(l, { ring: "totaal" });
      await B.zegDoor(l, ...ZIN.a2Klaar);
      zet(l, { ring: null });
      await tikTot(l, { id: "machine-plus-2", deel: 1, d: 1, doel: 2, knop: "plus1", zin: ZIN.a3, hand: variant("tikPlus", ZIN.tikPlus) });
      B.uitlegStap(l);
      /* Wat staat er nu in het totaal? */
      await totaalVraag(l);
    }
    /* Stap 9. Welke som heb je gemaakt? */
    if (B.klaarAl(l, "som-3-2-5")) {
      sv.lijst = [{ a: A, b: B_DEEL, t: TOTAAL5 }];
      zet(l, { lijst: sv.lijst });
    } else await somVraag(l);

    /* Stap 10. Kun je 5 ook anders splitsen? (omgedraaid telt hier goed) */
    const gehad5: Paar[] = [[A, B_DEEL]];
    if (!B.klaarAl(l, "ander-5")) await splitsOpdracht(l, { id: "ander-5", T: TOTAAL5, vast: true, kop: null, opdracht: ZIN.anders.join(" "), hand: variant("plusMin", ZIN.plusMin), vinkje: false, ruil: "goed", gehad: gehad5 });

    /* Stap 11. Een nieuw totaal: welk getal is het? */
    if (B.klaarAl(l, "nieuw-totaal-7")) {
      sv.delen = [0, 0];
      sv.lijst = [];
    } else await nieuwTotaalVraag(l);
    /* Stap 12. Zoek 2 delen die samen 7 maken. */
    const gehad7: Paar[] = [];
    const al7 = paarVan("zoek7");
    if (al7 && B.klaarAl(l, "zoek-7")) {
      gehad7.push(al7);
      sv.lijst = [...sv.lijst, { a: al7[0], b: al7[1], t: TOTAAL7 }];
    } else {
      const r = await splitsOpdracht(l, { id: "zoek-7", T: TOTAAL7, vast: true, kop: ZIN.zoekKop, opdracht: ZIN.zoekOpdracht, hand: variant("plusMin", ZIN.plusMin), vinkje: true, ruil: "niet", gehad: gehad7, goedZinnen: (lof, a, b, p) => (p === 1 ? [lof, variant("goedSplits", ZIN.goedSplits(a, b, TOTAAL7))] : [lof]) });
      l.onthoud?.("zoek7", r.paar.join("-"));
    }
    /* Stap 14. Nog een manier voor 7. */
    if (!B.klaarAl(l, "nog-7")) await splitsOpdracht(l, { id: "nog-7", T: TOTAAL7, vast: true, kop: ZIN.nogKop, opdracht: ZIN.nogOpdracht, hand: variant("plusMin", ZIN.plusMin), vinkje: true, ruil: "niet", gehad: gehad7, goedZinnen: (lof, a, b, p) => (p === 1 ? [lof, variant("goedSplits", ZIN.goedSplits(a, b, TOTAAL7))] : [lof]) });

    /* Stap 15. Kiezen: nog een getal zoals dit (8) of een groter getal (10), en dat op 2 manieren splitsen. */
    const alT = Number(eerder("T") ?? 0);
    const gehadT: Paar[] = [];
    let T: number;
    const al1 = paarVan("splitsT1");
    if (alT && al1 && B.klaarAl(l, `splits-${alT}-1`)) {
      /* Verdergaan: het gekozen getal en de eerste manier staan weer klaar. */
      T = alT;
      gehadT.push(al1);
      sv.lijst = [{ a: al1[0], b: al1[1], t: T }];
    } else {
      T = await keuzeGetal(l);
      l.onthoud?.("T", T);
      await B.zegDoor(l, ZIN.keuzeReactie);
      B.st(l).laatste = false;
      const eerste = await splitsOpdracht(l, { id: `splits-${T}-1`, T, vast: false, kop: ZIN.keuzeKop(T), opdracht: ZIN.keuzeOpdracht(T), hand: variant("plusMin", ZIN.plusMin), vinkje: true, ruil: "niet", gehad: gehadT, goedZinnen: (_lof, a, b) => [ZIN.keuzeNog(a, b, T)] });
      l.onthoud?.("splitsT1", eerste.paar.join("-"));
    }
    B.st(l).laatste = true;
    if (!B.klaarAl(l, `splits-${T}-2`)) await splitsOpdracht(l, { id: `splits-${T}-2`, T, vast: false, kop: ZIN.keuzeKop(T), opdracht: ZIN.keuzeNogOpdracht(T), hand: variant("plusMin", ZIN.plusMin), vinkje: true, ruil: "niet", gehad: gehadT });

    /* Stap 16. Einde: het nieuwe eindscherm (27 nov 2026). Was: slotzin (ZIN.slot), de kaart (KaartSplitsenExtra), een
       eindzin (EINDE / EINDE_VEEL_FOUTEN) met "Tik op de kaart." (ZIN.kaartTik) en het afscheid (afscheidNa). */
    zet(l, { delen: [0, 0], totaal: null, lijst: [], kop: null, actief: [], hand: null, ring: null });
    l.opdracht?.(null);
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
  const s = B.st(l);
  const goed = [...s.eerste.values()].filter((x) => x === "goed").length;
  return { percentage: percentageGoed(goed, Math.max(s.totaal, s.eerste.size)), denkfouten: [...s.alleDenkfouten] };
}

/** Het eindscherm met 1 standaard eindzin van Bliepo (eindzinnen.ts), daarna de leerzin en de kaart (Lesscherm). */
async function eindeScherm(l: Lesgids) {
  void l.zeg().catch(() => {});
  l.verderWeg?.();
  /* Het laatste sleuteltje vliegt nog (±0,9 s): eerst laten aankomen, dan pas het feest. */
  await l.wacht(1000);
  B.log(l, "eindscherm");
  l.eindscherm?.(resultaat(l));
  /* Bliepo praat pas als het feestgeluid (±1,4 s) voorbij is en de ster komt. */
  await l.wacht(1500);
  await B.zeg(l, eindzin(resultaat(l).percentage));
  await l.eindAfsluiten?.();
}

/** Alleen op de voorbeeldpagina (`&snel=1`): meteen naar het eindscherm, met een paar sleutels om de teller te zien. Bewaart niets. */
async function snelNaarEinde(l: Lesgids) {
  const totaal = 8;
  B.st(l).totaal = totaal;
  l.voortgang?.(0);
  const n = Math.min(totaal, l.snelEinde === "alles" ? 5 : l.snelEinde === "moeite" ? 1 : 3);
  l.vlak<SplitsExtraProps>(SplitsExtraVlak, { id: "start", delen: [0, 0], totaal: null, actief: [] });
  /* Eerst de groet: bij een geplakte link komt dan de afspeelknop (15.38) en mag er daarna geluid klinken. */
  await B.zeg(l, NAAM_GROET);
  await l.wacht(300);
  for (let i = 0; i < n; i++) {
    l.voortgang?.((i + 1) / totaal);
    l.sleutel?.();
    await l.wacht(1100);
  }
  l.voortgang?.(1);
  await eindeScherm(l);
}

export const LESSEN_SQULA_SPLITSEN_EXTRA_GOUDEN: Lesdraaiboek[] = [gouden];
