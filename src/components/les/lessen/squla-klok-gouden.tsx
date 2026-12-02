/**
 * DE GOUDEN KLOKLES (8 november 2026, opdracht Sara; BOUWREGELS hoofdstuk 15, LESRECEPT.md).
 *
 *   squla-klok-hoelaat-1-gouden — een NIEUWE versie naast squla-klok-hoelaat-1 (BOUWREGELS 15.8). De oude les blijft
 *   precies zoals hij is; pas na akkoord van Sara vervangt deze versie de oude voor kinderen.
 *
 * Inhoud (15.8): die van squla-klok-hoelaat-1. Dezelfde 13 klokken in dezelfde volgorde, dezelfde tijden, dezelfde 3
 * keuzes per klok, dezelfde verhaalzinnen en weetjes, dezelfde terugkom-regel (gemiste klokken en de reserve komen terug
 * tot er minstens 15 opgaven zijn) en in de uitleg dezelfde 2 vragen bij de klok op 3 uur. Geen eigen oefenvragen erbij.
 *
 * Verloop: het draaiboek klokkijken (SYNTHESIS-ANALYSE/DRAAIBOEKEN.md §1.1, Hour Hand Hunt), stap voor stap; bij elk stuk
 * staat het nummer van de draaiboekstap.
 *
 * ALLE ZINNEN staan in squla-klok-gouden-zinnen.ts (makkelijk te vervangen), met de FOUTTABEL: per vraag en per fout
 * antwoord de denkfout, Bliepo's eerste zin, de hint en wat er op het scherm gebeurt. Bliepo probeert altijd de denkfout
 * van het kind te begrijpen en reageert daarop (opdracht Sara, 8 november 2026).
 *
 * De verder-pijl (10 november 2026, DEFINITIEF, nieuwe regel van Sara; BOUWREGELS 15.27, SYNTHESIS-ANALYSE/PIJL-KLOK.md):
 * Bliepo praat door; na elk stuk tekst gaat de les ±0,7 s na de stem vanzelf verder (ook na lof, uitleg en hint). De pijl
 * staat er als snelkoppeling, RECHTS onder de tekst (Sara's keuze; Synthesis heeft hem links): een tik stopt de stem en
 * gaat meteen door. Bij vragen, opdrachten, het hulphandje en de eindkaart geen pijl. Zie "DE VERDER-PIJL" hieronder.
 *
 * Hulp bij een keuzevraag: 2 POGINGEN (besluit Sara 9 november 2026, ronde 6; BOUWREGELS 5.1, 15.11):
 *   - goed in 1 keer: goed-geluidje, Bliepo's scherm 1 s groen, een lofzin uit het rijtje, vanzelf door (±0,7 s na de stem; de
 *     pijl staat erbij als snelkoppeling);
 *   - 1e fout: geen fout-geluidje, Bliepo's scherm 1,5 s rood, vraag en knoppen weg, de eerste zin + hint uit de
 *     fouttabel met de hint in beeld; ±0,7 s na de stem komt de vraag vanzelf terug (tik op de pijl = meteen);
 *   - 2e fout: Bliepo legt het uit (bij de NIEUWE denkfout; dezelfde denkfout nog eens = vriendelijk zeggen dat het weer
 *     gebeurt en het op een andere manier uitleggen) en doet het samen voor (nu pas de oranje ring om het antwoord); de
 *     uitleg en het samen voordoen gaan vanzelf door; alleen de goede knop blijft staan en het kind tikt hem zelf; daarna
 *     gaat de les gewoon verder;
 *   - goed na een fout: alleen een korte bevestiging uit het rijtje.
 * Elke fout wordt met zijn denkfout vastgelegd (legDenkfoutVast) en elke vraag met zijn uitkomst: goed in 1 keer,
 * goed na een fout of samen gedaan (legUitkomstVast); alleen "goed in 1 keer" telt mee voor beheersing.
 *
 * De vragen tussendoor (stap 19) en de bonus (stap 20) staan AAN (besluit Sara 9 november 2026, ronde 14 punt 2):
 * alleen hele uren, geen getallen buiten het bereik van de Squla-les. Zie `DRAAIBOEK_EXTRA` en WEGGEHAALD.md.
 */

import type { Lesdraaiboek, Lesgids } from "../soort";
import { kiesNee } from "./nee-zinnen";
import { inStukken } from "./hooguit-3-zinnen";
import { zegSamenMetLicht } from "./squla-zeg-samen";
import { GoudenKlok, type GoudenKlokProps, type GoudenNaspeel, type GoudenWijzer } from "../vlakken/squla-klok-gouden-vlak";
import { zetTestAntwoord } from "./squla-hulp";
import { speelLesgeluid } from "@/lib/lesgeluiden";
import { bliepoScherm } from "@/lib/bliepo-scherm";
import { bewaarUitkomst } from "@/app/lesuitkomstacties";
import { percentageGoed } from "@/lib/les-kleuren";
import type { HervatUitkomst } from "@/lib/hervatstand";
import { EIND_TIK_KAART, eindzin } from "../eindzinnen";
import { AANMOEDIG, AANMOEDIG_DENK, AANMOEDIG_KIEST, BEVESTIG, KLOKKEN, KLOKREACTIE, LOF, LOF_KIJK_INDEX, MOMENT, NAAM_GROET, NAAM_LOF, ONDUIDELIJK, ONDUIDELIJK_ANDERE, ONDUIDELIJK_NOG_1_KEER, OVERGANG, SNEL, VAR, VOORDOEN, ZIN, foutReactie, kiesStuk, kleineStap as kleineStapZin, metNaam, nieuweKiezer, vraagMet, vraagOpnieuw, zetFout, zetSamen, type Fout, type Rijtje, type Scherm } from "./squla-klok-gouden-zinnen";
import type { Kiezer } from "./nooit-dubbel";
import { alleenBijKeuze } from "./squla-klok-gouden-zinnen";

/**
 * Draaiboekstappen die vragen toevoegen aan het oefenblok (stap 19: "welke wijzer liet het uur zien?" en "waar wijst
 * de grote wijzer?"; stap 20: de bonus "hoe laat is het over 1 uur?"). AAN sinds 9 november 2026 (besluit Sara,
 * ronde 14 punt 2); alleen hele uren. De vragen staan in EXTRAVRAGEN (squla-klok-gouden-zinnen.ts).
 */
export const DRAAIBOEK_EXTRA = true;

/* ---------- tijd ---------- */

const u = (uur: number, minuut = 0) => (uur % 12) * 60 + minuut;

/* ---------- het vlak ---------- */

const zet = (l: Lesgids, p: Partial<GoudenKlokProps>) => {
  /* S89: onthoud welke wijzer licht geeft (om na een zin die een andere wijzer noemt terug te zetten). */
  const w: Partial<GoudenKlokProps> = { ...(WIJZERSTAND.get(l) ?? {}) };
  if ("licht" in p) w.licht = p.licht;
  if ("uurwijzer" in p) w.uurwijzer = p.uurwijzer;
  if ("minuutwijzer" in p) w.minuutwijzer = p.minuutwijzer;
  WIJZERSTAND.set(l, w);
  return l.pasVlakAan<GoudenKlokProps>(p);
};
const WIJZERSTAND = new WeakMap<Lesgids, Partial<GoudenKlokProps>>();

type Staat = { vorige: Map<Rijtje, number>; zinNr: number; robotNr: number; snelVraag: number; naamVraag: number; naamKeer: number; opRij: number; momenten: Set<string>; pijlUitgelegd: boolean; goed: number; rondje: number; speel: number; haak: number; vraag: number; denkfouten: Map<string, number>; foutVragen: Set<string>; laatste: boolean; eerste: Map<string, Uitkomst>; namen: number; snelGehad: Set<number>; log: unknown[]; vraagFouten: Map<string, string[]>; alleDenkfouten: string[]; klokVorige: number; kiezer: Kiezer; proef: [string, HervatUitkomst, string[]][] | null; metUitleg: boolean; proefTel: number; sleutelVragen: Set<string> };
const STAAT = new WeakMap<Lesgids, Staat>();
const st = (l: Lesgids): Staat => {
  let s = STAAT.get(l);
  if (!s) STAAT.set(l, (s = { vorige: new Map(), zinNr: 0, robotNr: -99, snelVraag: -99, naamVraag: -99, naamKeer: 0, opRij: 0, momenten: new Set(), pijlUitgelegd: false, goed: 0, rondje: 0, speel: 0, haak: 0, vraag: 0, denkfouten: new Map(), foutVragen: new Set(), laatste: false, eerste: new Map(), namen: 0, snelGehad: new Set(), log: [], vraagFouten: new Map(), alleDenkfouten: [...(l.hervat?.denkfouten ?? [])], klokVorige: -1, kiezer: nieuweKiezer(), proef: null, metUitleg: false, proefTel: 0, sleutelVragen: new Set() }));
  return s;
};

/**
 * NOOIT 2 KEER HETZELFDE (Sara, 18 november 2026): de gedeelde kiezer (nooit-dubbel.ts) voor alle zinnen in varianten
 * (VAR, de fouttabel, UITLEG, VOORDOEN). Leeft de hele les: ook over vragen heen nooit 2 keer achter elkaar dezelfde zin.
 * De vaste rijtjes van alle gouden lessen (lof, bevestiging, einde, ...) kiezen met `kies` hieronder, zoals altijd.
 */
const K = (l: Lesgids): Kiezer => st(l).kiezer;

/** Zeg zinnen van Bliepo, met {naam} ingevuld (alleen op het scherm en met de browserstem; geen opname). */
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

/** Voor de speelcontrole (scripts/speelcontrole.mjs): wat de les nu vraagt. */
function haak(l: Lesgids, info: Record<string, unknown> | null, nieuw = false) {
  if (typeof window === "undefined") return;
  const s = st(l);
  if (nieuw) s.vraag++;
  window.__phaser = { ...window.__phaser, klokTaak: info ? { ...info, n: ++s.haak, v: s.vraag } : null };
}

/**
 * De denkfout van het kind vastleggen (opdracht Sara, 8 november 2026: voor het ouderdashboard later).
 * Het bestaande voortgangsmechanisme kan dit niet bewaren zonder nieuwe databasekolom; daarom voorlopig ALLEEN lokaal:
 * in `window.__denkfouten` en, op de voorbeeldpagina (/voorbeeld), in de opslag van de browser onder
 * "thuisles-denkfouten-test". Niets naar de server of de database. Wat er voor echte opslag nodig is: KEUZES-VOOR-SARA.md.
 */
export type Denkfout = { les: string; vraag: string; antwoord: string; denkfout: string; poging: number; tijd: string };
export function legDenkfoutVast(l: Lesgids, d: Omit<Denkfout, "les" | "tijd">) {
  const regel: Denkfout = { les: l.lesId ?? "squla-klok-hoelaat-1-gouden", tijd: new Date().toISOString(), ...d };
  /* Voor de database: de denkfouten van deze vraag, tot noteer() de uitkomst bewaart. */
  const s = st(l);
  s.vraagFouten.set(d.vraag, [...(s.vraagFouten.get(d.vraag) ?? []), d.denkfout]);
  if (typeof window === "undefined") return;
  const w = window as unknown as { __denkfouten?: Denkfout[] };
  (w.__denkfouten ??= []).push(regel);
  if (window.location.pathname.startsWith("/voorbeeld")) {
    try {
      const oud = JSON.parse(window.localStorage.getItem("thuisles-denkfouten-test") ?? "[]") as Denkfout[];
      window.localStorage.setItem("thuisles-denkfouten-test", JSON.stringify([...oud, regel].slice(-200)));
    } catch {
      /* geen opslag beschikbaar: dan alleen in het geheugen */
    }
  }
}

/**
 * De uitkomst van elke vraag vastleggen (besluit Sara 9 november 2026): goed in 1 keer, goed na een fout of samen gedaan.
 * Alleen "goed in 1 keer" telt mee voor beheersing.
 *   - Naar de database (tabel `les_uitkomsten`, serveractie bewaarUitkomst): kind-id (bepaalt de server), les, vraag,
 *     uitkomst, denkfout, aantal pogingen, tijdstip. Niets anders. Mislukt het bewaren of is er geen kind gekozen, dan
 *     merkt het kind niets en gaat de les gewoon door.
 *   - Daarnaast blijft `window.__uitkomsten` (en op /voorbeeld "thuisles-uitkomsten-test") bestaan voor de eigen test
 *     (speelcontrole DUMP=1); dat is alleen een logboek in de browser.
 */
export type UitkomstRegel = { les: string; vraag: string; uitkomst: "goed-in-een-keer" | "goed-na-fout" | "samen-gedaan" | "niet-afgemaakt"; teltVoorBeheersing: boolean; tijd: string };
const UITKOMST_NAAM: Record<Uitkomst, UitkomstRegel["uitkomst"]> = { goed: "goed-in-een-keer", naFout: "goed-na-fout", voorgedaan: "samen-gedaan", gestopt: "niet-afgemaakt" };
/* Voortgangsbalk (BOUWREGELS 15.54): zoveel vragen heeft een normale route; vragen die alleen na een fout terugkomen
   tellen niet mee (Math.min). Na elke afgeronde vraag een stukje verder; nooit terug (het lesscherm negeert een lagere waarde). */
/* Klok: de klokken van het oefenblok, 2 vragen tussendoor en de bonus. De uitleg (Nee-route) telt niet; een klok die
   nog een keer komt (na een fout, of om aan MINIMAAL te komen) heeft hetzelfde id en telt dus niet dubbel. Geen bonus
   (na een fout): dan wordt de balk vol bij de eindkaart. */
const balkTotaal = (): number => KLOKKEN.length + (DRAAIBOEK_EXTRA ? 3 : 0);
const balkTelt = (id: string): boolean => /^(klok\d|tussendoor-|bonus-)/.test(id);
/**
 * Verdergaan en het rondje (15.53, 15.59): zit het kind in de uitleg (route Nee, of na een mislukte proef), dan loopt de balk
 * ook mee met de 17 vragen van de uitleg, zodat het rondje op het onderwerpenscherm laat zien dat het kind al begonnen is
 * (vroeger stond de balk de hele uitleg op 0). Het percentage goed (de kleur) telt de uitleg nog steeds niet mee.
 */
/* 28 nov 2026: de uitleg heeft 20 vragen (stap 4 t/m 18; was hier 17, waardoor de balk 3 vragen voor het einde al vol was).
   De extra keer verzetten (stap14-zet-7) komt alleen na een fout en telt niet. Een mislukte proef: de vragen die het kind
   daar afmaakte, tellen voor de balk mee (`proefTel`), niet voor het percentage; de klokken komen in het oefenblok terug. */
const UITLEG_VRAGEN = 20;
const uitlegTelt = (id: string): boolean => /^stap\d/.test(id) && id !== "stap14-zet-7";
const balkStand = (s: Staat): number => Math.min(1, ([...s.eerste.keys()].filter((id) => balkTelt(id) || (s.metUitleg && uitlegTelt(id))).length + s.proefTel) / (balkTotaal() + (s.metUitleg ? UITLEG_VRAGEN : 0) + s.proefTel));

/**
 * Verdergaan waar je was (15.53): is deze vraag al gemaakt vóór het kind wegging, dan telt het antwoord van toen en slaat de
 * les de vraag (met zijn uitleg ervoor) over. Zoals `klaarAl` in squla-extra-basis.
 */
function klaarAl(l: Lesgids, vraag: string): boolean {
  const al = l.hervat?.antwoorden.find((a) => a[0] === vraag)?.[1];
  if (!al) return false;
  const s = st(l);
  if (!s.eerste.has(vraag)) s.eerste.set(vraag, al === "samen" ? "voorgedaan" : al);
  l.voortgang?.(balkStand(s));
  return true;
}
/** Verdergaan: stond deze vraag al in de bewaarde stand (zonder iets te tellen)? */
const alGemaakt = (l: Lesgids, vraag: string) => !!l.hervat?.antwoorden.some((a) => a[0] === vraag);
const klokId = (i: number) => `klok${i + 1}-${KLOKKEN[i].uur}uur`;

function noteer(l: Lesgids, vraag: string, uit: Uitkomst): Uitkomst {
  const s = st(l);
  const nieuweVraag = !s.eerste.has(vraag);
  /* "Gestopt" (de proef stopt) is niet afgemaakt: geen uitkomst en de balk loopt niet (28 nov 2026). */
  if (nieuweVraag && uit !== "gestopt") s.eerste.set(vraag, uit);
  l.voortgang?.(balkStand(s));
  const fouten = s.vraagFouten.get(vraag) ?? [];
  s.vraagFouten.delete(vraag);
  s.alleDenkfouten.push(...fouten);
  /* Verdergaan waar je was (15.53): na elke vraag onthouden waar het kind is. Tijdens de proef pas als de proef gehaald is
     (een mislukte proef telt niet); "gestopt" is geen uitkomst. */
  if (uit !== "gestopt") {
    const u = uit === "voorgedaan" ? "samen" : uit;
    if (s.proef) s.proef.push([vraag, u, fouten]);
    else l.stap?.(vraag, u, fouten);
  }
  /* "gestopt" (de proef stopt na 2 fouten) is geen uitkomst van de vraag: die klok komt later in het oefenblok opnieuw. */
  if (uit !== "gestopt" && typeof window !== "undefined") {
    const naam = { goed: "goed in één keer", naFout: "goed na een fout", voorgedaan: "samen gedaan" } as const;
    /* Een sleutel per vraag is maar 1 keer te verdienen, ook bij opnieuw spelen (15.52, 15.55; zoals noteer in
       squla-extra-basis.ts): zegt de server "al verdiend", dan vliegt er geen sleutel; weet hij niets, dan wel. */
    /* Na een mislukte proef komt dezelfde klok terug met een lege uitkomst (zie de proef); de sleutel blijft 1 keer. */
    const eerstKeer = uit === "goed" && nieuweVraag && !s.sleutelVragen.has(vraag);
    if (eerstKeer) s.sleutelVragen.add(vraag);
    try {
      void bewaarUitkomst({ lesId: l.lesId ?? "squla-klok-hoelaat-1-gouden", vraagId: vraag, uitkomst: naam[uit], denkfouten: uit === "goed" ? [] : fouten, pogingen: uit === "goed" ? 1 : 2 })
        .then((r) => {
          if (eerstKeer && !(r.ok && r.nieuweSleutel === false)) l.sleutel?.();
        })
        .catch(() => {
          if (eerstKeer) l.sleutel?.();
        });
    } catch {
      /* bewaren mislukt: de les gaat gewoon door */
    }
  }
  if (typeof window === "undefined") return uit;
  const regel: UitkomstRegel = { les: l.lesId ?? "squla-klok-hoelaat-1-gouden", vraag, uitkomst: UITKOMST_NAAM[uit], teltVoorBeheersing: uit === "goed", tijd: new Date().toISOString() };
  const w = window as unknown as { __uitkomsten?: UitkomstRegel[] };
  (w.__uitkomsten ??= []).push(regel);
  if (window.location.pathname.startsWith("/voorbeeld")) {
    try {
      const oud = JSON.parse(window.localStorage.getItem("thuisles-uitkomsten-test") ?? "[]") as UitkomstRegel[];
      window.localStorage.setItem("thuisles-uitkomsten-test", JSON.stringify([...oud, regel].slice(-300)));
    } catch {
      /* geen opslag beschikbaar: dan alleen in het geheugen */
    }
  }
  return uit;
}
/** "Volgende keer gaat het nog beter" alleen als het kind de helft of meer van de vragen niet in 1 keer goed had (ronde 15). */
function veelFouten(l: Lesgids): boolean {
  const alle = [...st(l).eerste.values()];
  return alle.length > 0 && alle.filter((x) => x !== "goed").length * 2 >= alle.length;
}

/* ---------- het vaste rijtje ---------- */

/**
 * Een zin uit een rijtje van BLIEPO-KARAKTER.md: nooit 2 keer achter elkaar dezelfde uit dat rijtje, en robotzinnen
 * spaarzaam (nooit binnen 6 zinnen na de vorige robotzin). `zonder`: indexen die hier niet mogen.
 */
const GEBRUIKT_LOF = new WeakMap<object, Map<Rijtje, Set<number>>>();
function kies(l: Lesgids, r: Rijtje, zonder: number[] = []): string {
  const s = st(l);
  s.zinNr++;
  const vorige = s.vorige.get(r) ?? -1;
  const robotMag = s.zinNr - s.robotNr > 6;
  /* LOFZINNEN.md: een lofzin uit een `eenmaal`-rijtje komt in 1 les nooit 2 keer. */
  const klaar = r.eenmaal ? (GEBRUIKT_LOF.get(l) ?? GEBRUIKT_LOF.set(l, new Map()).get(l)!) : null;
  const al = klaar ? (klaar.get(r) ?? klaar.set(r, new Set()).get(r)!) : null;
  const mag = r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !zonder.includes(i) && !al?.has(i) && (robotMag || !r.robot.includes(i)));
  const keuze = mag.length ? mag : r.zinnen.map((_, i) => i).filter((i) => i !== vorige && !zonder.includes(i));
  const i = keuze[Math.floor(Math.random() * keuze.length)] ?? 0;
  al?.add(i);
  s.vorige.set(r, i);
  if (r.robot.includes(i)) s.robotNr = s.zinNr;
  return r.zinnen[i];
}

/**
 * De lof bij goed in 1 keer (BLIEPO-KARAKTER.md §3): een speciaal moment (eerste klok, 3 goed op rij, een lastige vraag,
 * de laatste klok; elk hooguit 1 keer per les), soms de naam (minstens 3 vragen ertussen, hooguit 2 keer per les, met de
 * groet erbij), anders een gewone lofzin, in het oefenblok soms met een reactie bij de klok (§4).
 */
function lofZinnen(l: Lesgids, o: { kijk?: boolean; lastig?: boolean; eerste?: boolean; uur?: number }): string[] {
  const s = st(l);
  s.opRij++;
  const moment = (naam: keyof typeof MOMENT, nu: boolean) => {
    /* LOFZINNEN.md: "meerdere goed achter elkaar" hooguit 2 keer per les (na 3, 5 of 7), de andere momenten 1 keer. */
    const sleutel = naam === "drieOpRij" && s.momenten.has("drieOpRij") ? "drieOpRij2" : naam;
    if (!nu || s.momenten.has(sleutel)) return null;
    s.momenten.add(sleutel);
    return kies(l, MOMENT[naam]);
  };
  const speciaal = moment("laatste", s.laatste) ?? moment("eerste", !!o.eerste) ?? moment("moeilijk", !!o.lastig) ?? moment("drieOpRij", s.opRij === 3 || s.opRij === 5 || s.opRij === 7);
  if (speciaal) return [speciaal];
  if (s.naamKeer < 2 && s.namen < 2 && s.vraag - s.naamVraag >= 4 && s.opRij >= 2 && l.naam) {
    s.naamKeer++;
    s.naamVraag = s.vraag;
    return [kies(l, NAAM_LOF)];
  }
  const zin = kies(l, LOF, [...(o.kijk ? [] : [LOF_KIJK_INDEX]), ...alleenBijKeuze(l, LOF)]);
  if (o.uur !== undefined && s.vraag % 3 === 0) {
    /* Lof en reactie beginnen niet allebei met hetzelfde woord ("Ja, ... Ja, ..." of "Inderdaad, ... Inderdaad, ..."). */
    const eerste = (z: string) => z.split(/[\s,:!.]/)[0].toLowerCase();
    const reactie = KLOKREACTIE(o.uur);
    const zonder = reactie.zinnen.map((_, i) => i).filter((i) => eerste(reactie.zinnen[i]) === eerste(zin));
    /* Niet 2 keer achter elkaar dezelfde zin bij de klok, ook niet bij een ander uur ("Ja, het is precies 4 uur." en daarna
       "Ja, het is precies 7 uur."): elk uur heeft een eigen rijtje, dus onthoud de vorige zin over de hele les (Ronde 45,
       zelfde herstel als de gouden Rekenmix). Alleen als er dan nog een gewone zin over is. */
    const vrij = reactie.zinnen.map((_, i) => i).filter((i) => !zonder.includes(i) && i !== s.klokVorige);
    s.vorige.set(reactie, vrij.length ? s.klokVorige : -1);
    const gekozen = kies(l, reactie, zonder);
    s.klokVorige = reactie.zinnen.indexOf(gekozen);
    return [zin, gekozen];
  }
  return [zin];
}
const bevestig = (l: Lesgids) => {
  st(l).opRij = 0;
  return kies(l, BEVESTIG, alleenBijKeuze(l, BEVESTIG));
};
/** Elke snel-zin hooguit 1 keer per les (kind-test 8 nov); daarna niets meer over snel. */
const snelZin = (l: Lesgids): string | null => {
  const s = st(l);
  const vrij = SNEL.zinnen.map((_, i) => i).filter((i) => !s.snelGehad.has(i));
  if (!vrij.length) return null;
  const i = vrij[Math.floor(Math.random() * vrij.length)];
  s.snelGehad.add(i);
  return SNEL.zinnen[i];
};

/** Heel snel (6.10c): het draaiboek klok heeft een opmerking maar geen grens: binnen 2 s na het einde van de vraag; hooguit 1 keer per 3 klokken; alleen in het oefenblok. */
const SNEL_MS = 2000;
/** Reactie na een tik (6.10a: 0,2 tot 0,4 s). */
const DENK_MS = 200;
/** Bij een opdracht (tikken, zetten): na zoveel stilte komt vanzelf het hulphandje met 1 korte zin (6.10b, 5.10). */
const AANWIJZING_MS = 5500;
/** S54: na zoveel stilte bij samen doen (de kleine stap) maakt Bliepo het zelf af (zoals de andere gouden lessen). */
const VANGNET_MS = 20000;
/** Bij een opdracht komt de aanmoediging SAMEN met het hulphandje (ronde 15); bij een keuzevraag zegt Bliepo niets. */
/* Ronde 51 punt 11 (19 nov 2026): bij zetten/tikken ook geen "Denk maar even na." (BLIEPO-KARAKTER.md §2). */
const handZinnen = (l: Lesgids, hint: string) => [kies(l, AANMOEDIG, [AANMOEDIG_KIEST, AANMOEDIG_DENK]), hint];

function schud<T>(lijst: T[]): T[] {
  const a = [...lijst];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/*
 * DE VERDER-PIJL (10 november 2026, DEFINITIEF, nieuwe regel van Sara; BOUWREGELS 15.27; vervangt de regel "sommige
 * stukken wachten op een tik"): Bliepo praat door. Na ELK stuk tekst gaat de les vanzelf verder, ±0,7 s nadat de zin klaar
 * is, ook na lof, uitleg en de hint na de 1e fout (`zegDoor`). Het kind hoeft nooit op de pijl te tikken. De pijl staat er
 * als snelkoppeling, rechts onder de tekst (Sara's keuze; Synthesis: links): een tik stopt de stem en de les gaat meteen
 * door. Bij vragen en opdrachten wacht de les op het antwoord en staat er GEEN pijl (ook niet tijdens de opdrachtzin).
 * De zinnen van 1 stuk blijven onder elkaar staan (Lesdraaiboek.pijlZoalsSynthesis). Ontwerp (Sara, 10 nov): de pijl staat
 * op 1 vaste plek en blijft staan zolang er tekst is (ook tussen stukken); weg alleen bij een vraag, opdracht of de
 * eindkaart. De tekst staat in een vast vak (opdracht-nieuw.css, data-pijl="rechts").
 * Vervangen (niet meer gebruikt): `zegEnPijl` (wachten op een tik) en de pijl tijdens de opdrachtzin.
 */
/** Zo lang na het einde van de stem komt het volgende stuk (zeg() wacht zelf al 0,3 s; samen ±0,7 s). */
const DOOR_NA_MS = 400;

/** Bliepo zegt een stuk tekst; de les gaat ±0,7 s na de stem vanzelf door. De pijl staat erbij; een tik = meteen door. */
async function zegDoor(l: Lesgids, ...zinnen: string[]) {
  if (!zinnen.some(Boolean)) return;
  /* S86 (Sara, 2 dec 2026, zoals Synthesis en Splitsen): hooguit 3 zinnen op 1 scherm. Is het stuk langer, dan eerst de
     eerste zin en daarna de rest, steeds hooguit 3 zinnen. De zinnen zelf blijven hetzelfde. */
  const stukken = inStukken(zinnen);
  if (stukken.length > 1) {
    for (const s of stukken) await zegDoor(l, ...s);
    return;
  }
  log(l, "pijl-door", { zin: zinnen.join(" ") });
  const p = l.verder();
  const z = zeg(l, ...zinnen);
  z.catch(() => {});
  const wie = await Promise.race([z.then(() => "gezegd" as const), p.then(() => "getikt" as const)]);
  if (wie === "getikt") {
    log(l, "pijl-getikt");
    return;
  }
  log(l, "zin-klaar");
  const tik = await Promise.race([l.wacht(DOOR_NA_MS).then(() => false), p.then(() => true)]);
  if (tik) log(l, "pijl-getikt");
  /* De pijl blijft staan tot er een vraag, opdracht of de eindkaart komt (ontwerp Sara 10 nov: niet aan/uit tussen stukken). */
}

/** De zin bij een opdracht (tikken, zetten): geen pijl; de les wacht daarna op de opdracht. Doet het kind hem al tijdens de zin, dan gaat de les meteen door. */
async function zegOpdracht(l: Lesgids, zin: string | string[], melding: Promise<unknown>) {
  const zinnen = Array.isArray(zin) ? zin : [zin];
  log(l, "opdrachtzin", { zin: zinnen.join(" ") });
  l.verderWeg?.();
  const z = zeg(l, ...zinnen);
  z.catch(() => {});
  await Promise.race([z, melding]);
}

async function vraagMetKnoppen(l: Lesgids, opties: string[], zinnen: string[]): Promise<{ x: string; snel: boolean }> {
  const p = l.kies(opties, { direct: true, weetniet: false });
  log(l, "vraag", { zin: zinnen.join(" "), opties });
  const gezegd = zeg(l, ...zinnen).then(() => "gezegd" as const);
  gezegd.catch(() => {});
  const eerst = await Promise.race([gezegd, p.then(() => "getikt" as const)]);
  const vraagKlaar = eerst === "gezegd" ? performance.now() : null;
  if (vraagKlaar) log(l, "vraag-klaar");
  const x = (await p) ?? "";
  const nu = performance.now();
  log(l, "tik", { x, naVraag: vraagKlaar ? Math.round(nu - vraagKlaar) : -1 });
  return { x, snel: vraagKlaar === null || nu - vraagKlaar < SNEL_MS };
}

/**
 * S89 (Sara, 2 dec 2026): welke wijzer een zin noemt ("Je keek naar de grote wijzer." = de grote). Noemt hij er geen of
 * allebei: null.
 */
function wijzerVan(zin: string): "uur" | "minuut" | null {
  const k = /\b(kleine|korte)( \w+)? wijzer/i.test(zin);
  const g = /\b(grote|lange)( \w+)? wijzer/i.test(zin);
  return k && !g ? "uur" : g && !k ? "minuut" : null;
}
const wijzerLicht = (w: "uur" | "minuut"): Partial<GoudenKlokProps> => (w === "uur" ? { licht: "uur", minuutwijzer: "flets", uurwijzer: "fel" } : { licht: "minuut", uurwijzer: "flets", minuutwijzer: "fel" });

/**
 * S89 (Sara, 2 dec 2026): de reactie op een fout met het licht per stuk. De eerste zin (wat het kind deed) laat oplichten
 * wat hij noemt ("Je keek naar de grote wijzer." = de grote wijzer); pas bij de hint komt het hintbeeld (de kleine wijzer
 * licht op, de driehoek, de pijl). Was: het hintbeeld al tijdens de eerste zin, dus de kleine wijzer lichtte op terwijl
 * Bliepo "de grote wijzer" zei. Lange reacties blijven 2 stukken (zegDoorKort, 15.30).
 */
async function zegFoutMetHint(l: Lesgids, zinnen: string[], scherm: Scherm) {
  const eerst = zinnen.length >= 2 ? wijzerVan(zinnen[0]) : null;
  if (!eerst) {
    toonScherm(l, scherm);
    await zegDoorKort(l, zinnen);
    return;
  }
  const was = { ...(WIJZERSTAND.get(l) ?? {}) };
  const naEerste = () => {
    zet(l, was);
    toonScherm(l, scherm);
  };
  if (zinnen.join(" ").length > 95) {
    zet(l, wijzerLicht(eerst));
    await zegDoor(l, zinnen[0]);
    naEerste();
    await zegDoor(l, ...zinnen.slice(1));
    return;
  }
  await zegSamenMetLicht(l, zinnen, {
    zeg,
    zegDoor: async (l2, ...z) => {
      await zegDoor(l2, ...z);
      return false;
    },
    log,
    doorNaMs: DOOR_NA_MS,
    licht: (z, i) => {
      if (z === null) return;
      if (i === 0) zet(l, wijzerLicht(eerst));
      else if (i === 1) naEerste();
    },
  });
}

/** De hint in beeld zetten (wat er op het scherm gebeurt volgens de fouttabel). */
function toonScherm(l: Lesgids, scherm: Scherm) {
  if (scherm === "licht-uur") zet(l, { licht: "uur", minuutwijzer: "flets", uurwijzer: "fel" });
  else if (scherm === "licht-minuut") zet(l, { licht: "minuut", uurwijzer: "flets", minuutwijzer: "fel" });
  else if (scherm === "driehoek-12") zet(l, { driehoek: 12 });
  else if (scherm === "driehoek-6") zet(l, { driehoek: 6 });
  /* Ronde 33 punt 1: de hint-pijl wijst alleen de richting en eindigt op het getal waar je begint (5 → 6, 11 → 12), nooit op het antwoord. */
  else if (scherm === "pijl-6-7") zet(l, { pijl: { van: 5, naar: 6 } });
  else if (scherm === "pijl-12-1") zet(l, { pijl: { van: 11, naar: 12 } });
}

/**
 * Wat Bliepo zegt bij een fout, uit de fouttabel (foutReactie in squla-klok-gouden-zinnen.ts; het fouttabel-script speelt
 * dezelfde functie na). `eerder` = de denkfout van de vorige poging bij deze vraag; `al` = wat Bliepo bij deze vraag al zei.
 * Dezelfde denkfout nog eens: vriendelijk zeggen dat het weer gebeurt en het op een andere manier uitleggen. Geen antwoord.
 */
function foutZinnen(l: Lesgids, f: Fout, poging: 1 | 2, eerder: Fout | null, al: readonly string[], opdracht = false): string[] {
  /* Niet duidelijk: een zin uit het rijtje, maar niet "nog 1 keer proberen" na de 2e fout (er is dan geen poging meer) en niet "Ik bedoelde een andere" bij een opdracht (tikken, zetten). */
  const onduidelijk = () => kies(l, ONDUIDELIJK, [...(poging === 2 ? [ONDUIDELIJK_NOG_1_KEER] : []), ...(opdracht ? [ONDUIDELIJK_ANDERE] : [])]);
  return foutReactie(K(l), f, poging, eerder, al, onduidelijk);
}

type Uitkomst = "goed" | "naFout" | "voorgedaan" | "gestopt";

type Keuzevraag = {
  /** De vraag uit de fouttabel (squla-klok-gouden-zinnen.ts): tekst, keuzes, goed antwoord en de fouten. */
  id: string;
  bijGoed?: () => void;
  /** Na de pijl van de 1e fout nog iets doen (draaiboek stap 15: een extra keer verzetten). */
  naFout1?: () => Promise<void>;
  /** 3e fout: samen voordoen (nu pas het antwoord). Zet het beeld; geeft eigen zinnen of [] (dan de zinnen uit de fouttabel). */
  voordoen: () => string[];
  /** Het beeld weer rustig zetten na een hint. */
  opruimen?: () => void;
  snel?: boolean;
  vast?: boolean;
  /** De eerste klok van het oefenblok (lof "eerste vraag"). */
  eersteKlok?: boolean;
  /** Het uur van de klok (voor de reactie bij de klok na de lof). */
  uur?: number;
  stopNaFout?: () => boolean;
  /**
   * Bij goed: deze uitleg komt in HETZELFDE stuk onder de lof (Synthesis stap 9: "van 6 naar 7" en daaronder "met de
   * klok mee"); sinds 10 nov (15.27) gaat ook dit stuk vanzelf door. Na samen voordoen zegt de les deze uitleg zelf (de uitkomst is dan "voorgedaan").
   */
  wachtNaGoed?: string[];
};

/**
 * Een lange reactie bij een fout in 2 stukken (LESRECEPT, geleerd bij de omzetting van Splitsen; Ronde 30): eerst wat het
 * kind deed, dan de hint of uitleg. In 1 stuk liep bijvoorbeeld "Je koos het getal links, …" + "Kijk of de punt …" 32 px
 * uit het vaste tekstvak (15.30). Korte reacties blijven 1 stuk.
 */
async function zegDoorKort(l: Lesgids, zinnen: string[]) {
  if (zinnen.length >= 2 && zinnen.join(" ").length > 95) {
    await zegDoor(l, zinnen[0]);
    await zegDoor(l, ...zinnen.slice(1));
  } else await zegDoor(l, ...zinnen);
}

/** Een keuzevraag met de hulp hierboven: 2 pogingen. */
async function keuze(l: Lesgids, o: Keuzevraag): Promise<Uitkomst> {
  const v = vraagMet(o.id);
  const opties = o.vast ? v.opties : schud(v.opties);
  let eerder: Fout | null = null;
  /* Wat Bliepo bij deze vraag al zei na een fout: die zinnen komen bij deze vraag niet nog eens. */
  const al: string[] = [];
  let uitlegZinnen: string[] = [];
  let uitlegScherm: Scherm = "geen";
  for (let poging = 1; poging <= 2; poging++) {
    zetTestAntwoord(v.goed);
    haak(l, { soort: "kies", opties, goed: v.goed, poging, vraag: v.id }, poging === 1);
    /* De 2e keer: de vraag in een variant (nooit precies de vraag van net; BOUWREGELS 15.37: na de hint komt de vraag terug). */
    const { x, snel } = await vraagMetKnoppen(l, opties, poging === 1 ? v.vraag : [vraagOpnieuw(K(l), v, al)]);
    haak(l, null);
    await l.wacht(DENK_MS);
    if (x === v.goed) {
      speelLesgeluid("goed");
      bliepoScherm("goed");
      zet(l, { goed: ++st(l).goed });
      o.bijGoed?.();
      const s = st(l);
      const lofLijst = poging === 1 ? lofZinnen(l, { kijk: v.kijk, lastig: v.lastig, eerste: o.eersteKlok, uur: v.naGoed?.length ? undefined : o.uur }) : [bevestig(l)];
      const zinnen = [...lofLijst, ...(v.naGoed ?? [])];
      /* Hooguit 2 zinnen na goed (kind-test 8 nov): de lof, en dan óf het weetje óf de reactie bij de klok óf "snel". */
      if (poging === 1 && o.snel && snel && s.vraag - s.snelVraag >= 4 && zinnen.length < 2) {
        const z = snelZin(l);
        if (z) {
          s.snelVraag = s.vraag;
          /* LOFZINNEN.md: hooguit 1 algemene lofzin per antwoordmoment; "snel" komt dus in de plaats van de gewone lof, niet erbij. */
          zinnen.splice(0, lofLijst.length, z);
        }
      }
      zinnen.splice(2);
      log(l, "reactie", { soort: poging === 1 ? "goed" : "goed-na-fout", vraag: v.id, zin: zinnen.join(" ") });
      /* Lof gaat vanzelf door (15.27); met wachtNaGoed komt de uitleg in hetzelfde stuk eronder ("met de klok mee"). */
      /* Keuring 11 nov 2026 (KEURING-PLUS-KLOK-MIN-GOUDEN.md): 3 zinnen met een lange lofzin ("Nu wordt mijn scherm groen.")
         liepen op 1024 × 768 6 px uit het vaste tekstvak (15.30). Dan de uitleg als eigen stuk, zoals bij het samen voordoen. */
      if (o.wachtNaGoed?.length && [...zinnen, ...o.wachtNaGoed].join(" ").length > 95) {
        await zegDoor(l, ...zinnen);
        await zegDoor(l, ...o.wachtNaGoed);
      } else if (o.wachtNaGoed?.length) await zegDoor(l, ...zinnen, ...o.wachtNaGoed);
      else await zegDoor(l, ...zinnen);
      log(l, "door");
      return noteer(l, v.id, poging === 1 ? "goed" : "naFout");
    }
    /* Geen fout-geluidje en geen rood op de keuze; alleen Bliepo's scherm kleurt rood (BOUWREGELS 5.3). */
    bliepoScherm("fout");
    const f: Fout = v.fouten[x] ?? { code: "onduidelijk", soort: "onduidelijk", denkfout: "niet duidelijk", eerste: [], hint: [], scherm: "geen" };
    st(l).foutVragen.add(v.id);
    st(l).opRij = 0;
    legDenkfoutVast(l, { vraag: v.id, antwoord: x, denkfout: f.code, poging });
    if (o.stopNaFout?.()) {
      st(l).denkfouten.set(f.soort, (st(l).denkfouten.get(f.soort) ?? 0) + 1);
      log(l, "reactie", { soort: "proef-stop", vraag: v.id, x, denkfout: f.code });
      return noteer(l, v.id, "gestopt");
    }
    const zinnen = foutZinnen(l, f, poging as 1 | 2, eerder, al).filter(Boolean);
    /* S89: het hintbeeld pas bij de hint (zegFoutMetHint); bij de 2e fout pas bij de uitleg hieronder. */
    const scherm = f.scherm;
    al.push(...zinnen);
    st(l).denkfouten.set(f.soort, (st(l).denkfouten.get(f.soort) ?? 0) + 1);
    log(l, "reactie", { soort: `fout${poging}`, vraag: v.id, x, denkfout: f.code, zin: zinnen.join(" ") });
    if (poging === 1) {
      /* 1e fout: Bliepo reageert op de denkfout met een hint; het kind mag nog 1 keer. */
      await zegFoutMetHint(l, zinnen, scherm);
      if (o.naFout1) await o.naFout1();
      o.opruimen?.();
      eerder = f;
    } else {
      /* 2e fout: Bliepo legt het uit en doet het samen voor (hieronder). */
      uitlegZinnen = zinnen;
      uitlegScherm = scherm;
    }
  }
  /* Na de 2e fout: uitleg, samen voordoen, de kleine stap, en door (BOUWREGELS 5.1, 5.4, 15.11). */
  /* De uitleg na de 2e fout gaat vanzelf door, zoals Synthesis (pijl alleen tijdens het praten). */
  if (uitlegZinnen.length) await zegFoutMetHint(l, uitlegZinnen, uitlegScherm);
  else toonScherm(l, uitlegScherm);
  const eigen = o.voordoen();
  const samen = eigen.length ? eigen : (v.samen ?? []);
  log(l, "reactie", { soort: "fout2-samen", vraag: v.id, zin: samen.join(" ") });
  /* 3 zinnen of meer passen niet in het vaste tekstvak (42 px te lang, 15.30; Ronde 30): dan de laatste zin als eigen stuk. */
  if (samen.length >= 3) {
    await zegDoor(l, ...samen.slice(0, -1));
    await zegDoor(l, samen[samen.length - 1]);
  } else await zegDoor(l, ...samen);
  zetTestAntwoord(v.goed);
  haak(l, { soort: "kies", opties: [v.goed], goed: v.goed, poging: 3, vraag: v.id });
  const p = l.kies([v.goed], { direct: true, weetniet: false });
  log(l, "kleine-stap");
  /* De kleine stap: het kind tikt zelf op het antwoord; het antwoord wordt niet nog eens genoemd (het klonk net). */
  const z = zeg(l, kleineStapZin(K(l), samen.at(-1) ?? ""));
  z.catch(() => {});
  await Promise.race([z, p]);
  /* S54 (keurder A, 1 dec 2026; zoals Tijd tikGetalSamen): doet het kind ±20 s niets bij de kleine stap, dan maakt Bliepo het
     af. De knop gaat weg door een lege rij knoppen; die belofte blijft open en wordt bij de volgende vraag vervangen. */
  const zelf = await Promise.race([p.then(() => false), l.wacht(VANGNET_MS).then(() => true)]);
  if (zelf) {
    log(l, "vangnet", { kleineStap: v.id });
    void l.knoppen([]).catch(() => {});
  }
  haak(l, null);
  await l.wacht(DENK_MS);
  speelLesgeluid("goed");
  bliepoScherm("goed");
  zet(l, { goed: ++st(l).goed });
  o.bijGoed?.();
  o.opruimen?.();
  /* Keuring 20 november 2026 (15.39 punt 2, 15.49): na samen voordoen zegt Bliepo altijd een zin, direct na het groen
     (was: alleen groen + geluid en 700 ms wachten). Een zin uit het rijtje BEVESTIG; het antwoord klonk net al.
     Na het vangnet tikte het kind niet zelf: dan zegt Bliepo dat hij het aantikt (S13). */
  await zegDoor(l, zelf ? `Kijk, ik tik het aan: ${v.goed}.` : bevestig(l));
  /* S39 (keurder A, 1 dec 2026): zei Bliepo "ik tik het aan: 3 uur", dan blijft de klok nog even zo staan; anders draaide
     de volgende vraag de klok al weg terwijl die zin nog in beeld stond. */
  await l.wacht(zelf ? 2600 : Math.max(0, 700 - DOOR_NA_MS));
  log(l, "voorgedaan-klaar");
  return noteer(l, v.id, "voorgedaan");
}

/**
 * Een opdracht op de klok: zet de kleine wijzer op een getal (draaiboek stap 14). De opdracht blijft bovenaan staan
 * (14.32); de oranje ring om het doel mag (7.8e). Na 5,5 s stilte vanzelf het hulphandje met 1 korte zin (6.10b).
 * Fout getal: reactie op de denkfout uit de fouttabel + het handje; 2e fout: uitleg en samen doen, alleen het doel werkt.
 */
async function zetUur(l: Lesgids, doel: number, vrij = false, hulpStap = false): Promise<Uitkomst> {
  /* `vrij` (29 nov 2026): de wijzer op het zelf gekozen getal; telt niet mee en wordt niet bewaard. */
  const vraagId = vrij ? "uitleg-eigen-getal" : `stap14-zet-${doel}`;
  /* 15.63 (Sara, 29/30 nov 2026): de opdracht staat rechtsboven bij Bliepo, niet los bovenaan in het vlak. De kop
     "Kleine wijzer op de …" (ZIN.zetKop) boven de klok staat daarom niet meer in beeld (WEGGEHAALD.md, 30 nov). */
  zet(l, { doel: null, ring: doel, ringWijzer: "uur", ringPuls: false, licht: "uur", minuutwijzer: "fel", uurwijzer: "fel", hand: null });
  let eerder: Fout | null = null;
  const al: string[] = [];
  /* 3 rondes: 1e poging, 2e poging, en (na de 2e fout) samen doen: alleen het doel werkt. */
  for (let poging = 1; poging <= 3; poging++) {
    const kleineStap = poging === 3;
    haak(l, { soort: "uur", doel, poging, ...(kleineStap ? { alleen: true } : {}) }, poging === 1);
    zet(l, { actief: true, beweegbaar: true, alleenGetal: kleineStap ? doel : null });
    const melding = l.wachtOpVlak<{ soort: string; tijd: number }>("gezet");
    let gedaan = false;
    let aanwijzing: ReturnType<typeof setTimeout> | undefined;
    if (poging === 1) {
      const opdracht = vrij ? [ZIN.zetJouw, ZIN.zetJouwOpdracht(doel)] : ZIN.zetOpdracht(doel);
      log(l, "vraag", { zin: opdracht });
      /* De pijl alleen tijdens de opdrachtzin (PIJL-KLOK.md); daarna wacht de les op de opdracht. */
      await zegOpdracht(l, opdracht, melding);
      log(l, "vraag-klaar");
      /* Het hulphandje komt vanzelf, samen met de aanmoediging (ronde 15). */
      aanwijzing = setTimeout(() => {
        if (gedaan) return;
        log(l, "aanwijzing");
        zet(l, { hand: doel });
        void zeg(l, ...handZinnen(l, vrij ? ZIN.zetJouwHand(doel) : K(l).kies("zetHand", VAR.zetHand(doel)))).catch(() => {});
      }, AANWIJZING_MS);
    }
    /* S54 (keurder A, 1 dec 2026): bij samen doen (de kleine stap) maakt Bliepo het af als het kind ±20 s niets doet. */
    let g = kleineStap ? await Promise.race([melding, l.wacht(VANGNET_MS).then(() => null)]) : await melding;
    let zelfGezet = false;
    if (!g) {
      log(l, "vangnet", { zet: doel });
      zet(l, { stand: { tijd: u(doel), draai: true } });
      await l.wacht(800);
      g = { soort: "gezet", tijd: u(doel) || 720 };
      zelfGezet = true;
    }
    gedaan = true;
    clearTimeout(aanwijzing);
    const getal = Math.round(g.tijd / 60) % 12 || 12;
    log(l, "tik", { x: getal });
    zet(l, { actief: false, hand: null });
    haak(l, null);
    await l.wacht(DENK_MS);
    if (getal === doel) {
      /* S42/S48 (keurder A, 1 dec 2026): als hint-stap (stap 15, "zet hem nog een keer") is dit geen antwoord op de vraag:
         geen groen scherm en geen goed-geluid, anders klinkt bij het echte antwoord daarna het geluid van "goed in 1 keer"
         in plaats van "goed na hulp". */
      if (!hulpStap) {
        speelLesgeluid("goed");
        bliepoScherm("goed");
      }
      zet(l, { goed: ++st(l).goed, ring: null, getalKleur: { n: doel, wijzer: "uur" }, rondje: ++st(l).rondje, doel: null, alleenGetal: null });
      log(l, "reactie", { soort: poging === 1 ? "goed" : kleineStap ? "voorgedaan" : "goed-na-fout" });
      /* Lof gaat vanzelf door (pijl alleen tijdens het praten); samen even lang als vroeger (zeg + 1,1 s). */
      /* Ook na de kleine stap (samen doen) een zin (keuring 20 november 2026, 15.39 punt 2, 15.49; was: alleen 1,1 s wachten). */
      await zegDoor(l, zelfGezet ? `Kijk, ik zet hem op de {${doel}:oranje}.` : hulpStap ? `Kijk, de kleine wijzer staat nu op de {${doel}:oranje}.` : poging > 1 ? bevestig(l) : lofZinnen(l, {})[0]);
      await l.wacht(1100 - DOOR_NA_MS);
      if (vrij) return "goed";
      return noteer(l, vraagId, poging === 1 ? "goed" : kleineStap ? "voorgedaan" : "naFout");
    }
    bliepoScherm("fout");
    const f = zetFout(getal, doel);
    st(l).foutVragen.add(vraagId);
    st(l).opRij = 0;
    legDenkfoutVast(l, { vraag: vraagId, antwoord: String(getal), denkfout: f.code, poging });
    zet(l, { hand: doel, ...(poging >= 2 ? { ringPuls: true } : {}) });
    /* 1e fout: hint; 2e fout: uitleg en samen doen; daarna doet het kind de laatste tik zelf. */
    const reactie = foutZinnen(l, f, poging === 1 ? 1 : 2, eerder, al, true).filter(Boolean);
    al.push(...reactie);
    const zinnen = poging === 1 ? reactie : [...reactie, ...zetSamen(K(l), doel, reactie)];
    st(l).denkfouten.set(f.soort, (st(l).denkfouten.get(f.soort) ?? 0) + 1);
    log(l, "reactie", { soort: `fout${poging}`, vraag: vraagId, x: getal, denkfout: f.code, zin: zinnen.join(" ") });
    /* Bij een opdracht is de hint zelf de opdracht voor de volgende poging ("Draai de punt naar de 2"): de pijl staat er
       alleen tijdens de zin, daarna wacht de les op de opdracht (15.27; bij Synthesis niet gezien, KEUZES Ronde 23). */
    /* S89 (2 dec 2026): noemt de eerste zin de grote wijzer ("Bij de 12 hoort de grote wijzer."), dan licht die op zolang
       Bliepo het zegt; bij de hint ("Zet de kleine wijzer …") weer de kleine (was: de kleine tijdens de hele reactie). */
    const eerst = zinnen.length >= 2 ? wijzerVan(zinnen[0]) : null;
    if (eerst && l.zegBijOpdracht) {
      const was = { ...(WIJZERSTAND.get(l) ?? {}) };
      log(l, "opdrachtzin", { zin: zinnen.join(" ") });
      l.verderWeg?.();
      zet(l, wijzerLicht(eerst));
      await zeg(l, zinnen[0]).catch(() => {});
      zet(l, was);
      await l.zegBijOpdracht([zinnen[0]], ...zinnen.slice(1)).catch(() => {});
    } else await zegOpdracht(l, zinnen, new Promise(() => {}));
    eerder = f;
  }
  if (vrij) return "voorgedaan";
  return noteer(l, vraagId, "voorgedaan");
}

/* ---------- het oefenblok ---------- */

type Klok = (typeof KLOKKEN)[number] & { weetje?: string; naspeel?: GoudenNaspeel };
/** De laatste tijd die het oefenblok op de klok zette (om te weten hoe lang de klok draait). */
const KLOK_TIJD = new WeakMap<Lesgids, number>();
/** De reserve van de oude les (`reserve: [0, 2, 6]`). */
const RESERVE = [0, 2, 6];
const MINIMAAL = 15;

async function oefenKlok(l: Lesgids, i: number, stopNaFout?: () => boolean): Promise<Uitkomst> {
  const k = KLOKKEN[i] as Klok;
  const s = st(l);
  const verhaal = (speel: number) => ({ naam: k.ding, plek: k.plek, ...(k.naspeel ? { naspeel: k.naspeel } : {}), speel });
  zet(l, { ring: null, licht: null, uurwijzer: "fel", minuutwijzer: "fel", getalKleur: null, driehoek: null, pijl: null, hand: null, verhaal: verhaal(s.speel) });
  /*
   * 1 dec 2026 (keurder): de vraag komt pas als de klok klaar is met draaien (zelfde duur als in het vlak, `draaiduur`).
   * Was: altijd 1,1 s, terwijl het draaien tot 2,6 s duurt; dan stonden de knoppen er al terwijl de wijzers nog liepen.
   */
  const vorigeTijd = KLOK_TIJD.get(l) ?? u(12);
  const vooruit = (((u(k.uur) - vorigeTijd) % 720) + 720) % 720;
  KLOK_TIJD.set(l, u(k.uur));
  zet(l, { stand: { tijd: u(k.uur), draai: true } });
  await l.wacht(Math.max(1100, vooruit ? Math.min(2600, 500 + vooruit * 2.2) + 200 : 0));
  return keuze(l, {
    id: klokId(i),
    bijGoed: () => {
      if (k.naspeel) zet(l, { verhaal: verhaal(++s.speel) });
    },
    snel: true,
    uur: k.uur,
    eersteKlok: i === 0 && !st(l).momenten.has("eerste"),
    ...(stopNaFout ? { stopNaFout } : {}),
    voordoen: () => {
      zet(l, { licht: "uur", minuutwijzer: "flets", uurwijzer: "fel", ring: k.uur, ringWijzer: "uur" });
      return kiesStuk(K(l), "voordoenKlok", VOORDOEN.klok(k.uur));
    },
    opruimen: () => zet(l, { licht: null, minuutwijzer: "fel", uurwijzer: "fel", ring: null }),
  });
}

/* ---------- de les ---------- */

const gouden: Lesdraaiboek = {
  id: "squla-klok-hoelaat-1-gouden",
  titel: "Hoe laat is het?",
  synthesis: "Gouden les · inhoud Squla groep 3 · Klokkijken · Hoe laat is het? · level 1 (squla-klok-hoelaat-1) · verloop draaiboek klokkijken (Hour Hand Hunt)",
  indeling: "synthesis",
  /* De donkere achtergrond, zoals alle andere gouden lessen (Sara, 30 november 2026). */
  nacht: true,
  browserstem: true,
  /* Tekst en pijl zoals Synthesis (10 nov 2026, DEFINITIEF; BOUWREGELS 15.27, PIJL-KLOK.md). */
  pijlZoalsSynthesis: true,
  /* Bliepo praat zijn zinnen helemaal uit (10 nov 2026, besluit Sara; lib/stem.ts heelUitpraten). */
  stemHeelUitpraten: true,
  /* Elk woord licht op als Bliepo het zegt, ook met de browserstem (BOUWREGELS 3.7; lib/stem.ts woordenMee; 11 nov 2026, Ronde 30). */
  woordenMeeMetStem: true,
  voorwerpen: ["bezorgbus", "zon", "maan", "bakkerij"],
  /* Het nieuwe eindscherm (15.55, EINDSCHERM-INBOUW.md, 27 nov 2026). De oude kaart (KaartKlokGouden) blijft in
     squla-klok-gouden-vlak.tsx staan; deze les gebruikt hem niet meer. */
  eindscherm: true,
  eindLeerzin: "Je kunt nu hele uren lezen op de klok.",
  eindPlaatje: "/voorwerpen/zon.png",
  eindOnderwerp: "Hoe laat is het?",
  eindKaartZin: EIND_TIK_KAART,
  async speel(l) {
    STAAT.delete(l);
    log(l, "start");
    if (l.snelEinde) return snelNaarEinde(l);
    l.voortgang?.(0);
    /* Stap 0. De klok op 3 uur (het voorbeeld op het beginscherm, BOUWREGELS 4.1). */
    l.vlak<GoudenKlokProps>(GoudenKlok, { stand: { tijd: u(3) } });
    speelLesgeluid("verschijn");
    await l.wacht(600);

    /* Verdergaan (15.53): Bliepo heet welkom terug; geen groet, startvraag of proef, en verder waar het kind was (ook in de
       uitleg, als het kind daar wegging). */
    if (l.hervat) {
      st(l).naamKeer = 1;
      st(l).metUitleg = l.hervat.antwoorden.some((a) => /^stap\d/.test(a[0]));
      st(l).proefTel = Number(l.hervat.extra.proefTel ?? 0);
      await zegDoor(l, l.openingsZin ?? NAAM_GROET);
      const ex = l.hervat.extra;
      const vanaf = Number(ex.vanaf ?? 0);
      const proefMis: number[] = [];
      for (let i = 0; i < vanaf; i++) if (klaarAl(l, klokId(i)) && st(l).eerste.get(klokId(i)) !== "goed") proefMis.push(i);
      const oefenBegonnen = KLOKKEN.some((_, i) => alGemaakt(l, klokId(i)));
      /* Begon deze beurt zonder uitleg (15.60), dan komt de uitleg ook nu niet. */
      if (!vanaf && !ex.uitleg && !oefenBegonnen && !l.zonderUitleg) await uitlegRoute(l);
      const fouten = await oefenblok(l, vanaf, proefMis);
      zet(l, { verhaal: null, ring: null, licht: null, getalKleur: null, hand: null, uurwijzer: "fel", minuutwijzer: "fel" });
      log(l, "einde", { fouten });
      await eindeScherm(l);
      return;
    }

    /* Opnieuw doen na de beste kleur (15.60, zoals Synthesis): eerst de groet, dan "dit ken je al", en meteen de klokken van
       het oefenblok. Geen startvraag, proef of uitleg; de vragen tussendoor, de klokken die terugkomen en de bonus blijven. */
    if (l.zonderUitleg) {
      st(l).naamKeer = 1;
      await zegDoor(l, ...[NAAM_GROET, l.openingsZin ?? ""].filter(Boolean));
      const fouten = await oefenblok(l, 0, []);
      zet(l, { verhaal: null, ring: null, licht: null, getalKleur: null, hand: null, uurwijzer: "fel", minuutwijzer: "fel" });
      log(l, "einde", { fouten });
      await eindeScherm(l);
      return;
    }

    /* Stap 1. "Weet je dit al?" (4e ronde, T21): Ja = proef van 2 opgaven, 2 fouten = alsnog de uitleg; Nee = de uitleg. */
    /* Groet en startvraag zijn 1 stuk (Sara, 10 november 2026, zoals Synthesis: 1 scherm, 2 alinea's): de korte groet met
       de naam en daaronder meteen de startvraag met Ja en Nee; geen eigen pijl of wachttijd voor de groet, en het geheel
       wordt 1 keer uitgesproken. De tekst staat er meteen (pijlZoalsSynthesis), ook als Bliepo nog laadt (kind-test 8 nov).
       Zonder eerdere tik (geen geluid) zegt Bliepo het hele stuk bij de eerste tik van het kind (lib/stem.ts heelUitpraten). */
    log(l, "vraag", { zin: "startvraag" });
    zetTestAntwoord("Nee");
    haak(l, { soort: "kies", opties: ["Ja", "Nee"], goed: "Nee", poging: 1, vraag: "start" }, true);
    const pStart = l.kies(["Ja", "Nee"], { direct: true, weetniet: false });
    /* Groet en vraag in 1 alinea (19 nov 2026, keuring F16/15.37): als 2 alinea's stond de groet soms 3 s alleen wit in beeld,
       met Ja en Nee al tikbaar en de vraag nog gedimd. Nu komen ze samen in beeld en worden ze samen uitgesproken. */
    /* Opnieuw doen (15.59): eerst zeggen dat het kind de les al deed. */
    void (l.openingsZin ? zegDoor(l, l.openingsZin, `${NAAM_GROET} ${K(l).kies("start", VAR.start)}`) : zeg(l, `${NAAM_GROET} ${K(l).kies("start", VAR.start)}`)).catch(() => {});
    st(l).naamKeer = 1;
    const start = await pStart;
    haak(l, null);
    log(l, "tik", { x: start });
    await l.wacht(DENK_MS);

    let uitleg = start !== "Ja";
    let vanaf = 0;
    const proefMis: number[] = [];
    if (start === "Ja") {
      await zegDoor(l, K(l).kies("proefBegin", VAR.proefBegin));
      let proefFouten = 0;
      st(l).proef = [];
      for (let i = 0; i < 2 && !uitleg; i++) {
        const uit = await oefenKlok(l, i, () => ++proefFouten >= 2);
        if (uit === "gestopt") uitleg = true;
        else if (uit !== "goed") proefMis.push(i);
      }
      log(l, "proef", { fouten: proefFouten, uitleg });
      /* Verdergaan (15.53): alleen een gehaalde proef telt; dan pas worden de 2 klokken onthouden, en waar het oefenblok begint. */
      const proef = st(l).proef ?? [];
      st(l).proef = null;
      if (!uitleg) {
        for (const [vraag, uit, fouten] of proef) l.stap?.(vraag, uit, fouten);
        l.onthoud?.("vanaf", 2);
      }
      if (uitleg) {
        /* 28 nov 2026: de klokken van de proef tellen niet (ze komen in het oefenblok terug). Hun uitkomst bleef eerst staan,
           waardoor een klok die later wel in 1 keer goed was, toch als fout telde (percentage) en geen sleutel gaf. Voor de
           balk tellen de afgemaakte proefvragen wel mee (de balk gaat nooit terug). */
        const s = st(l);
        for (let i = 0; i < 2; i++) s.eerste.delete(klokId(i));
        s.momenten.delete("eerste");
        s.proefTel = proef.length;
        if (proef.length) l.onthoud?.("proefTel", proef.length);
        zet(l, { verhaal: null, getalKleur: null, ring: null, licht: null, hand: null, uurwijzer: "fel", minuutwijzer: "fel" });
        await zegDoor(l, ...kiesStuk(K(l), "proefLastig", VAR.proefLastig));
        proefMis.length = 0;
      } else {
        await zegDoor(l, K(l).kies("proefGoed", VAR.proefGoed));
        vanaf = 2;
      }
    } else {
      /* Stap 2. Samen beginnen. Gaat vanzelf door. */
      await zegDoor(l, kiesNee(l.naam));
    }

    if (uitleg) await uitlegRoute(l, start === "Ja");

    /* Stap 19. Het oefenblok: de 13 klokken van squla-klok-hoelaat-1. */
    const fouten = await oefenblok(l, vanaf, proefMis);

    /* Stap 21. Afsluiten: het nieuwe eindscherm (15.55; EINDSCHERM-INBOUW.md, 27 nov 2026). Was: slotzin, de kaart, een
       eindzin uit het rijtje, "Tik op de kaart." en het afscheid. */
    zet(l, { verhaal: null, ring: null, licht: null, getalKleur: null, hand: null, uurwijzer: "fel", minuutwijzer: "fel" });
    log(l, "einde", { fouten });
    await eindeScherm(l);
  },
};

/**
 * Percentage goed in 1 keer en de denkfouten van deze speelbeurt, voor de kleur van de kaart en het bewaren (15.55; zoals
 * Tellen extra). Alleen de vragen van het oefenblok, de 2 vragen tussendoor en de bonus tellen (dezelfde als de voortgangsbalk);
 * de vragen van de uitleg niet. Op de voorbeeldpagina kun je met `&snel=p72` een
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
  const vragen = [...s.eerste.entries()].filter(([id]) => balkTelt(id));
  const goed = vragen.filter(([, x]) => x === "goed").length;
  /* Delen door de vragen die echt gesteld zijn: de bonus komt alleen als alles goed ging, anders is hij er niet. */
  return { percentage: percentageGoed(goed, vragen.length), denkfouten: [...s.alleDenkfouten] };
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
  l.vlak<GoudenKlokProps>(GoudenKlok, { stand: { tijd: u(3) } });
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

/** Stap 2 t/m 18 van het draaiboek: de route na "Nee" (en na een mislukte proef). */
async function uitlegRoute(l: Lesgids, nietGelukt = false) {
  st(l).metUitleg = true;
  /* Verdergaan (15.53): een vraag van de uitleg die al gemaakt is, komt niet terug, en ook niet wat ervoor hoort (een zin,
     een opdracht, de klok die uitrolt). Wat in beeld moet staan, wordt dan meteen klaargezet. */
  const al = (id: string) => klaarAl(l, id);
  const al4 = al("stap4-hoe-heet");
  /* Eerst zeggen WAAROM we naar de getallen gaan kijken (29 nov 2026, Sara: de getallenlijn kwam zomaar). */
  if (nietGelukt && !al4) {
    zet(l, { verhaal: null });
    await zegDoor(l, ZIN.brugLastig);
  }
  zet(l, { stand: { tijd: u(3) }, wijzers: false, verhaal: null });
  await l.wacht(600);
  if (!nietGelukt && !al4) await zegDoor(l, ZIN.brugNee);

  if (!al4) {
    /* Stap 3. De klok rolt uit tot een getallenlijn (± 3 s in het draaiboek). */
    speelLesgeluid("klokDraai");
    zet(l, { vorm: "lijn" });
    const rolUit = l.wacht(2400);
    rolUit.catch(() => {});
    await zegDoor(l, ZIN.lijnKijk);
    await rolUit;

    /* Stap 4. Hoe heet dit? (het draaiboek geeft hier geen 2e poging; Sara 8 nov: na een fout komt de vraag terug) */
    await keuze(l, {
      id: "stap4-hoe-heet",
      voordoen: () => [],
    });
  }

  if (!al("stap6-hoe-heet-nu")) {
    if (al4) zet(l, { vorm: "lijn" });
    /* Stap 5. Tik op een getal; daarna buigt de lijn terug tot een klok. Na 5,5 s stilte het hulphandje (6.10b). */
    haak(l, { soort: "getal", poging: 1 }, true);
    zet(l, { actief: true, tikGetal: true });
    const getikt = l.wachtOpVlak("getal");
    let klaar = false;
    log(l, "vraag", { zin: ZIN.tikGetal });
    /* De pijl alleen tijdens de opdrachtzin (PIJL-KLOK.md stap 6). */
    await zegOpdracht(l, ZIN.tikGetal, getikt);
    log(l, "vraag-klaar");
    const hint = setTimeout(() => {
      if (klaar) return;
      log(l, "aanwijzing");
      zet(l, { hand: 5 });
      void zeg(l, ...handZinnen(l, ZIN.tikGetalHand)).catch(() => {});
    }, AANWIJZING_MS);
    const keus = (await getikt) as { n?: number };
    const eigen = keus.n && keus.n >= 1 && keus.n <= 12 ? keus.n : 5;
    klaar = true;
    clearTimeout(hint);
    log(l, "tik", { x: "getal" });
    haak(l, null);
    zet(l, { actief: false, tikGetal: false, hand: null });
    /* Het gekozen getal reist mee: de rij buigt rond en de oranje ring staat om dat getal. */
    await zegDoor(l, ZIN.jijKoos(eigen));
    speelLesgeluid("klokDraai");
    zet(l, { vorm: "klok" });
    await l.wacht(1400);
    zet(l, { ring: eigen, ringWijzer: "uur", getalKleur: { n: eigen, wijzer: "uur" } });
    await zegDoor(l, ZIN.daarIsJouw(eigen));

    /* Stap 6. En hoe heet dit nu? */
    await keuze(l, {
      id: "stap6-hoe-heet-nu",
      voordoen: () => [],
    });
    /* Nu doet het kind iets met zijn getal: de kleine wijzer erop zetten (hij begint er recht tegenover). */
    zet(l, { ring: null, getalKleur: null, stand: { tijd: u(((eigen + 5) % 12) + 1) }, wijzers: true, licht: "uur", minuutwijzer: "flets" });
    speelLesgeluid("plop");
    await l.wacht(500);
    /* S86 (Sara, 2 dec 2026, zoals Synthesis): "Dit is de oranje wijzer. …" en de opdracht samen op 1 scherm (3 zinnen; in
       zetUur). Was: eerst die 2 zinnen als eigen stuk met de pijl, daarna de opdracht. */
    await zetUur(l, eigen, true);
    zet(l, { ring: null, getalKleur: null, doel: null, licht: null, actief: false, beweegbaar: false });
  } else zet(l, { vorm: "klok" });

  /* Stap 7. Het hoogste punt; het driehoekje komt pas NA het antwoord (goed of samen voordoen; Ronde 33 punt 1, 15.17). */
  if (!al("stap7-hoogste")) {
    /* De kleine wijzer laat zien welke plek bedoeld is (was: "de bovenkant", daar staan 11, 12 en 1). */
    zet(l, { stand: { tijd: u(12), draai: true }, wijzers: true, licht: "uur", minuutwijzer: "flets" });
    await l.wacht(900);
    await keuze(l, {
      id: "stap7-hoogste",
      bijGoed: () => zet(l, { driehoek: 12 }),
      voordoen: () => {
        zet(l, { driehoek: 12, ring: 12, ringWijzer: "uur", getalKleur: { n: 12, wijzer: "uur" } });
        return [];
      },
    });
    zet(l, { driehoek: null, ring: null, getalKleur: null });
  }

  /* Stap 8. Het laagste punt; het driehoekje komt pas NA het antwoord (goed of samen voordoen). */
  if (!al("stap8-laagste")) {
    zet(l, { stand: { tijd: u(6), draai: true }, wijzers: true, licht: "uur", minuutwijzer: "flets" });
    await l.wacht(900);
    await keuze(l, {
      id: "stap8-laagste",
      bijGoed: () => zet(l, { driehoek: 6 }),
      voordoen: () => {
        zet(l, { driehoek: 6, ring: 6, ringWijzer: "uur", getalKleur: { n: 6, wijzer: "uur" } });
        return [];
      },
    });
    zet(l, { driehoek: null, ring: null, getalKleur: null });
  }

  /* Daarna de wijzers weer weg: bij stap 11 komen ze "met z'n 2-en" in beeld. */
  zet(l, { wijzers: false, licht: null, minuutwijzer: "fel", stand: { tijd: u(3) } });

  /* Stap 9. Wat komt na de 6? Met de klok mee (de blauwe pijl). */
  if (!al("stap9-na-6")) {
    const stap9 = await keuze(l, {
      id: "stap9-na-6",
      bijGoed: () => zet(l, { pijl: { van: 6, naar: 7 } }),
      voordoen: () => {
        zet(l, { pijl: { van: 6, naar: 7 }, ring: 7, ringWijzer: "uur", getalKleur: { n: 7, wijzer: "uur" } });
        return [];
      },
      /* Zoals Synthesis: "met de klok mee" komt in hetzelfde stuk onder de lof, en dan wacht Bliepo op de pijl. */
      wachtNaGoed: [ZIN.metDeKlokMee],
    });
    zet(l, { pijl: { van: 6, naar: 7 }, ring: null });
    if (stap9 === "voorgedaan") await zegDoor(l, ZIN.metDeKlokMee);
    zet(l, { pijl: null, getalKleur: null });
  }

  /* Stap 10. Een lastige: na de 12 komt de 1. */
  if (!al("stap10-na-12")) {
    await keuze(l, {
      id: "stap10-na-12",
      bijGoed: () => zet(l, { pijl: { van: 12, naar: 1 } }),
      voordoen: () => {
        zet(l, { pijl: { van: 12, naar: 1 }, ring: 1, ringWijzer: "uur", getalKleur: { n: 1, wijzer: "uur" } });
        return [];
      },
    });
    zet(l, { pijl: null, getalKleur: null, ring: null });
    await l.wacht(300);
  }

  /* Stap 11. Twee wijzers verschijnen (plopje). Wacht op de pijl. Dan: wat telt de lange wijzer? */
  if (!al("stap11-lange-telt")) {
    zet(l, { stand: { tijd: u(1) } });
    await l.wacht(400);
    zet(l, { wijzers: true });
    speelLesgeluid("plop");
    await l.wacht(500);
    /* Synthesis gaat hier vanzelf door (PIJL-KLOK.md stap 20). */
    await zegDoor(l, ZIN.tweeWijzers);
    await keuze(l, {
      id: "stap11-lange-telt",
      voordoen: () => {
        zet(l, { licht: "minuut", uurwijzer: "flets" });
        return [];
      },
      opruimen: () => zet(l, { licht: null, uurwijzer: "fel", minuutwijzer: "fel" }),
    });
  } else zet(l, { stand: { tijd: u(1) }, wijzers: true });

  /* Stap 12. De namen van de wijzers: de lange licht op, de korte is vaag; daarna andersom. */
  if (!al("stap12-lange-naam")) {
    zet(l, { licht: "minuut", uurwijzer: "flets", minuutwijzer: "fel" });
    await keuze(l, {
      id: "stap12-lange-naam",
      voordoen: () => [],
      opruimen: () => zet(l, { licht: "minuut", uurwijzer: "flets", minuutwijzer: "fel" }),
    });
  }
  if (!al("stap12-korte-naam")) {
    zet(l, { licht: "uur", uurwijzer: "fel", minuutwijzer: "flets" });
    await keuze(l, {
      id: "stap12-korte-naam",
      voordoen: () => [],
      opruimen: () => zet(l, { licht: "uur", uurwijzer: "fel", minuutwijzer: "flets" }),
    });
  }

  /* Stap 13. De kleine wijzer leest het uur: de grote is vaag; de kleine draait naar 3, 7 en 11 terwijl de vraag klinkt. */
  if (!alGemaakt(l, "stap13-wijst-3")) await zegDoor(l, ...ZIN.urenUitleg);
  const al13 = alGemaakt(l, "stap13-wijst-11");
  for (const uur of [3, 7, 11]) {
    if (al(`stap13-wijst-${uur}`)) continue;
    zet(l, { stand: { tijd: u(uur), draai: true }, licht: "uur", uurwijzer: "fel", minuutwijzer: "flets", getalKleur: null });
    await keuze(l, {
      id: `stap13-wijst-${uur}`,
      voordoen: () => {
        zet(l, { ring: uur, ringWijzer: "uur", getalKleur: { n: uur, wijzer: "uur" } });
        return [K(l).kies("voordoenGetal", VOORDOEN.getal(uur))];
      },
      opruimen: () => zet(l, { ring: null, licht: "uur", uurwijzer: "fel", minuutwijzer: "flets" }),
    });
  }
  if (!al13) await zegDoor(l, ZIN.urenKlaar);

  /* Stap 14. Zelf de kleine wijzer verzetten (3 keer). De grote wijzer is weer fel; eerst wacht Bliepo op de pijl. */
  if (!al("stap15-grote-steeds")) {
    zet(l, { licht: "minuut", minuutwijzer: "fel", uurwijzer: "fel", getalKleur: null, ring: null });
    await zegDoor(l, ZIN.groteWijzerKijk);
    zet(l, { licht: null });
    await zetUur(l, 2);
    await zegDoor(l, ZIN.na2);
    zet(l, { getalKleur: null });
    await zetUur(l, 3);
    await zegDoor(l, ZIN.na3);
    zet(l, { getalKleur: null });
    await zetUur(l, 6);
    zet(l, { licht: null, getalKleur: null, doel: null });

    /* Stap 15. Waar stond de grote wijzer elke keer? De kleine wijzer is vaag. */
    zet(l, { uurwijzer: "flets", minuutwijzer: "fel" });
    await keuze(l, {
      id: "stap15-grote-steeds",
      naFout1: async () => {
        /* Zoals het draaiboek: een extra keer verzetten, en dan goed op de grote wijzer letten. */
        zet(l, { licht: null, uurwijzer: "fel", minuutwijzer: "fel" });
        await zetUur(l, 7, false, true);
        zet(l, { doel: null, getalKleur: null });
      },
      voordoen: () => {
        zet(l, { licht: "minuut", ring: 12, ringWijzer: "minuut", getalKleur: { n: 12, wijzer: "minuut" } });
        return [];
      },
      opruimen: () => zet(l, { uurwijzer: "flets", minuutwijzer: "fel", licht: "minuut" }),
    });
    zet(l, { licht: "minuut", ring: null, getalKleur: { n: 12, wijzer: "minuut" } });
    await zegDoor(l, ...ZIN.heelUur);
    zet(l, { licht: null, uurwijzer: "fel", getalKleur: null });
  }

  /* Stap 16. De klok op 3 uur, met de 2 uitlegvragen van de oude les (12 / 3 / 6 en 12 uur / 6 uur / 3 uur). */
  const al16 = al("stap16-wijst-3");
  if (!al16) {
    zet(l, { stand: { tijd: u(3), draai: true }, licht: "uur", minuutwijzer: "flets" });
    await l.wacht(1300);
    await keuze(l, {
      id: "stap16-wijst-3",
      voordoen: () => {
        zet(l, { ring: 3, ringWijzer: "uur", getalKleur: { n: 3, wijzer: "uur" } });
        return [K(l).kies("voordoenGetal", VOORDOEN.getal(3))];
      },
      opruimen: () => zet(l, { ring: null, licht: "uur", minuutwijzer: "flets", uurwijzer: "fel" }),
    });
    zet(l, { licht: null, minuutwijzer: "fel", ring: null, getalKleur: null });
  }
  if (!al("stap16-hoe-laat")) {
    if (al16) zet(l, { stand: { tijd: u(3) } });
    await keuze(l, {
      id: "stap16-hoe-laat",
      voordoen: () => {
        zet(l, { licht: "uur", minuutwijzer: "flets", ring: 3, ringWijzer: "uur", getalKleur: { n: 3, wijzer: "uur" } });
        return kiesStuk(K(l), "voordoenKlok", VOORDOEN.klok(3));
      },
      opruimen: () => zet(l, { licht: null, minuutwijzer: "fel", uurwijzer: "fel", ring: null }),
    });
    zet(l, { licht: null, minuutwijzer: "fel", ring: null, getalKleur: null });
  }

  /* Stap 17. 6 uur. */
  if (!al("stap17-6-uur")) {
    speelLesgeluid("klokDraai");
    zet(l, { stand: { tijd: u(6), draai: true } });
    await l.wacht(1300);
    await keuze(l, {
      id: "stap17-6-uur",
      voordoen: () => {
        zet(l, { licht: "uur", minuutwijzer: "flets", ring: 6, ringWijzer: "uur", getalKleur: { n: 6, wijzer: "uur" } });
        return kiesStuk(K(l), "voordoenKlok", VOORDOEN.klok(6));
      },
      opruimen: () => zet(l, { licht: null, minuutwijzer: "fel", uurwijzer: "fel", ring: null }),
    });
    zet(l, { licht: null, minuutwijzer: "fel", getalKleur: null, ring: null });
  }

  /* Stap 18. Een strikvraag: is dit 7 uur? (de grote wijzer staat onderaan). Ook bij goed de uitleg. */
  if (!al("stap18-strik")) {
    speelLesgeluid("klokDraai");
    zet(l, { stand: { tijd: u(7, 30), draai: true } });
    await l.wacht(1500);
    await keuze(l, {
      id: "stap18-strik",
      vast: true,
      bijGoed: () => zet(l, { licht: "minuut", uurwijzer: "fel", minuutwijzer: "fel" }),
      voordoen: () => {
        zet(l, { licht: "minuut", uurwijzer: "fel", minuutwijzer: "fel" });
        return [];
      },
      opruimen: () => zet(l, { licht: null, uurwijzer: "fel", minuutwijzer: "fel" }),
    });
    zet(l, { licht: null });
  }
  /* Verdergaan: de uitleg is af (daarna komt hij niet meer terug). */
  l.onthoud?.("uitleg", 1);
}

/**
 * Stap 19: het oefenblok. De 13 klokken van de oude les, daarna komen gemiste klokken terug, aangevuld met de reserve
 * tot er minstens 15 opgaven zijn (dezelfde regel als `speelAlles` in squla-klok.tsx). Geeft het aantal fouten.
 */
async function oefenblok(l: Lesgids, vanaf: number, mis: number[]): Promise<number> {
  zet(l, { stand: { tijd: u(12) }, wijzers: true, vorm: "klok", licht: null, ring: null, getalKleur: null, uurwijzer: "fel", minuutwijzer: "fel", driehoek: null, pijl: null, hand: null });
  /* Verdergaan (15.53): was het oefenblok al begonnen, dan niet nog eens de beginzin. */
  /* Zonder uitleg (15.60) zei Bliepo net al "we gaan meteen oefenen": dan niet nog eens een beginzin. */
  if (!l.zonderUitleg && !KLOKKEN.some((_, i) => i >= vanaf && alGemaakt(l, klokId(i)))) await zegDoor(l, vanaf ? K(l).kies("oefenVerder", VAR.oefenVerder) : K(l).kies("oefenBegin", VAR.oefenBegin));
  let fouten = mis.length;
  let tussen = 0;
  for (let i = vanaf; i < KLOKKEN.length; i++) {
    /* Verdergaan: een klok die al gemaakt is, telt zoals toen (ook voor de fouten, de klokken die terugkomen en de bonus). */
    if (klaarAl(l, klokId(i))) {
      if (st(l).eerste.get(klokId(i)) !== "goed") {
        fouten++;
        mis.push(i);
      }
    } else {
      /* Af en toe een overgangszin (BLIEPO-KARAKTER.md §12); meestal niet, want het draaiboek gaat vanzelf door. */
      if (i === 7) await zegDoor(l, kies(l, OVERGANG));
      if ((await oefenKlok(l, i)) !== "goed") {
        fouten++;
        mis.push(i);
      }
    }
    /* Vragen tussendoor (draaiboek stap 19): na de eerste klok van het blok "welke wijzer liet het uur zien?", daarna bij
       de eerstvolgende klok die niet op 12 staat "waar wijst de grote wijzer?". Alleen hele uren. */
    if (DRAAIBOEK_EXTRA && tussen < 2) {
      const uur = KLOKKEN[i].uur;
      if (tussen === 0 && klaarAl(l, "tussendoor-welke-wijzer")) {
        tussen = 1;
        if (st(l).eerste.get("tussendoor-welke-wijzer") !== "goed") fouten++;
      } else if (tussen === 1 && uur !== 12 && klaarAl(l, `tussendoor-grote-${uur}uur`)) {
        tussen = 2;
        if (st(l).eerste.get(`tussendoor-grote-${uur}uur`) !== "goed") fouten++;
      } else if (tussen === 0) {
        tussen = 1;
        zet(l, { verhaal: null, ring: null, getalKleur: null, licht: null });
        const w = await keuze(l, {
          id: "tussendoor-welke-wijzer",
          voordoen: () => {
            zet(l, { licht: "uur", minuutwijzer: "flets", uurwijzer: "fel" });
            return [];
          },
          opruimen: () => zet(l, { licht: null, minuutwijzer: "fel", uurwijzer: "fel" }),
        });
        if (w !== "goed") fouten++;
      } else if (uur !== 12) {
        tussen = 2;
        zet(l, { verhaal: null, ring: null, getalKleur: null, licht: null });
        const w = await keuze(l, {
          id: `tussendoor-grote-${uur}uur`,
          voordoen: () => {
            zet(l, { licht: "minuut", uurwijzer: "flets", minuutwijzer: "fel", ring: 12, ringWijzer: "minuut", getalKleur: { n: 12, wijzer: "minuut" } });
            return [];
          },
          opruimen: () => zet(l, { licht: null, uurwijzer: "fel", minuutwijzer: "fel", ring: null, getalKleur: null }),
        });
        if (w !== "goed") fouten++;
      }
    }
  }
  const nodig = Math.max(0, MINIMAAL - KLOKKEN.length);
  const terug = [...mis.slice(0, 3), ...RESERVE.filter((i) => !mis.includes(i))].slice(0, Math.max(nodig, Math.min(3, mis.length)));
  if (terug.length) {
    /* Verdergaan (15.53): een klok die terugkomt heeft dezelfde id als de eerste keer; daarom onthoudt de les hoeveel er al
       terug zijn gekomen en hoeveel daarvan weer niet in 1 keer goed waren. */
    const terugKlaar = Number(l.hervat?.extra.terugKlaar ?? 0);
    let weerFout = Number(l.hervat?.extra.terugFout ?? 0);
    fouten += weerFout;
    if (!terugKlaar) {
      zet(l, { verhaal: null, ring: null, licht: null, getalKleur: null });
      /* "Van net terug" alleen als het kind echt iets miste; anders zijn het gewoon extra klokken. */
      await zegDoor(l, K(l).kies("terug", mis.length ? VAR.terug(terug.length) : VAR.extra(terug.length)));
    }
    for (const [n, i] of terug.entries()) {
      if (n < terugKlaar) continue;
      st(l).laatste = n === terug.length - 1;
      if ((await oefenKlok(l, i)) !== "goed") {
        fouten++;
        weerFout++;
        l.onthoud?.("terugFout", weerFout);
      }
      l.onthoud?.("terugKlaar", n + 1);
    }
    if (weerFout) await zegDoor(l, K(l).kies("terugLastig", VAR.terugLastig));
  }
  /* Stap 20. De bonus "hoe laat is het over 1 uur?": alleen als alles in 1 keer goed ging (draaiboek). */
  if (DRAAIBOEK_EXTRA && fouten === 0 && !klaarAl(l, "bonus-over-1-uur")) {
    zet(l, { verhaal: null, ring: null, licht: null, getalKleur: null });
    speelLesgeluid("klokDraai");
    zet(l, { stand: { tijd: u(12), draai: true } });
    await l.wacht(1500);
    await keuze(l, {
      id: "bonus-over-1-uur",
      bijGoed: () => zet(l, { pijl: { van: 12, naar: 1 } }),
      voordoen: () => {
        zet(l, { licht: "uur", pijl: { van: 12, naar: 1 }, ring: 1, ringWijzer: "uur", getalKleur: { n: 1, wijzer: "uur" } });
        return [];
      },
      opruimen: () => zet(l, { licht: null, ring: null }),
    });
    zet(l, { licht: null, pijl: null, ring: null, getalKleur: null });
  }
  return fouten;
}

export const LESSEN_SQULA_KLOK_GOUDEN: Lesdraaiboek[] = [gouden];

/** Voor de rekencontrole: de klokken van het oefenblok (dezelfde als in squla-klok-hoelaat-1). */
export const GOUDEN_KLOKKEN = KLOKKEN;
export type { GoudenWijzer };
