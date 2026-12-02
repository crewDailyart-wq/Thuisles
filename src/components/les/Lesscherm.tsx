"use client";

/**
 * Het scherm van een uitleg-les (oktober 2026), zo dicht mogelijk bij
 * Synthesis: links de tekst van de mascotte met daaronder wat het kind kan
 * doen, in het midden een groot raster, rechts de bak met tegels en bovenaan
 * (als die er is) de som. Linksonder een vaste plek voor de mascotte.
 *
 * Het draaiboek (zie `soort.ts`) stuurt alles via de gids `l`. Elke stap van
 * de gids wacht tot het kind iets doet. Getallen worden getypt in een echt
 * invulvak (HARDE REGEL 5), niet op een nagebouwd cijferveld.
 *
 * Schrijft niets naar de database.
 */

import { MERKNAAM } from "@/lib/merk";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { abonneerEersteTik, abonneerPraten, meldStemOnderweg, praatVos, stopPraten, wachtOpEersteTik, zegNaElkaar, zetLesStem } from "@/lib/stem";
import { laadEindgeluiden, speelLesgeluid, zetGoedGeluidVervangen, zetLesgeluiden } from "@/lib/lesgeluiden";
import { magGeluidSpelen, speelGeluid, zetGeluidenAan, type Geluidsplek } from "@/lib/reactiegeluid";
import { abonneerBliepoScherm, huidigeBliepoScherm, zetKorteSchermkleur } from "@/lib/bliepo-scherm";
import { isLofReactie, maakLofHerhaling, maakStilteKiezer } from "./lessen/stilte-bij-goed";
import { GeluidjesKnop } from "./GeluidjesKnop";
import { wachtOpBliepo } from "@/lib/bliepo-in-beeld";
import { LosPraatknop } from "@/components/gesprek/Gesprek";
import { Bliepo } from "@/components/avontuur/Bliepo";
import { leesVoorkeuren, metUitspraak, type Lesvoorkeuren } from "./voorkeuren";
import { useInBeeld } from "@/components/oefenen/toetsenbordruimte";
import { getalkleur, wisselKleur, hoogte, stapel, TEGELKLEUR, vorm, type Hokje } from "./tegels";
import type { Lesdraaiboek, Lesgids, Somdeel, Vlak, Vlakgebeurtenis, Kiesinstel } from "./soort";
import { magStaandGroeien } from "./soort";
import s from "./Lesscherm.module.css";
import { OpdrachtDecor } from "@/components/oefenen/OpdrachtDecor";
import { BliepoVloer } from "@/components/oefenen/BliepoVloer";
import { kiesGebaar, vraagOfUitleg } from "@/lib/bliepo-gebaren";
import { BliepoTekst } from "@/components/oefenen/BliepoTekst";
import { IkoonKnop, IkoonTeken } from "./ikonen";
import { keuzeStem, useKeuzesAlvast } from "./keuzestem";
import { laadVoorwerpen } from "./voorwerpen";
import { geldStartbeeld } from "./GeldStartbeeld";
import { lesTekst } from "@/lib/lessen/tekstwijzigingen";
import { cijfersInTekst } from "@/lib/lessen/cijfertaal";
import beginzinnenData from "@/lib/lessen/beginzinnen.json";
import "@/components/oefenen/opdracht-nieuw.css";
import { Voortgangsbalk } from "./Voortgangsbalk";
import { Eindscherm, Sleutelteller, VliegendeSleutel, leesEindversie, type Eindversie } from "./Eindscherm";
import es from "./Eindscherm.module.css";
import { bewaarLesAfgemaakt, bewaarLesResultaat, bewaarLesStap, haalLesStart, haalSterrenTotaal } from "@/app/lesuitkomstacties";
import type { Hervatstand, HervatUitkomst } from "@/lib/hervatstand";
import { BESTE_VANAF } from "@/lib/les-kleuren";
import { terugzin } from "./eindzinnen";

/*
  Het ontwerp van de lessen (23 oktober 2026, opdracht eigenaar): "nieuw" =
  de blauwe ruimte als achtergrond, het speelvlak links en Bliepo rechts voor
  de cirkel met een tekstballon erboven (wat hij zegt en wat het kind kan
  doen). "oud" = het donkere scherm met de tekst linksboven en Bliepo klein in
  de hoek. Het lesvlak (1280 x 720) en het plaatje hebben allebei 16:9, dus op
  een gewoon scherm staat Bliepo precies op de cirkel.
*/
const ONTWERP: "nieuw" | "oud" = "nieuw";

/* ---------- vaste maten van het speelvlak ---------- */

/** De ronde afspeelknop (BOUWREGELS 15.38, Sara 19 november 2026): een plaatje uit Magnific, stijl B, in de huisstijlkleur. */
const STARTKNOP = "/assets/bliepo/startknop";
const B = 1280;
const H = 720;
const CEL = 66;
const KOLOMMEN = 12;
const RASTER_X = 322;
const BAK_X = 1200; // midden van de bak

function rasterMaat(metSom: boolean) {
  return metSom ? { y: 118, rijen: 8 } : { y: 63, rijen: 9 };
}

/* ---------- toestand ---------- */

type Stuk = { id: number; n: number; weg?: boolean };
type Torenstaat = { id: number; stukken: Stuk[]; draait?: boolean };
type Bediening =
  | null
  | { soort: "getal" }
  | { soort: "kies"; opties: string[]; instel?: Kiesinstel }
  | { soort: "knoppen"; welke: ("weetniet" | "controleer" | "hulp")[] }
  | { soort: "verder" }
  | { soort: "somvak"; index: number };

type Beeld = {
  zinnen: string[];
  opdracht: string | null;
  zichtbaar: number;
  praat: boolean;
  /** De lokale beheerder bepaalt wanneer de volgende tekst verschijnt. */
  beheerVolgende: boolean;
  bediening: Bediening;
  /** De knop die Bliepo nu aanwijst (`data-knop`), of null. */
  aanwijs: string | null;
  /** 15.51 (20 nov 2026): de reactie op een antwoord wacht nog op het geluid; de pijl komt pas met Bliepo's nieuwe tekst. */
  pijlWacht?: boolean;
  bak: { tegels: number[]; om: boolean; slot: number[] };
  bakActief: boolean;
  hand: boolean;
  torens: Torenstaat[];
  som: Somdeel[] | null;
  tel: number;
  kaart: null | { afgevinkt: boolean };
  klaar: boolean;
  vlak: null | { comp: Vlak; props: object };
};

const BEGIN: Beeld = {
  zinnen: [],
  opdracht: null,
  zichtbaar: 0,
  praat: false,
  beheerVolgende: false,
  bediening: null,
  aanwijs: null,
  bak: { tegels: [], om: false, slot: [] },
  bakActief: false,
  hand: false,
  torens: [],
  som: null,
  tel: 0,
  kaart: null,
  klaar: false,
  vlak: null,
};

type Wachters = {
  beheertekst?: () => void;
  getal?: (v: number | null) => void;
  kies?: (v: string | null) => void;
  knoppen?: (v: "weetniet" | "controleer" | "hulp") => void;
  verder?: () => void;
  pak?: (n: number) => void;
  somvak?: (v: number | null) => void;
  kaart?: () => void;
  vlak?: (g: Vlakgebeurtenis) => void;
  /** De zinnen waarmee Bliepo net een knop aanwees ("Tik dan op de pijl."). */
  wijsZinnen?: string[];
};

const STOP = Symbol("les gestopt");

/** De zin zonder de opmaaktekens, voor de stem. */
function kaal(zin: string): string {
  return zin.replace(/\{(\d+):[a-z]+\}/g, "{$1}").replace(/\[\[[bgrum]:([^\]]+)\]\]/g, "$1").replace(/[{}*]/g, "").replace(/−/g, " min ");
}

/*
  Het getal in de kleur van het voorwerp waar het over gaat (30 oktober 2026, opdracht eigenaar):
  "Er zijn {6} groene visjes" → de 6 groen, niet de tegelkleur van 6. Een les kan het ook zelf
  zeggen met {6:groen}. Staat er geen kleurwoord bij, dan blijft de tegelkleur (die hoort bij de
  tegels en stippen in die kleur).
*/
export const KLEURNAAM: Record<string, string> = {
  rood: "#ff7b7b",
  oranje: "#ffad5c",
  geel: "#ffe066",
  groen: "#7ee0a0",
  blauw: "#8fc4ff",
  paars: "#c9a2ff",
  roze: "#ff9fd2",
  wit: "#ffffff",
  bruin: "#d9a066",
};
const KLEURWOORD: Record<string, string> = {
  rood: "rood", rode: "rood", oranje: "oranje", geel: "geel", gele: "geel", groen: "groen", groene: "groen",
  blauw: "blauw", blauwe: "blauw", paars: "paars", paarse: "paars", roze: "roze", wit: "wit", witte: "wit", bruin: "bruin", bruine: "bruin",
};
/** Zet bij elk {getal} zonder kleur de kleur van het kleurwoord dat erbij hoort: direct erna (binnen 3 woorden), of het enige kleurwoord in de zin. */
export function kleurGetallen(zin: string): string {
  const woorden = zin.split(/(\s+)/);
  const kleurOp = (w: string) => KLEURWOORD[w.toLowerCase().replace(/[^a-z]/g, "")];
  const alle = new Set(woorden.map(kleurOp).filter(Boolean));
  return woorden
    .map((w, i) => {
      const m = /^\{(\d+)\}(.*)$/.exec(w);
      if (!m) return w;
      let k: string | undefined;
      for (let j = i + 2, n = 0; j < woorden.length && n < 3 && !k; j += 2, n++) k = kleurOp(woorden[j]);
      if (!k && alle.size === 1) k = [...alle][0];
      return k ? `{${m[1]}:${k}}${m[2]}` : w;
    })
    .join("");
}
/* "tegelx" = de gewisselde tegelkleur van de gouden les met tegels (TEGELWISSEL, 28 nov 2026). */
const getalKleur = (n: string, naam?: string) => (naam === "tegelx" ? wisselKleur(Number(n)) : (naam && KLEURNAAM[naam]) || getalkleur(Number(n)));

/*
  Gekleurde woorden in de zin van Bliepo (28 oktober 2026, zoals Synthesis): [[b:eerst]] blauw,
  [[g:eraf]] groen, [[r:…]] roze. Dezelfde kleur als het vraagteken in de som of het gekleurde
  woord in het verhaal, zodat het kind ziet wat bij elkaar hoort. Kleuren uit het Bliepo-palet.
*/
export const ACCENT: Record<string, string> = {
  b: "#8fc4ff",
  g: "#7ee0b3",
  r: "#ffa194",
  /* Kloklessen (28 oktober 2026, zoals Synthesis woorden in de kleur van hun wijzer zet): [[u:urenwijzer]] in de koraalkleur van de urenwijzer, [[m:minutenwijzer]] in de petrolkleur van de minutenwijzer, licht genoeg voor de donkere achtergrond. */
  u: "#ffa194",
  m: "#74d3da",
};

/* ---------- waar staat wat ---------- */

/** De torens op het raster: per toren de kolom, de onderste rij en per stuk de hokjes. */
function legTorens(torens: Torenstaat[], rijen: number) {
  const starts = [5, 8, 2];
  const vormen = torens.map((t) => stapel(t.stukken.map((st) => st.n)));
  const hoogtes = vormen.map((v) => Math.max(1, ...v.flat().map((h) => h.r + 1)));
  const hoogst = Math.max(1, ...hoogtes);
  const onder = Math.min(rijen - 1, Math.floor((rijen + hoogst) / 2) - 1);
  return torens.map((t, i) => ({
    toren: t,
    kolom: starts[i] ?? 5,
    hoogte: hoogtes[i],
    boven: onder - hoogtes[i] + 1,
    hokjes: vormen[i],
  }));
}

/** De tegels in de bak: grootte en plek. */
function legBak(tegels: number[]) {
  const ruimte = 14;
  const rijen = tegels.reduce((a, n) => a + hoogte(n), 0);
  const c = Math.max(14, Math.min(40, Math.floor((620 - ruimte * Math.max(0, tegels.length - 1)) / Math.max(1, rijen))));
  const totaal = rijen * c + ruimte * Math.max(0, tegels.length - 1);
  let y = H / 2 - totaal / 2;
  return {
    c,
    plekken: tegels.map((n) => {
      const plek = { n, x: BAK_X - c, y, b: 2 * c, h: hoogte(n) * c };
      y += hoogte(n) * c + ruimte;
      return plek;
    }),
  };
}

/* ---------- kleine tekenstukjes ---------- */

function Hokjes({ n, hokjes, c, h, telVan, tel }: { n: number; hokjes: Hokje[]; c: number; h: number; telVan?: number; tel?: number }) {
  const kleur = TEGELKLEUR[n] ?? "#cccccc";
  const volgorde = [...hokjes].sort((a, b) => a.r - b.r || a.k - b.k);
  return (
    <>
      {hokjes.map((hk) => {
        const nr = telVan !== undefined ? telVan + volgorde.indexOf(hk) + 1 : 0;
        const geteld = !!tel && nr > 0 && nr <= tel;
        return (
          <div
            key={`${hk.k}-${hk.r}`}
            className={s.hokje}
            style={{ left: hk.k * c, top: (h - 1 - hk.r) * c, width: c, height: c, background: kleur }}
          >
            <div className={`${s.gat} ${geteld ? s.geteld : ""}`} style={geteld ? { fontSize: c * 0.32 } : undefined}>
              {geteld ? nr : ""}
            </div>
          </div>
        );
      })}
    </>
  );
}

function Tegel({ n, c }: { n: number; c: number }) {
  return (
    <div style={{ position: "relative", width: 2 * c, height: hoogte(n) * c }}>
      <Hokjes n={n} hokjes={vorm(n)} c={c} h={hoogte(n)} />
    </div>
  );
}

/**
 * Een lesregel in woorden voor BliepoTekst: per gesproken woord één stukje,
 * met de opmaak van de les (gekleurd getal, nadruk); een leesteken plakt aan
 * het woord ervoor.
 */
function zinWoorden(ruw: string, somVast = false): React.ReactNode[] {
  const zin = kleurGetallen(ruw);
  const uit: React.ReactNode[] = [];
  const re = /\[\[([bgrum]):([^\]]+)\]\]([.,!?:]?)|\{(\d+)(?::([a-z]+))?\}([.,!?:]?)|\*([^*]+)\*([.,!?:]?)|(\S+)/g;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(zin))) {
    if (m[1] !== undefined) {
      const woorden = m[2].split(/\s+/);
      woorden.forEach((w, j) =>
        uit.push(
          <span key={i++} style={{ color: ACCENT[m![1]] }}>
            {w}
            {j === woorden.length - 1 ? m![3] : ""}
          </span>,
        ),
      );
      continue;
    }
    const naam = m[5];
    m = [m[0], m[4], m[6], m[7], m[8], m[9]] as unknown as RegExpExecArray;
    if (m[1] !== undefined)
      uit.push(
        <span key={i++}>
          <span className={s.getal} data-eigen={naam ? "" : undefined} style={{ color: getalKleur(m[1], naam), ["--getalkleur" as string]: getalKleur(m[1], naam) }}>
            {m[1]}
          </span>
          {m[2]}
        </span>,
      );
    else if (m[3] !== undefined)
      for (const [j, w] of m[3].split(/\s+/).entries())
        uit.push(
          <em key={i++}>
            {w}
            {j === m[3].split(/\s+/).length - 1 ? m[4] : ""}
          </em>,
        );
    else if (/^[.,!?:]$/.test(m[5]) && uit.length) uit[uit.length - 1] = <span key={i++}>{uit[uit.length - 1]}{m[5]}</span>;
    else uit.push(<span key={i++}>{m[5]}</span>);
  }
  return somVast ? houdSomBijElkaar(uit) : uit;
}

/** Een rekenteken dat los als woord in de zin staat ("7 − 4"). */
const REKENTEKEN = /^[+\-−×÷=]$/;
/** Een getal of een vraagteken in een som, eventueel met leesteken erachter ("4?", "{4}."). */
const SOMDEEL = /^[\d?…]/;

/** De tekst die in een stukje van zinWoorden staat. */
function stukTekst(w: unknown): string {
  if (typeof w === "string" || typeof w === "number") return String(w);
  if (Array.isArray(w)) return w.map(stukTekst).join("");
  if (w && typeof w === "object" && "props" in w) return stukTekst((w as { props: { children?: unknown } }).props.children);
  return "";
}

/*
  Squla-lessen (7 november 2026, opdracht Sara): een som breekt niet meer
  midden over 2 regels ("Hoeveel is 7 − / 4?"). Het woord vóór een rekenteken
  en het rekenteken zelf krijgen data-somvast; in Lesscherm.module.css krijgt
  het woord eromheen dan white-space: nowrap, zodat de spatie erachter geen
  afbreekplek meer is en "7 − 4" altijd op 1 regel blijft. Het aantal woorden
  blijft gelijk (meelezen klopt nog) en dit zit alleen in wat er in beeld
  staat: de zin voor de stem (kaal, metUitspraak) en dus de opgenomen stem en
  zijn sleutel veranderen niet. BliepoTekst zelf (ook van de oude lessen)
  blijft ongewijzigd.
*/
function houdSomBijElkaar(uit: React.ReactNode[]): React.ReactNode[] {
  const tekst = uit.map((w) => stukTekst(w).trim());
  const vast = new Set<number>();
  tekst.forEach((t, k) => {
    if (!REKENTEKEN.test(t)) return;
    if (k > 0 && SOMDEEL.test(tekst[k - 1])) vast.add(k - 1);
    if (k < tekst.length - 1 && SOMDEEL.test(tekst[k + 1])) vast.add(k);
  });
  return uit.map((w, k) => (vast.has(k) ? <span key={`vast-${k}`} data-somvast="">{w}</span> : w));
}

function Zin({ zin: ruw }: { zin: string }) {
  const zin = kleurGetallen(ruw);
  const delen = useMemo(() => {
    const uit: { soort: "woord" | "getal" | "nadruk"; tekst: string; kleur?: string; eigen?: boolean }[] = [];
    const re = /\[\[([bgrum]):([^\]]+)\]\]([.,!?:]?)|\{(\d+)(?::([a-z]+))?\}([.,!?:]?)|\*([^*]+)\*([.,!?:]?)|(\S+)/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(zin))) {
      if (m[1] !== undefined) {
        const k = ACCENT[m[1]];
        for (const w of m[2].split(/\s+/)) uit.push({ soort: "woord", tekst: w, kleur: k });
        if (m[3]) uit.push({ soort: "woord", tekst: m[3] });
        continue;
      }
      const naam = m[5];
      m = [m[0], m[4], m[6], m[7], m[8], m[9]] as unknown as RegExpExecArray;
      if (m[1] !== undefined) uit.push({ soort: "getal", tekst: m[1], kleur: getalKleur(m[1], naam), eigen: Boolean(naam) }, ...(m[2] ? [{ soort: "woord" as const, tekst: m[2] }] : []));
      else if (m[3] !== undefined) uit.push({ soort: "nadruk", tekst: m[3] }, ...(m[4] ? [{ soort: "woord" as const, tekst: m[4] }] : []));
      else uit.push({ soort: "woord", tekst: m[5] });
    }
    return uit;
  }, [zin]);
  let woord = 0;
  return (
    <p>
      {delen.map((d, i) => {
        const plak = /^[.,!?:]$/.test(d.tekst) && d.soort === "woord";
        const vertraging = { animationDelay: `${(plak ? woord : woord++) * 70}ms` };
        const spatie = i < delen.length - 1 && !/^[.,!?:]$/.test(delen[i + 1].tekst) ? " " : "";
        if (d.soort === "getal")
          return (
            <span key={i} className={`${s.woord} ${s.getal}`} data-eigen={d.eigen ? "" : undefined} style={{ ...vertraging, color: d.kleur ?? getalkleur(Number(d.tekst)), ["--getalkleur" as string]: d.kleur ?? getalkleur(Number(d.tekst)) }}>
              {d.tekst}
              {spatie}
            </span>
          );
        if (d.soort === "nadruk")
          return (
            <em key={i} className={s.woord} style={vertraging}>
              {d.tekst}
              {spatie}
            </em>
          );
        return (
          <span key={i} className={s.woord} style={d.kleur ? { ...vertraging, color: d.kleur } : vertraging}>
            {d.tekst}
            {spatie}
          </span>
        );
      })}
    </p>
  );
}

const Pijl = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
    <path d="M10 3v12M4.5 10l5.5 5.5 5.5-5.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Vink = ({ maat = 20 }: { maat?: number }) => (
  <svg width={maat} height={maat} viewBox="0 0 20 20" aria-hidden>
    <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Een tegel als losse lijntekening, voor op de kaart. */
function Lijntegel({ n, x, y, c }: { n: number; x: number; y: number; c: number }) {
  const h = hoogte(n);
  const kleur = TEGELKLEUR[n] ?? "#ffffff";
  return (
    <g transform={`translate(${x} ${y})`} stroke={kleur} strokeWidth="3.2" fill="none" strokeLinejoin="round" strokeLinecap="round">
      {vorm(n).map((hk) => (
        <g key={`${hk.k}-${hk.r}`}>
          <rect x={hk.k * c + 1} y={(h - 1 - hk.r) * c + 1} width={c - 2} height={c - 2} rx="3" transform={`rotate(${(hk.k + hk.r) % 2 ? 1.5 : -1.5} ${hk.k * c + c / 2} ${(h - 1 - hk.r) * c + c / 2})`} />
          <ellipse cx={hk.k * c + c / 2} cy={(h - 1 - hk.r) * c + c / 2} rx={c * 0.2} ry={c * 0.22} />
        </g>
      ))}
    </g>
  );
}

/* ---------- het scherm ---------- */

/**
 * Een les afspelen. `onKlaar` komt één keer per keer spelen, na de kaart.
 * `terugHref`: waar "Stoppen" en "Terug" heen gaan (op de kinderkant).
 */
export function Lesspeler({
  les,
  naam = "",
  onKlaar,
  terugHref,
  tutor = null,
  startbeeld,
  bewerkTekst,
  volgendeHref,
  overzichtHref,
  onderwerpenHref,
  snelEinde,
  leesstand,
}: {
  les: Lesdraaiboek;
  naam?: string;
  onKlaar?: () => void;
  terugHref?: string;
  /** Proef eindscherm (alleen lessen met `eindscherm`): waar "Volgende les" heen gaat; zonder: het lesoverzicht. */
  volgendeHref?: string;
  /** Proef eindscherm: het lesoverzicht (voor "Terug" en als er geen volgende les is); zonder: `terugHref`. */
  overzichtHref?: string;
  /** Waar het kind na het afvinken van de kaart heen gaat (het onderwerpenscherm); zonder: `overzichtHref`. */
  onderwerpenHref?: string;
  /** Alleen de voorbeeldpagina (`&snel=1`): meteen naar het eindscherm (zie Lesgids.snelEinde). */
  snelEinde?: Lesgids["snelEinde"];
  /** Praten met Bliepo (22 oktober 2026): alleen als de ouder het aanzette. */
  tutor?: { groep: number } | null;
  /** Vervangt uitsluitend het voorbeeld tijdens de opgegeven openingszin. */
  startbeeld?: { tekst: string; inhoud: ReactNode };
  /** Alleen in de lokale voorbeeldles: tekstcorrecties door de eigenaar. */
  bewerkTekst?: (bron: string) => void;
  /** Alleen de voorbeeldpagina (`&lezen=1`): elke tekst blijft staan tot de pijl; er wordt niets bewaard of hervat. */
  leesstand?: boolean;
}) {
  const [ronde, setRonde] = useState(0);
  return (
    <Lesscherm
      key={ronde}
      les={les}
      naam={naam}
      opnieuw={() => setRonde((r) => r + 1)}
      onKlaar={onKlaar}
      terugHref={terugHref}
      tutor={tutor}
      startbeeld={startbeeld ?? geldStartbeeld(les.id)}
      bewerkTekst={bewerkTekst}
      volgendeHref={volgendeHref}
      overzichtHref={overzichtHref}
      onderwerpenHref={onderwerpenHref}
      snelEinde={snelEinde}
      leesstand={leesstand}
    />
  );
}

function Lesscherm({
  les,
  naam,
  opnieuw,
  onKlaar,
  terugHref,
  tutor,
  startbeeld,
  bewerkTekst,
  volgendeHref,
  overzichtHref,
  onderwerpenHref,
  snelEinde,
  leesstand = false,
}: {
  les: Lesdraaiboek;
  naam: string;
  opnieuw: () => void;
  onKlaar?: () => void;
  terugHref?: string;
  tutor: { groep: number } | null;
  startbeeld?: { tekst: string; inhoud: ReactNode };
  bewerkTekst?: (bron: string) => void;
  volgendeHref?: string;
  overzichtHref?: string;
  /** Waar het kind na het afvinken van de kaart heen gaat (het onderwerpenscherm); zonder: `overzichtHref`. */
  onderwerpenHref?: string;
  snelEinde?: Lesgids["snelEinde"];
  leesstand?: boolean;
}) {
  const klaarMelding = useRef(onKlaar);
  useEffect(() => {
    klaarMelding.current = onKlaar;
  }, [onKlaar]);
  const [beeld, setBeeld] = useState<Beeld>(BEGIN);
  const handmatigeTekst = Boolean(bewerkTekst) || leesstand;
  const wacht = useRef<Wachters>({});
  const [schaal, setSchaal] = useState(0);
  /*
    Staand scherm (telefoon, tablet rechtop) in het nieuwe ontwerp: het
    speelvlak vult de breedte bovenaan, de ballon met Bliepo staat eronder in
    de vrije ruimte (anders werd alles heel klein).
  */
  const [staand, setStaand] = useState(false);
  /*
    Squla-lessen op een staand scherm (1 november 2026, keuring Plus/Min r4): het speelvlak
    staat in het midden van de ruimte boven de ballon, niet tegen de bovenkant met een leeg
    stuk eronder. Daarvoor meten we de schermhoogte en hoe hoog de ballon met Bliepo is.
  */
  const [schermHoogte, setSchermHoogte] = useState(0);
  const [ballonHoogte, setBallonHoogte] = useState(0);
  const staandVak = useRef<HTMLDivElement>(null);
  const [pauze, setPauze] = useState(false);
  /** Voortgangsbalk (gouden lessen, 15.54): 0 tot 1, of null = geen balk. Gaat nooit terug. */
  const [voortgang, setVoortgang] = useState<number | null>(null);
  /*
    Proef eindscherm en sleutelteller (Sara, 24 november 2026; EINDSCHERM-ONTWERP.md): alleen in lessen met `eindscherm`.
    `sleutels` = wat de teller rechtsboven laat zien; `vliegers` = sleuteltjes die nog onderweg zijn; `eind` = het eindscherm.
  */
  const [sleutels, setSleutels] = useState(0);
  const [tellerTik, setTellerTik] = useState(0);
  /** Het totaal aantal sterren van het kind (teller rechtsboven); +1 zodra de ster van deze les echt nieuw is. */
  const [sterren, setSterren] = useState(0);
  const [sterTik, setSterTik] = useState(0);
  const [vliegers, setVliegers] = useState<number[]>([]);
  const [eind, setEind] = useState<null | { versie: Eindversie; sleutels: number; percentage: number }>(null);
  const afvinkRef = useRef<null | (() => void)>(null);
  const eindDenkRef = useRef<string[]>([]);
  const eindPctRef = useRef(0);
  const snelRef = useRef(snelEinde);
  useEffect(() => {
    if (les.eindscherm) laadEindgeluiden();
    if (les.eindscherm) void haalSterrenTotaal().then((r) => setSterren(r.aantal)).catch(() => {});
  }, [les.eindscherm]);
  const raster = useRef<HTMLDivElement>(null);
  const [sleep, setSleep] = useState<null | { n: number; x: number; y: number; vanX: number; vanY: number }>(null);
  const [gekozen, setGekozen] = useState<number | null>(null);
  const [handGezien, setHandGezien] = useState(false);
  /* Voorkeuren uit de les "Jouw instellingen"; pas na het laden gelezen (geen localStorage op de server). */
  const [voorkeuren, setVoorkeuren] = useState<Lesvoorkeuren | null>(null);

  /*
    F16 (Sara, 18 november 2026; BOUWREGELS 15.37): wacht Bliepo's eerste zin op de eerste tik van het kind (rechtstreekse
    link of herladen: Chrome laat dan nog geen geluid toe), dan staat er alleen de lesachtergrond met de ronde afspeelknop
    (BOUWREGELS 15.38, Sara 19 november 2026; vervangt de zin "Tik op het scherm. Dan begint Bliepo."). Alleen in
    lessen met stemHeelUitpraten (de gouden lessen); in alle andere lessen verandert er niets.
  */
  const wachtOpTik = useSyncExternalStore(abonneerEersteTik, wachtOpEersteTik, () => false);
  /* 15.38 (Sara, 19 november 2026): de afspeelknop voorlopig ALLEEN in de nieuwe gouden lessen (optie stemHeelUitpraten én
     "gouden" in de les-id); in alle andere lessen (ook oude lessen en concepten) verandert er niets. */
  const goudenStart = les.stemHeelUitpraten === true && les.id.includes("-gouden");
  const startTik = goudenStart && wachtOpTik;
  /*
    15.38: tot duidelijk is of de browser geluid toelaat, alleen de lesachtergrond (zonder knop). Anders staat de les bij
    een geplakte link eerst ca. 0,8 s gewoon in beeld en springt daarna de knop erover. Beslist = Bliepo praat (geluid
    mag), of de eerste zin wacht op een tik (dan de knop), of het kind heeft op deze pagina al getikt (via het
    lesoverzicht), of na 4 s als vangnet (dan gewoon de les).
  */
  const [geluidBeslist, setGeluidBeslist] = useState(false);
  useEffect(() => {
    if (!goudenStart) return;
    const kijk = () => {
      if (!navigator.userActivation || navigator.userActivation.hasBeenActive || praatVos() || wachtOpEersteTik()) setGeluidBeslist(true);
    };
    const uit1 = abonneerPraten(kijk);
    const uit2 = abonneerEersteTik(kijk);
    const meteen = setTimeout(kijk, 0);
    const vangnet = setTimeout(() => setGeluidBeslist(true), 4000);
    return () => {
      uit1();
      uit2();
      clearTimeout(meteen);
      clearTimeout(vangnet);
    };
  }, [goudenStart]);
  const startLaag = goudenStart && (startTik || !geluidBeslist);
  /*
    15.40 (Sara, 19 november 2026): het geluidssysteem met vaste plekken (lib/reactiegeluid.ts, public/geluiden/), alleen
    in de nieuwe gouden lessen. Daar vervangt het geluid van de plek "goed-in-een-keer"/"goed-na-hulp" het oude
    goed-belletje (anders 2 geluiden na elkaar). Alle andere lessen: niets veranderd.
  */
  useEffect(() => {
    if (!goudenStart) return;
    zetGeluidenAan(true);
    zetGoedGeluidVervangen(true);
    /* S48 (BOUWREGELS 5.3): Bliepo's scherm rood 1,5 s en groen 1 s, alleen in de gouden lessen (lib/bliepo-scherm.ts). */
    zetKorteSchermkleur(true);
    return () => {
      zetGeluidenAan(false);
      zetGoedGeluidVervangen(false);
      zetKorteSchermkleur(false);
    };
  }, [goudenStart]);

  /* Het vaste speelvlak zo groot als het scherm toelaat. */
  /* De nagebouwde lessen: alleen de bewaarde stem van Ruth, nooit de browserstem; de naam gaat mee voor het naamfragment (28 okt 2026). */
  useEffect(() => {
    /* stemHeelUitpraten (10 nov 2026, alleen de gouden klokles): Bliepo's zinnen worden niet meer afgebroken (lib/stem.ts). Andere lessen: false, zoals altijd. */
    zetLesStem({ alleenServer: les.indeling === "synthesis" && !les.browserstem, naam, heelUitpraten: les.stemHeelUitpraten === true, woordenMee: les.woordenMeeMetStem === true });
    zetLesgeluiden(les.indeling === "synthesis");
    return () => {
      zetLesStem({ alleenServer: false });
      zetLesgeluiden(false);
    };
  }, [les.indeling, les.browserstem, les.stemHeelUitpraten, les.woordenMeeMetStem, naam]);

  useEffect(() => {
    const meet = () => {
      const rechtop = ONTWERP === "nieuw" && window.innerHeight > window.innerWidth;
      setStaand(rechtop);
      setSchermHoogte(window.innerHeight);
      setSchaal(
        rechtop
          ? Math.min(window.innerWidth / (B - 300), (window.innerHeight * 0.52) / (H + (les.indeling === "synthesis" ? 0 : 46)))
          : Math.min(window.innerWidth / B, window.innerHeight / H),
      );
    };
    meet();
    window.addEventListener("resize", meet);
    return () => window.removeEventListener("resize", meet);
  }, [les.indeling]);

  useEffect(() => {
    const vak = staandVak.current;
    if (!staand || !vak) return;
    /* De ballon wordt in zijn vak uitgerekt; meet daarom wat erin staat (ballon, Bliepo, knoppen), elke keer opnieuw. */
    const meet = () => {
      const binnen = vak.firstElementChild;
      if (!binnen) return;
      const vakjes = Array.from(binnen.children)
        .map((d) => d.getBoundingClientRect())
        .filter((r) => r.height > 0);
      /* Alleen groter worden: anders springt het speelvlak bij elke zin op en neer (keuring r5, fout C). */
      if (vakjes.length) {
        const h = Math.max(...vakjes.map((r) => r.bottom)) - Math.min(...vakjes.map((r) => r.top));
        setBallonHoogte((oud) => (h > oud ? h : oud));
      }
    };
    meet();
    const kijker = new ResizeObserver(meet);
    kijker.observe(vak);
    const wijziging = new MutationObserver(meet);
    wijziging.observe(vak, { childList: true, subtree: true, characterData: true });
    return () => {
      kijker.disconnect();
      wijziging.disconnect();
    };
  }, [staand]);

  /* Het draaiboek afspelen. */
  useEffect(() => {
    let levend = true;
    let stopStem: (() => void) | null = null;
    let id = 0;
    /* Eén bron van waarheid binnen deze afspeelronde; het scherm volgt. */
    let staat = BEGIN;
    /* 15.51 (20 nov 2026): true zolang de pijl net is gezet en zijn eigen zin nog niet in beeld staat. */
    let pijlVers = false;
    /* Proef eindscherm: hoeveel sleutels er in deze speelbeurt zijn verdiend (ook als het laatste sleuteltje nog vliegt). */
    let sleutelNr = 0;
    /* Verdergaan waar je was (15.53): de vragen van deze speelbeurt (ook die van vóór het weggaan) en de voortgang. */
    const gemaakt: Hervatstand = { antwoorden: [], denkfouten: [], extra: {} };
    let af = 0;
    const bewaarStapje = () => {
      if (snelRef.current || leesstand || !gemaakt.antwoorden.length) return;
      void bewaarLesStap({ lesId: les.id, af: Math.round(af * 100), stand: gemaakt }).catch(() => {});
    };
    /* "Jouw instellingen" bewaart onderweg, dus steeds opnieuw gelezen. */
    const vk = () => leesVoorkeuren();
    const pas = (f: (b: Beeld) => Beeld) => {
      if (!levend) return;
      staat = f(staat);
      setBeeld(staat);
    };
    const zet = (f: (b: Beeld) => Beeld) => {
      if (!levend) throw STOP;
      pas(f);
    };
    const pauzeer = (ms: number) =>
      new Promise<void>((res, rej) => setTimeout(() => (levend ? res() : rej(STOP)), ms));

    /* Stopt de stem halverwege (tik op de kaart), dan moet de les toch verder: anders blijft hij hangen en telt hij niet als af (28 okt 2026). */
    let spreekAf: (() => void) | null = null;
    /* `stil` (15.47, 19 nov 2026): de eerste `stil` zinnen staan in beeld maar worden niet (opnieuw) gesproken; zo blijft
       de opdracht staan terwijl Bliepo hardop meetelt. Alleen met pijlZoalsSynthesis gebruikt (gids.zegBijOpdracht). */
    const spreekAutomatisch = (zinnen: string[], houdBediening = false, stil = 0) =>
      new Promise<void>((res0) => {
        let gedaan = false;
        const res = () => {
          if (gedaan) return;
          gedaan = true;
          if (spreekAf === res) spreekAf = null;
          res0();
        };
        spreekAf = res;
        /* Bij elke zin opnieuw, zodat een keuze in "Jouw instellingen" meteen zichtbaar is. */
        if (levend) setVoorkeuren(vk());
        /*
          Wacht de les nog op een antwoord (kiezen, een getal, de pijl), dan
          blijven die knoppen staan, ook als Bliepo intussen iets zegt. Anders
          verdwijnen de knoppen terwijl de les erop blijft wachten, en zit het
          kind vast (28 oktober 2026, "Tik op ja of nee" zonder Ja/Nee).
        */
        const wachtOpAntwoord = Boolean(wacht.current.kies || wacht.current.knoppen || wacht.current.getal || wacht.current.somvak || wacht.current.verder);
        /* Met pijlZoalsSynthesis (10 nov 2026, klokles): de eerste zin van het nieuwe stuk staat meteen (gedimd) op de plek van het oude, zonder tussenmoment met een leeg vak. */
        zet((b) => ({ ...b, zinnen, zichtbaar: les.pijlZoalsSynthesis && zinnen.length ? stil + 1 : 0, praat: zinnen.length > 0, bediening: houdBediening || wachtOpAntwoord ? b.bediening : null, pijlWacht: false }));
        /* De pijl staat nu bij zijn eigen zin; komt er hierna een geluid, dan blijft hij gewoon staan (15.51, zie `zeg`). */
        pijlVers = false;
        if (zinnen.length === 0) return res();
        stopStem?.();
        /* Alleen met woordenMeeMetStem (F10, 11 nov 2026): de eerste zin is al onderweg naar de stem, dus gedimd laten (niet na 2,5 tel in 1 keer wit). Zonder de optie doet dit niets. */
        meldStemOnderweg(metUitspraak(kaal(lesTekst(les.id, zinnen[stil] ?? zinnen[0])), naam, vk()));
        /* Eerst Bliepo in beeld, dan pas zijn stem (26 oktober 2026, lib/bliepo-in-beeld.ts). */
        void wachtOpBliepo().then(() => {
          if (!levend || staat.zinnen !== zinnen) return res();
          stopStem = zegNaElkaar(
            zinnen.slice(stil).map((z) => metUitspraak(kaal(lesTekst(les.id, z)), naam, vk())),
            (i) => pas((b) => (b.zinnen === zinnen ? { ...b, zichtbaar: Math.max(b.zichtbaar, i + 1 + stil) } : b)),
            () => {
              if (!levend) return;
              pas((b) => (b.zinnen === zinnen ? { ...b, zichtbaar: zinnen.length, praat: false } : b));
              setTimeout(res, 300);
            },
            true,
          );
        });
      });

    // Alleen de lokale beheerweergave: elke tekst blijft staan, ook zonder stem.
    // Meerdere zinnen in één zeg-aanroep krijgen ieder hun eigen pijlklik.
    let breekBeheerstapAf: (() => void) | undefined;
    let beheerRij = Promise.resolve();
    const spreekBeheer = async (zinnen: string[], houdBediening: boolean) => {
      if (!zinnen.length) return spreekAutomatisch(zinnen, houdBediening);
      /* Doorklikken om te lezen (`&lezen=1`): alle zinnen van 1 stuk staan meteen helemaal in beeld, 1 klik per stuk. Zin
         voor zin leek het alsof dezelfde tekst 2 keer verscheen (Sara, 29 november 2026). */
      for (let index = leesstand ? zinnen.length - 1 : 0; index < zinnen.length; index++) {
        await new Promise<void>((resolve, reject) => {
          if (!levend) return reject(STOP);
          stopStem?.();
          stopPraten();
          const verder = () => {
            if (!levend || wacht.current.beheertekst !== verder) return;
            wacht.current.beheertekst = undefined;
            breekBeheerstapAf = undefined;
            stopStem?.();
            stopPraten();
            pas((b) => ({ ...b, beheerVolgende: false, praat: false }));
            resolve();
          };
          breekBeheerstapAf = () => reject(STOP);
          wacht.current.beheertekst = verder;
          setVoorkeuren(vk());
          const wachtOpAntwoord = Boolean(wacht.current.kies || wacht.current.knoppen || wacht.current.getal || wacht.current.somvak || wacht.current.verder);
          zet((b) => ({ ...b, zinnen, zichtbaar: index + 1, praat: true, beheerVolgende: true, bediening: houdBediening || wachtOpAntwoord ? b.bediening : null, pijlWacht: false }));
          pijlVers = false;
          void wachtOpBliepo().then(() => {
            if (!levend || wacht.current.beheertekst !== verder) return;
            stopStem = zegNaElkaar(
              (leesstand ? zinnen : [zinnen[index]]).map((z) => metUitspraak(kaal(lesTekst(les.id, z)), naam, vk())),
              () => {},
              () => {
                if (levend && wacht.current.beheertekst === verder) pas((b) => ({ ...b, praat: false }));
              },
              true,
            );
          });
        });
      }
    };
    const spreek = (zinnen: string[], houdBediening = false): Promise<void> => {
      if (!handmatigeTekst) return spreekAutomatisch(zinnen, houdBediening);
      beheerRij = beheerRij.then(() => spreekBeheer(zinnen, houdBediening));
      return beheerRij;
    };

    /* Na een tik is een aanwijszin ("Tik dan op de pijl.") voorbij: die gaat weg, zodat het scherm geen oude stap laat zien. */
    const wegMetAanwijszin = (b: { zinnen: string[] }) => {
      const z = wacht.current.wijsZinnen;
      wacht.current.wijsZinnen = undefined;
      return z && b.zinnen === z ? { zinnen: [] as string[], zichtbaar: 0, praat: false } : {};
    };

    /*
      Groep 3 leest nog niet (28 oktober 2026, opdracht eigenaar): in de nagebouwde
      lessen benoemt Bliepo elke knop de eerste keer dat hij in de les verschijnt,
      ook waar Synthesis dat niet doet. De knop pulseert terwijl Bliepo hem noemt;
      daarna staat zijn vraag weer in beeld. Tikt het kind al eerder, dan stopt hij.
      De zinnen staan ook in scripts/stemlessen.mjs (BENOEM), voor de stem van Ruth.
    */
    const benoemd = new Set<string>();
    const benoemAan = les.indeling === "synthesis";
    const zichtbaar = (knop: string) =>
      typeof document !== "undefined" &&
      [...document.querySelectorAll<HTMLElement>(`[data-knop="${CSS.escape(knop)}"]`)].some((el) => el.getBoundingClientRect().width > 2);
    const benoem = async (stappen: { knop: string; zin: string }[]) => {
      if (!benoemAan) return;
      /* Wacht tot Bliepo uitgesproken is en de knoppen in beeld staan. */
      await pauzeer(200);
      while (levend && staat.praat) await pauzeer(150);
      if (!zichtbaar("handje") || benoemd.has(BENOEM.handje)) {
        /* niets extra */
      } else stappen = [...stappen, { knop: "handje", zin: BENOEM.handje }];
      /* Alleen knoppen die echt in beeld staan (een les kan "Weet ik niet" verbergen of elders zetten). */
      const nieuw = stappen.filter((st) => !benoemd.has(st.zin) && (!st.knop || zichtbaar(st.knop)));
      if (!nieuw.length) return;
      const bediening = staat.bediening;
      const vorige = staat.zinnen;
      for (const st of nieuw) {
        if (!levend || staat.bediening !== bediening) break;
        benoemd.add(st.zin);
        const z = [st.zin];
        wacht.current.wijsZinnen = z;
        pas((b) => ({ ...b, aanwijs: st.knop || null }));
        await spreek(z, true);
        await pauzeer(250);
      }
      pas((b) => {
        const eigen = b.zinnen.length === 1 && nieuw.some((st) => st.zin === b.zinnen[0]);
        return { ...b, aanwijs: null, ...(eigen && vorige.length ? { zinnen: vorige, zichtbaar: vorige.length, praat: false } : {}) };
      });
    };
    const benoemStil = (stappen: { knop: string; zin: string }[]) => void benoem(stappen).catch(() => {});

    /*
      DE GOED/FOUT-REACTIE VAN DE GOUDEN LESSEN (Sara, 19 november 2026; BOUWREGELS 15.39 en 15.40). Alleen in de nieuwe
      gouden lessen (stemHeelUitpraten én "-gouden" in de id, zoals de afspeelknop van 15.38); andere lessen: niets anders.
      Elke gouden les meldt een antwoord met bliepoScherm("goed"/"fout") (groen 1 s / rood 1,5 s) en zegt daarna zijn
      reactie met l.zeg. Hier, op 1 plek voor alle gouden lessen:
        - eerst het geluid van de plek (nog-niet-goed, goed-in-een-keer of goed-na-hulp); Bliepo's zin start pas na het
          geluid (hooguit ±0,55 s later, lib/reactiegeluid.ts MAX_WACHT_MS);
        - stilte bij goed (15.39): is de zin na goed een gewone lofreactie in 1 keer (stilte-bij-goed.ts isLofReactie) en
          kiest de stiltekiezer stilte, dan blijft Bliepo stil: alleen het groene scherm, zijn tekstvak wordt leeg, en na
          1 s gaat de les gewoon door met de volgende vraag (F16). Na hulp of een tweede poging altijd een zin.
      Komt er binnen 60 ms na goed geen zin (de les zegt zelf niets), dan klinkt alleen het geluid en telt dat als "zonder
      zin" (zodat er nooit 2 keer achter elkaar niets gezegd wordt).
    */
    const reactieAan = les.stemHeelUitpraten === true && les.id.includes("-gouden");
    const stilte = maakStilteKiezer();
    const lofHerhaling = maakLofHerhaling();
    const GROEN_MS = 1000;
    let foutSindsGoed = false;
    let wachtGoed: { fout: boolean; t: number; timer: ReturnType<typeof setTimeout> } | null = null;
    let geluidBezig: Promise<void> | null = null;
    const reactieLog = (x: Record<string, unknown>) => {
      if (typeof window === "undefined") return;
      const w = window as unknown as { __stilte?: unknown[] };
      (w.__stilte ??= []).push({ t: Math.round(performance.now()), ...x });
    };
    const speelReactie = (plek: Geluidsplek) => {
      if (!magGeluidSpelen()) {
        void speelGeluid(plek);
        return;
      }
      const deze: Promise<void> = speelGeluid(plek).then(() => {
        if (geluidBezig === deze) geluidBezig = null;
      });
      geluidBezig = deze;
    };
    const goedZonderZin = (w: { fout: boolean }) => {
      stilte.goedZonderZin();
      reactieLog({ soort: "geen-zin", naHulp: w.fout });
      speelReactie(w.fout ? "goed-na-hulp" : "goed-in-een-keer");
    };
    const stopReactie = reactieAan
      ? abonneerBliepoScherm(() => {
          if (!levend) return;
          const m = huidigeBliepoScherm();
          if (!m) return;
          /* Voor de meting van 15.51 (scripts/bliepo-gedrag-meter.js): wanneer het scherm groen of rood werd. Alleen een logboek. */
          ((window as unknown as { __scherm?: unknown[] }).__scherm ??= []).push({ t: Math.round(performance.now()), soort: m.soort });
          if (wachtGoed) {
            const w = wachtGoed;
            wachtGoed = null;
            clearTimeout(w.timer);
            goedZonderZin(w);
          }
          if (m.soort === "fout") {
            foutSindsGoed = true;
            speelReactie("nog-niet-goed");
            return;
          }
          const w = {
            fout: foutSindsGoed,
            t: performance.now(),
            timer: setTimeout(() => {
              if (wachtGoed !== w || !levend) return;
              wachtGoed = null;
              goedZonderZin(w);
            }, 60),
          };
          foutSindsGoed = false;
          wachtGoed = w;
        })
      : () => {};

    const gids: Lesgids = {
      lesId: les.id,
      naam,
      ...(les.pijlZoalsSynthesis
        ? {
            voortgang: (f: number | null) => {
              if (f !== null) af = Math.max(af, Math.max(0, Math.min(1, f)));
              setVoortgang((v) => (f === null ? null : Math.max(v ?? 0, Math.max(0, Math.min(1, f)))));
            },
          }
        : {}),
      ...(les.eindscherm
        ? {
            stap: (vraag: string, uit: HervatUitkomst, denkfouten: readonly string[]) => {
              if (!levend || gemaakt.antwoorden.some((a) => a[0] === vraag)) return;
              gemaakt.antwoorden.push([vraag, uit]);
              gemaakt.denkfouten.push(...denkfouten);
              bewaarStapje();
            },
            onthoud: (sleutel: string, waarde: string | number) => {
              gemaakt.extra[sleutel] = waarde;
              bewaarStapje();
            },
          }
        : {}),
      /* Proef eindscherm (24 nov 2026): de sleutelteller en het eindscherm, alleen in lessen met `eindscherm`. */
      ...(les.eindscherm
        ? {
            snelEinde: snelRef.current,
            sleutel: () => {
              if (!levend) return;
              const nr = ++sleutelNr;
              setVliegers((v) => [...v, nr]);
              setTimeout(() => {
                if (!levend) return;
                setVliegers((v) => v.filter((x) => x !== nr));
                setSleutels((n) => n + 1);
                setTellerTik((n) => n + 1);
                speelLesgeluid("sleutel");
              }, 900);
            },
            eindscherm: (r) => {
              zet((b) => ({ ...b, bediening: null, kaart: null, som: null, hand: false }));
              eindDenkRef.current = r?.denkfouten ?? [];
              eindPctRef.current = r?.percentage ?? 0;
              setEind({ versie: leesEindversie(), sleutels: sleutelNr, percentage: r?.percentage ?? 0 });
              /* De ster voor het afmaken (15.52): 1 keer per les per kind, stil zonder gekozen kind. Niet bij de snelle test. */
              if (!snelRef.current && !leesstand)
                void bewaarLesAfgemaakt(les.id)
                  .then((r) => {
                    if (r.nieuweSter && levend) {
                      setSterren((n) => n + 1);
                      setSterTik((n) => n + 1);
                    }
                  })
                  .catch(() => {});
            },
            /* Na Bliepo's eindzin (26 nov 2026): de leerzin hardop, dan "Tik op de kaart om hem af te vinken.", de kaart licht
               zacht op en wacht op de tik. Na de tik: vinkje en kleur (les-kleuren.ts), het resultaat wordt bewaard, even
               kijken en dan terug naar de onderwerpen. Niet met `?blijf=1` (voor schermfoto's en de speelcontrole):
               daar blijft het eindscherm staan. De snelle test (`snel`) gaat wel terug, maar bewaart niets. */
            eindAfsluiten: async () => {
              for (let i = 0; i < 60 && levend && !document.querySelector("[data-eind-kaart]"); i++) await new Promise((r) => setTimeout(r, 100));
              if (!levend) return;
              if (les.eindLeerzin) await spreek([les.eindLeerzin]);
              if (!levend) return;
              const getikt = new Promise<void>((klaar) => {
                afvinkRef.current = klaar;
              });
              if (les.eindKaartZin) void spreek([les.eindKaartZin]);
              await getikt;
              if (!levend) return;
              await new Promise((r) => setTimeout(r, 2600));
              const blijf = (() => {
                try {
                  return new URLSearchParams(window.location.search).get("blijf") === "1";
                } catch {
                  return false;
                }
              })();
              if (!levend || blijf) return;
              /* De snelle test bewaart niets: dan laat het onderwerpenscherm het percentage van de test zien (`?demo=`). */
              const doel = onderwerpenHref ?? overzichtHref ?? terugHref ?? "/alle-lessen.html";
              window.location.href = snelRef.current && onderwerpenHref ? `${doel}?demo=${eindPctRef.current}` : doel;
            },
          }
        : {}),
      ...(les.vraagBoven || les.opdrachtInVlak ? { opdracht: (tekst: string | null) => zet((b) => ({ ...b, opdracht: tekst })) } : {}),
      /* Nergens meer "Tik op het vinkje." (30 oktober 2026, opdracht eigenaar: in alle lessen). */
      zeg: (...zinnen) => {
        const z = lofHerhaling(zinnen.filter((zin) => zin && !/vinkje/i.test(zin)));
        /* Bleef er niets over, dan blijft de vorige zin van Bliepo gewoon staan. */
        const gewoon = () => (z.length || !zinnen.length ? spreek(z) : Promise.resolve());
        if (!reactieAan) return gewoon();
        /* 15.39/15.40: de reactie op een goed antwoord (zie boven). */
        if (wachtGoed && z.length) {
          const w = wachtGoed;
          wachtGoed = null;
          clearTimeout(w.timer);
          const lof = isLofReactie(z);
          /* Lof uit het gedeelde rijtje = goed in 1 keer (na een fout zegt een gouden les alleen een bevestiging). */
          const naHulp = w.fout || !lof;
          const stil = stilte.goed({ naHulp, magStil: lof });
          speelReactie(!lof && w.fout ? "goed-na-hulp" : "goed-in-een-keer");
          reactieLog({ soort: stil ? "stil" : "zin", naHulp, lof, zin: z.join(" ") });
          if (stil) {
            /* Alleen het groene scherm: Bliepo's tekstvak leeg, en na het groen (1 s) gaat de les door. */
            const rest = Math.max(0, GROEN_MS - (performance.now() - w.t));
            /* 15.51 (20 nov 2026): koos het kind al terwijl Bliepo de vraag nog voorlas, dan stopt die stem nu ook (zoals bij
               een reactie met zin); anders las hij de vraag verder voor bij een leeg tekstvak. */
            stopStem?.();
            stopPraten();
            return spreek([]).then(() => pauzeer(rest));
          }
        }
        /* Eerst het geluid, dan pas Bliepo's zin. Zolang staat de pijl er nog niet (15.51): anders stond hij ±0,5 s onder de
           oude vraag, vóór Bliepo's reactie in beeld kwam (de pijl komt tegelijk met de tekst, PIJL-KLOK.md punt 3). */
        /* Stond de pijl er al (onder een gewoon stuk tekst), dan blijft hij staan tot de nieuwe zin er is (Sara, 20 nov 2026,
           eindkeuring Vormen: de pijl verdween ±0,5 s onder "Kom, ik leg de andere stukjes erbij." en kwam dan terug). */
        if (geluidBezig) {
          pas((b) => (!pijlVers && b.bediening?.soort === "verder" && b.zichtbaar > 0 && !b.pijlWacht ? b : { ...b, pijlWacht: true }));
          return geluidBezig.then(() => (levend ? gewoon() : Promise.reject(STOP)));
        }
        return gewoon();
      },
      /* 15.47 (19 nov 2026): hardop meetellen terwijl de opdracht bovenaan in Bliepo's tekstvak blijft staan. */
      zegBijOpdracht: (opdracht, ...zinnen) => {
        const z = zinnen.filter((zin) => zin && !/vinkje/i.test(zin));
        const op = (typeof opdracht === "string" ? [opdracht] : [...opdracht]).filter((zin) => zin && !/vinkje/i.test(zin));
        if (!les.pijlZoalsSynthesis || handmatigeTekst || !op.length || !z.length || wachtGoed) return gids.zeg(...zinnen);
        const doe = () => spreekAutomatisch([...op, ...z], false, op.length);
        if (reactieAan && geluidBezig) return geluidBezig.then(() => (levend ? doe() : Promise.reject(STOP)));
        return doe();
      },
      wijsAan: async (knop, ...zinnen) => {
        /*
          Heeft het kind al geantwoord (de les wacht nergens meer op en de knop is weg), dan wijst Bliepo
          hem niet meer aan: anders zegt hij "Tik dan op het vraagteken." zonder vraagteken (29 okt 2026, speelcontrole).
        */
        const w = wacht.current;
        if (!w.kies && !w.knoppen && !w.getal && !w.somvak && !w.verder && !zichtbaar(knop)) return;
        zet((b) => ({ ...b, aanwijs: knop }));
        try {
          /*
            De pijl legt Bliepo niet steeds opnieuw uit (30 oktober 2026, opdracht eigenaar):
            nieuwe kinderen krijgen dat aan het begin van de site uitgelegd. De pijl licht
            alleen even op.
          */
          /* Ook "Tik daarna op het vinkje." en dergelijke niet meer (30 oktober 2026, opdracht eigenaar). */
          /*
            En ook niet meer "Weet je het niet? Tik dan op het vraagteken." of "Tik dan op de knop: Weet ik niet."
            (30 oktober 2026, opdracht eigenaar; Synthesis zegt dat ook niet). De knop licht alleen even op.
          */
          const stil =
            knop === "verder" ||
            knop === "weetniet" ||
            knop === "hulpvlak" ||
            zinnen.some((zin) => /vinkje|weet je het niet|weet ik niet|hulp nodig|vind je het lastig|kun je dit nog niet/i.test(zin ?? ""));
          const z = stil ? [] : zinnen.filter(Boolean);
          /* Zonder zinnen alleen aanwijzen: de vraag van Bliepo blijft dan staan (anders was zijn tekst leeg naast de keuzes). */
          const vorige = staat.zinnen;
          if (z.length) {
            wacht.current.wijsZinnen = z;
            await spreek(z, true);
          }
          await pauzeer(500);
          /* Daarna staat de vraag van Bliepo weer in beeld (niet de aanwijzing), zodat het scherm laat zien wat er gevraagd wordt. */
          if (z.length && vorige.length) pas((b) => (b.zinnen === z ? { ...b, zinnen: vorige, zichtbaar: vorige.length, praat: false } : b));
        } finally {
          pas((b) => ({ ...b, aanwijs: null }));
        }
      },
      getal: () =>
        new Promise((res) => {
          zet((b) => ({ ...b, bediening: { soort: "getal" } }));
          /* "Typ het getal. Tik dan op het vinkje." niet meer (30 oktober 2026, opdracht eigenaar). */
          wacht.current.getal = (v) => {
            wacht.current.getal = undefined;
            pas((b) => ({ ...b, bediening: null, ...wegMetAanwijszin(b) }));
            res(v);
          };
        }),
      knoppen: (welke) =>
        new Promise((res) => {
          zet((b) => ({ ...b, bediening: { soort: "knoppen", welke } }));
          benoemStil(welke.map((k) => ({ knop: k, zin: BENOEM[k] })));
          wacht.current.knoppen = (v) => {
            wacht.current.knoppen = undefined;
            speelLesgeluid("beurt");
            pas((b) => ({ ...b, bediening: null, ...wegMetAanwijszin(b) }));
            res(v);
          };
        }),
      kies: (opties, instel) =>
        new Promise((res) => {
          zet((b) => ({ ...b, bediening: { soort: "kies", opties, instel } }));
          /*
            De keuzes zelf benoemt Bliepo niet meer (30 oktober 2026, opdracht eigenaar):
            het kind laat ze voorlezen met de muis, lang indrukken of het luidsprekertje
            (keuzestem.tsx). Het vraagteken en het vinkje noemt hij nog wel de eerste keer.
          */
          benoemStil([
            /* Ook het vraagteken noemt Bliepo niet meer (30 oktober 2026, opdracht eigenaar). */
            /* Het vinkje noemt Bliepo niet meer (30 oktober 2026, opdracht eigenaar: onnodig). */
          ]);
          /*
            De keuzes worden niet voorgelezen (22 oktober 2026, opdracht
            eigenaar): Bliepo leest alleen de vraag, de uitleg en zijn reacties
            voor. Tot dan las hij ze voor als het kind dat in "Zo werkt het"
            had gekozen (`keuzesVoorlezen`); die keuze wordt nog wel bewaard.
          */
          wacht.current.kies = (v) => {
            wacht.current.kies = undefined;
            speelLesgeluid("beurt");
            pas((b) => ({ ...b, bediening: null, ...wegMetAanwijszin(b) }));
            res(v);
          };
        }),
      verder: () =>
        new Promise((res) => {
          /* 15.51: is dit een NIEUWE pijl (er stond er geen), dan hoort hij bij de zin die nog komt (zie `zeg`: hij wacht op het geluid). */
          if (staat.bediening?.soort !== "verder") pijlVers = true;
          zet((b) => ({ ...b, bediening: { soort: "verder" } }));
          /* De pijl wordt niet meer benoemd (30 oktober 2026, opdracht eigenaar). */
          wacht.current.verder = () => {
            wacht.current.verder = undefined;
            speelLesgeluid("beurt");
            /* Alleen met pijlZoalsSynthesis (gouden klokles, 10 nov 2026): een tik breekt de stem meteen af, zoals Synthesis. */
            if (les.pijlZoalsSynthesis) {
              stopStem?.();
              stopPraten();
              pas((b) => ({ ...b, praat: false, zichtbaar: b.zinnen.length }));
              spreekAf?.();
            }
            pas((b) => ({ ...b, bediening: null, ...wegMetAanwijszin(b) }));
            res();
          };
        }),
      verderWeg: () => {
        if (!wacht.current.verder) return;
        wacht.current.verder = undefined;
        pas((b) => (b.bediening?.soort === "verder" ? { ...b, bediening: null } : b));
      },
      bak: (tegels, opties = {}) => zet((b) => ({ ...b, bak: { tegels, om: !!opties.om, slot: [] } })),
      uitBak: (n) => zet((b) => ({ ...b, bak: { ...b.bak, tegels: b.bak.tegels.filter((t) => t !== n) } })),
      slot: (n) => zet((b) => ({ ...b, bak: { ...b.bak, slot: [...b.bak.slot, n] } })),
      pak: (opties = {}) =>
        new Promise((res) => {
          zet((b) => ({ ...b, bakActief: true, hand: !!opties.hand }));
          const klok = opties.hulp
            ? setTimeout(() => {
                if (levend && wacht.current.pak) void spreek(opties.hulp!).catch(() => {});
              }, 12000)
            : undefined;
          wacht.current.pak = (n) => {
            clearTimeout(klok);
            wacht.current.pak = undefined;
            pas((b) => ({ ...b, bakActief: false, hand: false }));
            res(n);
          };
        }),
      leg: (n, opties = {}) =>
        zet((b) => {
          const stuk = { id: ++id, n };
          const torens = b.torens.filter((t) => t.stukken.some((st) => !st.weg));
          if (opties.naast || torens.length === 0) return { ...b, tel: 0, torens: [...torens, { id: ++id, stukken: [stuk] }] };
          const laatste = torens[torens.length - 1];
          return { ...b, tel: 0, torens: [...torens.slice(0, -1), { ...laatste, stukken: [...laatste.stukken, stuk] }] };
        }),
      haalWeg: async () => {
        zet((b) => {
          const t = b.torens[b.torens.length - 1];
          if (!t) return b;
          const stukken = t.stukken.map((st, i) => (i === t.stukken.length - 1 ? { ...st, weg: true } : st));
          return { ...b, torens: [...b.torens.slice(0, -1), { ...t, stukken }] };
        });
        await pauzeer(420);
        zet((b) => ({
          ...b,
          torens: b.torens
            .map((t) => ({ ...t, stukken: t.stukken.filter((st) => !st.weg) }))
            .filter((t) => t.stukken.length > 0),
        }));
      },
      leeg: async () => {
        zet((b) => ({ ...b, torens: b.torens.map((t) => ({ ...t, stukken: t.stukken.map((st) => ({ ...st, weg: true })) })) }));
        await pauzeer(420);
        zet((b) => ({ ...b, torens: [], tel: 0 }));
      },
      draai: async () => {
        zet((b) => ({ ...b, tel: 0, torens: b.torens.map((t) => ({ ...t, draait: true })) }));
        await pauzeer(950);
        zet((b) => ({ ...b, torens: b.torens.map((t) => ({ ...t, draait: false, stukken: [...t.stukken].reverse() })) }));
      },
      tel: async () => {
        const totaal = staat.torens.reduce((a, t) => a + t.stukken.reduce((x, st) => x + st.n, 0), 0);
        for (let i = 1; i <= totaal; i++) {
          zet((b) => ({ ...b, tel: i }));
          await pauzeer(420);
        }
        await pauzeer(300);
      },
      som: (delen) => zet((b) => ({ ...b, som: delen })),
      somVak: ((index: number) =>
        new Promise<number | null>((res) => {
          zet((b) => ({
            ...b,
            som: b.som?.map((d, i) => (i === index && d.t === "vak" ? { t: "vak" } : d)) ?? null,
            bediening: { soort: "somvak", index },
          }));
          wacht.current.somvak = (v) => {
            wacht.current.somvak = undefined;
            pas((b) => ({
              ...b,
              bediening: null,
              som: b.som?.map((d, i) => (i === index && d.t === "vak" && v !== null ? { t: "vak", waarde: String(v) } : d)) ?? null,
            }));
            res(v);
          };
        })) as Lesgids["somVak"],
      kaart: () =>
        new Promise((res) => {
          zet((b) => ({ ...b, kaart: { afgevinkt: false }, som: null }));
          wacht.current.kaart = () => {
            wacht.current.kaart = undefined;
            stopPraten();
            pas((b) => ({ ...b, praat: false, zichtbaar: b.zinnen.length }));
            spreekAf?.();
            pas((b) => ({ ...b, kaart: { afgevinkt: true } }));
            setTimeout(res, 900);
          };
        }),
      stopLes: () =>
        new Promise<never>((_, rej) => {
          /* Zonder kaart en zonder klaarmelding: de les telt niet als af (zoals Synthesis bij "pauze"). */
          pas((b) => ({ ...b, bediening: null, kaart: null, klaar: true }));
          rej(STOP);
        }),
      wacht: pauzeer,
      vlak: (comp, props) => zet((b) => ({ ...b, vlak: comp ? { comp: comp as Vlak, props: props ?? {} } : null })),
      pasVlakAan: (props) => zet((b) => (b.vlak ? { ...b, vlak: { ...b.vlak, props: { ...b.vlak.props, ...props } } } : b)),
      wachtOpVlak: <G extends Vlakgebeurtenis = Vlakgebeurtenis>(soort?: string | string[]) =>
        new Promise<G>((res, rej) => {
          if (!levend) return rej(STOP);
          const soorten = soort === undefined ? null : Array.isArray(soort) ? soort : [soort];
          wacht.current.vlak = (g) => {
            if (soorten && !soorten.includes(g.soort)) return;
            wacht.current.vlak = undefined;
            /*
              Stond er alleen "Weet ik niet" naast de tik in het vlak (kies([])),
              dan hoort die bij deze beurt: weg ermee, anders blijft er een dode
              knop staan waar de les niet meer op reageert (28 oktober 2026).
            */
            if (wacht.current.kies && staat.bediening?.soort === "kies" && staat.bediening.opties.length === 0) {
              wacht.current.kies = undefined;
              pas((b) => ({ ...b, bediening: null }));
            }
            if (wacht.current.knoppen && staat.bediening?.soort === "knoppen") {
              wacht.current.knoppen = undefined;
              pas((b) => ({ ...b, bediening: null }));
            }
            /* Het handje in de toets (28 oktober 2026, gedrag Synthesis) breekt de beurt af: de keuzes van deze beurt gaan weg. */
            if (g.soort === "handje" && wacht.current.kies) {
              wacht.current.kies = undefined;
              pas((b) => ({ ...b, bediening: null }));
            }
            res(g as G);
          };
        }),
    };

    laadVoorwerpen(les.voorwerpen)
      .then(async () => {
        if (!levend) return;
        if (les.eindscherm && !snelRef.current && !leesstand) {
          const start = await haalLesStart(les.id).catch(() => null);
          if (!levend) return;
          if (start?.stand) {
            gids.hervat = start.stand;
            gids.openingsZin = terugzin("verder");
            gemaakt.antwoorden.push(...start.stand.antwoorden);
            gemaakt.denkfouten.push(...start.stand.denkfouten);
            Object.assign(gemaakt.extra, start.stand.extra);
            /* Deze beurt begon zonder uitleg (15.60): bij verdergaan blijft dat zo. */
            if (start.stand.extra.zonderUitleg) gids.zonderUitleg = true;
            /* De sleutels die al verdiend waren in deze beurt staan weer op de teller (een terugkomende vraag gaf er geen). */
            sleutelNr = start.stand.antwoorden.filter((a) => a[1] === "goed" && !a[0].endsWith("-terug") && !a[0].startsWith("uitleg-")).length;
            setSleutels(sleutelNr);
          } else if (start && start.eerder !== null) {
            gids.openingsZin = terugzin(start.eerder >= BESTE_VANAF ? "perfect" : "opnieuw");
            /* Eerder met de beste kleur: meteen oefenen, zoals Synthesis (15.60). */
            if (start.eerder >= BESTE_VANAF) {
              gids.zonderUitleg = true;
              gemaakt.extra.zonderUitleg = 1;
            }
          }
        }
        return les.speel(gids);
      })
      .then(() => {
        if (!levend) return;
        pas((b) => ({ ...b, klaar: true }));
        klaarMelding.current?.();
      })
      .catch((fout) => {
        if (fout !== STOP) throw fout;
      });

    return () => {
      levend = false;
      stopReactie();
      if (wachtGoed) clearTimeout(wachtGoed.timer);
      breekBeheerstapAf?.();
      stopStem?.();
      stopPraten();
      wacht.current = {};
    };
  }, [les, naam, handmatigeTekst, leesstand]);

  /* ---------- tegels slepen en tikken ---------- */

  const opRaster = useCallback((x: number, y: number) => {
    const r = raster.current?.getBoundingClientRect();
    return !!r && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
  }, []);

  const meldVlak = useCallback((g: Vlakgebeurtenis) => {
    if (!wacht.current.beheertekst) wacht.current.vlak?.(g);
  }, []);

  const zetNeer = useCallback((n: number) => {
    setGekozen(null);
    wacht.current.pak?.(n);
  }, []);

  useEffect(() => {
    if (!sleep) return;
    const beweeg = (e: PointerEvent) => setSleep((v) => (v ? { ...v, x: e.clientX, y: e.clientY } : v));
    const los = (e: PointerEvent) => {
      const bewogen = Math.hypot(e.clientX - sleep.vanX, e.clientY - sleep.vanY) > 8;
      if (bewogen && opRaster(e.clientX, e.clientY)) zetNeer(sleep.n);
      else if (!bewogen) setGekozen((g) => (g === sleep.n ? null : sleep.n));
      setSleep(null);
    };
    window.addEventListener("pointermove", beweeg);
    window.addEventListener("pointerup", los);
    return () => {
      window.removeEventListener("pointermove", beweeg);
      window.removeEventListener("pointerup", los);
    };
  }, [sleep, opRaster, zetNeer]);

  /* ---------- tekenen ---------- */

  const { y: rasterY, rijen } = rasterMaat(!!beeld.som);
  const torens = legTorens(beeld.torens, rijen);
  const bak = legBak(beeld.bak.tegels);
  const praatTegel = beeld.bakActief;
  /* Waar het tellen per stuk begint: alle stukken ervoor bij elkaar. */
  const telStart = new Map<number, number>();
  torens.reduce((a, { toren }) => toren.stukken.reduce((x, st) => (telStart.set(st.id, x), x + st.n), a), 0);

  const eersteBak = bak.plekken.find((p) => !beeld.bak.slot.includes(p.n));
  const handStijl = eersteBak
    ? ({
        left: 0,
        top: 0,
        "--van-x": `${eersteBak.x + eersteBak.b / 2}px`,
        "--van-y": `${eersteBak.y + eersteBak.h / 2}px`,
        "--naar-x": `${RASTER_X + 6 * CEL}px`,
        "--naar-y": `${rasterY + (rijen / 2) * CEL}px`,
      } as CSSProperties)
    : undefined;

  const b = beeld.beheerVolgende ? null : beeld.bediening;
  const geldIntroductie = les.id === "squla-geld-geldmachine-1" &&
    (beeld.vlak?.props as { introductie?: boolean } | undefined)?.introductie;
  const toonStartbeeld = !!startbeeld && !beeld.opdracht && !beeld.kaart && !beeld.klaar &&
    (geldIntroductie || beeld.zinnen.length === 0 || beeld.zinnen.includes(startbeeld.tekst));

  const nieuw = ONTWERP === "nieuw";
  /* Staand scherm, andere lessen (29 okt 2026, overlapcontrole): de naam- en pauzebalk boven het speelvlak, niet over de cijfertegels. */
  const pilBoven = nieuw && staand && les.indeling !== "synthesis" ? 46 : 0;
  /* De indeling van Synthesis (28 oktober 2026): zin en knoppen in een kolom links, Bliepo rechts zonder ballon. */
  const synth = nieuw && !staand && les.indeling === "synthesis";
  /* Squla-les: de delen van een som blijven in beeld bij elkaar (houdSomBijElkaar). */
  const squlaLes = les.synthesis.startsWith("Squla");
  const squlaMidden = nieuw && staand && les.synthesis.startsWith("Squla");
  /* Opt-in per les (proef geldmachine-1): zin en keuzes bovenaan in het midden van het speelvlak, niet in de kolom bij Bliepo. */
  const vraagBoven = nieuw && !!les.vraagBoven;
  /* Vaste plek antwoorden (Sara, 18 nov 2026, BOUWREGELS 15.32, niet te letterlijk): in gouden lessen staan gewone antwoordknoppen rechts, onder Bliepo's zin; de cijfertegels gaan dus niet meer naar links (`raster`). Zijn de antwoorden voorwerpen in het beeld (munten, kaartjes), dan blijven `midden` en `bijOpdracht` zoals ze waren. */
  const vastePlek = les.id.includes("gouden");
  const opdrachtKnoppen = vraagBoven && !!beeld.opdracht && b?.soort === "kies" && !!b.instel?.bijOpdracht;
  /* F11 (17 nov 2026, 15.31): staat de opdracht al in beeld (boven het vlak, of via opdrachtInVlak in het vlak zelf), dan toont Bliepo's tekstvak dezelfde zin niet nog een keer. */
  const zinSleutel = (t: string | null | undefined) => kaal(t ?? "").toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/g, "");
  const spreektOpdracht = ((vraagBoven || (nieuw && !!les.opdrachtInVlak)) && !!beeld.opdracht && beeld.zichtbaar > 0 &&
    (vraagBoven ? beeld.zinnen[beeld.zichtbaar - 1] === beeld.opdracht : zinSleutel(beeld.zinnen[beeld.zichtbaar - 1]) === zinSleutel(beeld.opdracht))) ||
    /* 1 dec 2026 (keurder, F11/S35): op het eindscherm staat de leerzin al groot in beeld; Bliepo zegt hem, maar zijn tekstvak toont hem niet nog een keer. */
    (!!eind && !!les.eindLeerzin && beeld.zichtbaar > 0 && zinSleutel(beeld.zinnen[beeld.zichtbaar - 1]) === zinSleutel(les.eindLeerzin));
  const geldBeeld = beeld.vlak?.props as { groot?: { soort: string }[] | null; kaarten?: unknown[]; verbind?: unknown } | undefined;
  const geldEnkel = vraagBoven && les.id === "squla-geld-geldmachine-1" &&
    geldBeeld?.groot?.length === 1 && geldBeeld.groot[0].soort === "geld" &&
    !geldBeeld.kaarten?.length && !geldBeeld.verbind;
  /*
    Een vlak dat op een staand scherm mag groeien (BOUWREGELS 1.24, 7 november 2026; nu de klok): het loopt dan van
    vlak onder de naambalk tot vlak boven de ballon, zodat de lege helft van het scherm gebruikt wordt. Alle andere
    vlakken (en elk liggend scherm) houden precies de oude maat: vlakH = H.
  */
  const STAAND_BOVEN = 56; /* onder de naambalk */
  const STAAND_ONDER = 16; /* boven de ballon */
  const groeiH =
    squlaMidden && beeld.vlak && !beeld.kaart && magStaandGroeien(beeld.vlak.comp) && ballonHoogte && schermHoogte && schaal
      ? Math.min(2 * H, (schermHoogte - ballonHoogte - 16 - STAAND_BOVEN - STAAND_ONDER) / schaal)
      : 0;
  const vlakH = groeiH > H ? Math.floor(groeiH) : H;
  const vlakBoven =
    vlakH > H
      ? STAAND_BOVEN
      : squlaMidden && ballonHoogte && schermHoogte
        ? Math.max(8, (schermHoogte - ballonHoogte - 16 - vlakH * (schaal || 1)) / 2)
        : 8 + pilBoven * (schaal || 1);
  /*
    Vaste plek voor de antwoordkeuzes (28 oktober 2026, besluit eigenaar):
    Ja/Nee, "Weet ik niet" en andere keuzes staan ALTIJD direct onder de zin
    van Bliepo, rechts boven hem, in elke les. Alleen de antwoordtegels met
    cijfers (1–9) staan bij de indeling van Synthesis in de kolom links.
  */
  const tegelsLinks = !vastePlek && synth && b?.soort === "kies" && !!b.instel?.raster;
  /* Herstel 7 november (groep C): opt-in per vraag, de antwoorden groot in het midden van het speelvlak. */
  const keuzesMidden = synth && !tegelsLinks && b?.soort === "kies" && typeof b.instel?.midden === "number" ? b.instel.midden : null;
  /*
    Gebaren bij het praten (23 oktober 2026, opdracht eigenaar): bij elke zin
    die Bliepo zegt een passend gebaar (vraag: open handen; uitleg: wijzen of
    laten zien; lib/bliepo-gebaren.ts); juichen als de les klaar is.
  */
  const lesZin = beeld.zichtbaar > 0 ? kaal(beeld.zinnen[beeld.zichtbaar - 1] ?? "") : "";
  const lesGebaar = beeld.klaar || eind
    ? { naam: "correct", n: "klaar" }
    : lesZin
      ? { naam: kiesGebaar(vraagOfUitleg(lesZin), lesZin, beeld.zichtbaar), n: `${beeld.zichtbaar}:${lesZin}`, opStem: true }
      : null;

  /* Wat de mascotte zegt, en wat het kind kan doen (oud: linksboven; nieuw: in de ballon boven Bliepo). */
  /* De ronde microfoonknop naast Bliepo; grijs als "Praten met Bliepo" uit staat (26 oktober 2026). */
  const praatknop = (
    <LosPraatknop
      aan={Boolean(tutor)}
      onderwerp={() => ({
        opgaveId: `les:${les.id}:${kortKenmerk(beeld.zinnen.join("|"))}`,
        opgaveTekst: beeld.zinnen.map(kaal).join(" "),
        domein: les.id,
        leerdoel: les.titel,
        groep: tutor?.groep,
      })}
    />
  );
  /* Squla-lessen: een lange zin in de rechterkolom (laptop) krijgt een kleinere letter en een kleinere Bliepo, zodat niets over de knoppen bovenin of over Bliepo valt (keuring r6, regel 1.15). */
  const huidigeZin = beeld.zichtbaar > 0 ? kaal(lesTekst(les.id, beeld.zinnen[beeld.zichtbaar - 1] ?? "")) : "";
  const zinLengte = huidigeZin.length > 150 ? "zeerlang" : huidigeZin.length > 100 ? "lang" : "kort";
  const volgendeTekst = beeld.beheerVolgende && <button type="button" className={s.tekstVerder} onClick={() => wacht.current.beheertekst?.()}>Volgende tekst <span aria-hidden="true">→</span></button>;
  /* De zin en de knoppen; bij de indeling van Synthesis apart: de zin boven Bliepo, de knoppen in de kolom links (28 oktober 2026). */
  const maakTekstblok = (deel: "alles" | "zin" | "knoppen") => (
        <div
          className={`${s.tekst} les-tekst`}
          aria-live="polite"
          data-letters={voorkeuren?.letters ?? "gewoon"}
          data-oplichten={voorkeuren && !voorkeuren.oplichten ? "uit" : "aan"}
        >
          {/*
            Nieuw ontwerp (23 oktober 2026, akkoord eigenaar): alleen de zin die
            Bliepo nu zegt, vrij boven hem, met oplichtende woorden (BliepoTekst).
            Oud: alle zinnen onder elkaar.
          */}
          {/*
            Alleen met pijlZoalsSynthesis (gouden klokles, 10 nov 2026, zoals Synthesis): het hele stuk staat er in 1 keer,
            alle zinnen onder elkaar op een vaste plek; wat Bliepo nog niet zei is gedimd. Vaste sleutels per zin, dus niets
            verspringt of verschijnt opnieuw als Bliepo bij de volgende zin is.
          */}
          {deel !== "knoppen" && !spreektOpdracht && nieuw && les.pijlZoalsSynthesis &&
            beeld.zichtbaar > 0 &&
            beeld.zinnen.map((z, i) => (
              /* Een zin waar Bliepo nog niet aan begon: gedimd (bliepo-tekst-later), zonder eigen klok, zodat hij niet eerst wit wordt en dan weer grijs. */
              <BliepoTekst
                key={`stuk-${i}-${z}`}
                woorden={zinWoorden(lesTekst(les.id, z), squlaLes)}
                regelNaZin={false}
                className={i >= beeld.zichtbaar ? "bliepo-tekst-later" : ""}
                gesproken={i >= beeld.zichtbaar ? null : metUitspraak(kaal(lesTekst(les.id, z)), naam, voorkeuren ?? leesVoorkeuren())}
              />
            ))}
          {deel !== "knoppen" && !spreektOpdracht && !(nieuw && les.pijlZoalsSynthesis) && (nieuw
            ? beeld.zichtbaar > 0 && (
                <BliepoTekst
                  key={`${beeld.zichtbaar}-${beeld.zinnen[beeld.zichtbaar - 1]}`}
                  woorden={zinWoorden(lesTekst(les.id, beeld.zinnen[beeld.zichtbaar - 1]), squlaLes)}
                  regelNaZin={false}
                  gesproken={metUitspraak(kaal(lesTekst(les.id, beeld.zinnen[beeld.zichtbaar - 1])), naam, voorkeuren ?? leesVoorkeuren())}
                />
              )
            : beeld.zinnen.slice(0, beeld.zichtbaar).map((z, i) => <Zin key={`${i}-${z}`} zin={lesTekst(les.id, z)} />))}
          {bewerkTekst && deel !== "knoppen" && !spreektOpdracht && beeld.zichtbaar > 0 && <button type="button" className={s.zinBewerken} onClick={() => bewerkTekst(beeld.zinnen[beeld.zichtbaar - 1])}>✎ Deze zin bewerken</button>}
          {deel !== "knoppen" && volgendeTekst}
          {deel !== "zin" && b?.soort === "getal" && <Getalvak onKlaar={(v) => wacht.current.getal?.(v)} />}
          {deel !== "zin" && b?.soort === "somvak" && <SomBevestig />}
          {deel !== "zin" && b?.soort === "kies" && (
            <Keuzes
              opties={b.opties}
              cijfers={les.id.startsWith("squla-") && Object.hasOwn(beginzinnenData, les.id)}
              /* Tegels links (Synthesis): "Weet ik niet" staat dan bij Bliepo, op de vaste plek (besluit eigenaar 28 okt). */
              instel={deel === "knoppen" ? { ...b.instel, weetniet: false } : b.instel}
              synth={tegelsLinks}
              stil={!!beeld.aanwijs}
              onKlaar={(v) => wacht.current.kies?.(v)}
            />
          )}
          {deel === "zin" && b?.soort === "kies" && b.instel?.weetniet !== false && (
            <div className={s.bediening}>
              <div className={s.rij}>
                <IkoonKnop ikoon="vraag" label="Weet ik niet" knop="weetniet" onClick={() => wacht.current.kies?.(null)} />
              </div>
            </div>
          )}
          {deel !== "zin" && b?.soort === "knoppen" && (
            <div className={s.bediening}>
              <div className={s.rij}>
                {b.welke.includes("weetniet") && (
                  <IkoonKnop ikoon="vraag" label="Weet ik niet" knop="weetniet" onClick={() => wacht.current.knoppen?.("weetniet")} />
                )}
                {/* Het handje: hulp bij het zetten van de klok (28 oktober 2026, zoals Synthesis). */}
                {b.welke.includes("hulp") && (
                  <IkoonKnop ikoon="hand" label="Hulp" knop="hulp" onClick={() => wacht.current.knoppen?.("hulp")} />
                )}
                {b.welke.includes("controleer") && (
                  <button type="button" className={s.rond} aria-label="Controleer" data-controleer data-knop="controleer" onClick={() => wacht.current.knoppen?.("controleer")}>
                    <Vink />
                  </button>
                )}
              </div>
            </div>
          )}
          {/* Met pijlZoalsSynthesis (10 nov 2026, PIJL-KLOK.md punt 3): de pijl komt tegelijk met de tekst, niet al ervoor terwijl Bliepo nog laadt. */}
          {/* En nooit een pijl boven een leeg tekstvak (Sara, 20 nov 2026, BOUWREGELS 15.51): bij stil goed (15.39) staat er alleen
              het groene scherm; de les gaat vanzelf door. Vroeger stond hier `beeld.praat && beeld.zichtbaar === 0`, waardoor de pijl
              bij stil goed ±1,4 s boven een leeg vak stond. */}
          {deel !== "zin" && b?.soort === "verder" && !(les.pijlZoalsSynthesis && (beeld.zichtbaar === 0 || beeld.pijlWacht)) && (
            <div className={s.bediening}>
              <button type="button" className={s.rond} aria-label="Verder" data-knop="verder" autoFocus onClick={() => wacht.current.verder?.()}>
                <Pijl />
              </button>
            </div>
          )}
          {/*
            De oranje knop "Vraag het Bliepo" staat hier niet meer (26 oktober
            2026, opdracht eigenaar): praten gaat met de ronde microfoonknop
            naast Bliepo (BliepoVloer), dezelfde als in de stijlkiezer.
          */}
          {/* Proef eindscherm: daar staan deze knoppen op het eindscherm zelf, niet nog een keer bij Bliepo. */}
          {deel !== "zin" && beeld.klaar && !eind && (
            <div className={s.bediening}>
              {/* Met iconen (groep 3 leest nog niet; 27 oktober 2026). */}
              <div className={s.rij}>
                <IkoonKnop ikoon="opnieuw" label="Nog een keer" knop="opnieuw" onClick={opnieuw} />
                {terugHref && (
                  <a className={`${s.knop}`} href={terugHref} data-knop="terug" aria-label="Terug" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <IkoonTeken ikoon="terug" />
                    Terug
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
  );
  const tekstblok = maakTekstblok("alles");
  const tutorTekstblok = opdrachtKnoppen ? maakTekstblok("zin") : tekstblok;

  /* De knop die Bliepo aanwijst pulseert (ook knoppen in een eigen speelvlak). */
  useEffect(() => {
    const k = beeld.aanwijs;
    if (!k) return;
    const knoppen = [...document.querySelectorAll<HTMLElement>(`[data-knop="${CSS.escape(k)}"]`)];
    knoppen.forEach((el) => el.classList.add("les-aanwijs"));
    return () => knoppen.forEach((el) => el.classList.remove("les-aanwijs"));
  }, [beeld.aanwijs, beeld.bediening]);

  const pilBalk = (
    <div
      className={s.pil}
      style={
        pilBoven || squlaMidden
          ? {
              /* Vast bovenaan het scherm: blijft zichtbaar als de pagina meeschuift voor het toetsenbord (29 okt 2026). */
              position: "fixed",
              left: "auto",
              right: `calc(100vw - (100vw - ${(B - 300) * (schaal || 1)}px) / 2 - ${(B - 312) * (schaal || 1)}px)`,
              top: 8 + 12 * (schaal || 1),
              transform: `scale(${schaal || 1})`,
              transformOrigin: "top right",
              zIndex: 20,
            }
          : nieuw
            ? { left: "auto", right: staand ? 312 : 12 }
            : undefined
      }
    >
      <button
        type="button"
        aria-label="Pauze"
        onClick={() => {
          window.speechSynthesis?.pause();
          setPauze(true);
        }}
      >
        <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden>
          <rect x="1" y="1" width="4" height="14" rx="1.2" fill="currentColor" />
          <rect x="9" y="1" width="4" height="14" rx="1.2" fill="currentColor" />
        </svg>
      </button>
      {/* Geluidjes aan/uit, los van de stem (29 oktober 2026); alleen waar de les geluidjes heeft. */}
      {les.indeling === "synthesis" && <GeluidjesKnop />}
      <span>{naam || MERKNAAM}</span>
    </div>
  );

  return (
    <div className={s.wortel} data-les-ontwerp={ONTWERP} data-indeling={nieuw && les.indeling === "synthesis" ? "synthesis" : undefined} data-squla={les.synthesis.startsWith("Squla") ? "" : undefined} data-zinlengte={les.synthesis.startsWith("Squla") ? zinLengte : undefined} data-staand={staand ? "ja" : undefined} data-pijl={les.pijlZoalsSynthesis ? "rechts" : undefined}>
      {nieuw && <OpdrachtDecor />}
      {nieuw && les.nacht && <div className="opdracht-nacht" aria-hidden="true" />}
      {pilBoven || squlaMidden ? pilBalk : null}
      <div
        className={s.vlak}
        style={
          staand
            ? {
                left: `calc((100vw - ${(B - 300) * (schaal || 1)}px) / 2)`,
                top: vlakBoven,
                transformOrigin: "0 0",
                transform: `scale(${schaal || 1})`,
                opacity: schaal ? 1 : 0,
              }
            : { transform: `translate(-50%, -50%) scale(${schaal || 1})`, opacity: schaal ? 1 : 0 }
        }
      >
        {/* naam en pauze */}
        {!pilBoven && !squlaMidden && pilBalk}
        {voortgang !== null && !les.eindscherm && <Voortgangsbalk fractie={voortgang} />}
        {/* Proef eindscherm (24 nov 2026): de balk iets smaller met de sleutelteller ernaast; op het eindscherm allebei weg. */}
        {les.eindscherm && !eind && voortgang !== null && (
          <div className={es.smal}>
            <Voortgangsbalk fractie={voortgang} />
          </div>
        )}
        {les.eindscherm && !eind && voortgang !== null && <Sleutelteller aantal={sleutels} tik={tellerTik} sterren={sterren} sterTik={sterTik} />}
        {les.eindscherm && !eind && vliegers.map((nr) => <VliegendeSleutel key={nr} />)}
        {eind && (
          <Eindscherm
            versie={eind.versie}
            sleutels={eind.sleutels}
            leerzin={les.eindLeerzin}
            plaatje={les.eindPlaatje}
            onderwerp={les.eindOnderwerp}
            percentage={eind.percentage}
            opAfgevinkt={() => {
              /* Alleen niet bij de snelle test; het resultaat blijft stil zonder gekozen kind. */
              if (!snelRef.current && !leesstand) void bewaarLesResultaat({ lesId: les.id, percentage: eind.percentage, denkfouten: eindDenkRef.current }).catch(() => {});
              afvinkRef.current?.();
            }}
/>
        )}
        {!nieuw && tekstblok}
        {tegelsLinks && <div className={s.synthKolom}>{maakTekstblok("knoppen")}</div>}
        {keuzesMidden !== null && <div className={s.keuzesMidden} style={{ top: keuzesMidden }} data-keuzes-midden="">{maakTekstblok("knoppen")}</div>}

        {/* Bliepo: praat mee met de tekst, en juicht als de les klaar is. */}
        {!nieuw && (
          <div className={s.mascotte} data-praat={beeld.praat}>
            <Bliepo houding={beeld.klaar ? "blij" : "rustig"} praat={beeld.praat} className="h-full" />
          </div>
        )}

        {/* Nieuw: Bliepo rechts voor de cirkel, met de ballon erboven. */}
        {nieuw && !staand && (
          <BliepoVloer
            plek="kolom"
            naast={praatknop}
            gebaar={lesGebaar}
            onNogEens={
              beeld.praat || beeld.zichtbaar === 0
                ? undefined
                : () => zegNaElkaar(beeld.zinnen.slice(0, beeld.zichtbaar).map((z) => kaal(lesTekst(les.id, z))), () => {}, () => {}, true)
            }
          >
            {vraagBoven ? tutorTekstblok : tegelsLinks || keuzesMidden !== null ? maakTekstblok("zin") : tekstblok}
          </BliepoVloer>
        )}

        {/* Nieuw: het speelvlak schuift 300 naar links (de rechterkolom is voor Bliepo). */}
        <div className={nieuw ? "les-inhoud" : undefined} style={nieuw ? undefined : { display: "contents" }}>
        {vraagBoven && beeld.opdracht && (
          <div className={`${s.vraagBoven} ${geldEnkel ? s.geldEnkel : ""}`} data-vraag-boven="">
            <div className={s.tekst} data-opdracht="">
              <BliepoTekst
                woorden={zinWoorden(lesTekst(les.id, beeld.opdracht), squlaLes)}
                regelNaZin
                gesproken={metUitspraak(kaal(lesTekst(les.id, beeld.opdracht)), naam, voorkeuren ?? leesVoorkeuren())}
              />
              {bewerkTekst && <button type="button" className={s.zinBewerken} onClick={() => bewerkTekst(beeld.opdracht!)}>✎ Deze vraag bewerken</button>}
            </div>
            {opdrachtKnoppen && maakTekstblok("knoppen")}
          </div>
        )}
        {/* de som bovenaan */}
        {beeld.som && !beeld.kaart && (
          <div className={s.sombalk}>
            {beeld.som.map((d, i) =>
              d.t === "getal" ? (
                <span key={i} style={{ color: d.kleur ?? getalkleur(d.n) }}>
                  {d.n}
                </span>
              ) : d.t === "teken" ? (
                <span key={i} className={s.somteken}>
                  {d.s}
                </span>
              ) : b?.soort === "somvak" && b.index === i ? (
                <Somvak key={`vak-${i}`} onKlaar={(v) => wacht.current.somvak?.(v)} />
              ) : (
                <span
                  key={i}
                  className={s.somvak}
                  style={{ display: "grid", placeItems: "center", color: d.waarde ? (d.kleur ?? getalkleur(Number(d.waarde))) : undefined }}
                >
                  {d.waarde ?? ""}
                </span>
              ),
            )}
          </div>
        )}

        {/* een eigen speelvlak, of het raster met de torens */}
        {beeld.vlak && !beeld.kaart && !eind && (
          <div inert={beeld.beheerVolgende || undefined} style={{ position: "absolute", left: 300, top: 0, width: 980, height: 720, visibility: toonStartbeeld ? "hidden" : undefined }}>
            <beeld.vlak.comp {...beeld.vlak.props} meld={meldVlak} schaal={schaal || 1} metSom={!!beeld.som} {...(vlakH > H ? { staandHoogte: vlakH } : {})} />
          </div>
        )}
        {toonStartbeeld && <div style={{ position: "absolute", left: 300, top: 0, width: 980, height: 720, pointerEvents: "none" }}>{startbeeld?.inhoud}</div>}
        {!beeld.kaart && !beeld.vlak && !eind && (
          <div
            ref={raster}
            className={s.raster}
            style={{ left: RASTER_X, top: rasterY, width: KOLOMMEN * CEL, height: rijen * CEL }}
            onPointerUp={() => {
              if (gekozen !== null && beeld.bakActief && !sleep) zetNeer(gekozen);
            }}
          >
            <svg width={KOLOMMEN * CEL} height={rijen * CEL} aria-hidden>
              {Array.from({ length: KOLOMMEN + 1 }, (_, i) => (
                <line key={`k${i}`} x1={i * CEL + 0.5} y1={0} x2={i * CEL + 0.5} y2={rijen * CEL} stroke="rgba(160,180,220,0.3)" strokeDasharray="2 3" />
              ))}
              {Array.from({ length: rijen + 1 }, (_, i) => (
                <line key={`r${i}`} x1={0} y1={i * CEL + 0.5} x2={KOLOMMEN * CEL} y2={i * CEL + 0.5} stroke="rgba(160,180,220,0.3)" strokeDasharray="2 3" />
              ))}
            </svg>
            {torens.map(({ toren, kolom, hoogte: h, boven, hokjes }) => (
              <div
                key={toren.id}
                className={`${s.toren} ${toren.draait ? s.draait : ""}`}
                style={{ left: kolom * CEL, top: boven * CEL, width: 2 * CEL, height: h * CEL }}
              >
                {toren.stukken.map((st, i) => {
                  const van = telStart.get(st.id) ?? 0;
                  return (
                    <div key={st.id} className={`${s.stuk} ${st.weg ? s.weg : ""}`}>
                      <Hokjes n={st.n} hokjes={hokjes[i]} c={CEL} h={h} telVan={van} tel={beeld.tel} />
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* de bak */}
        {!beeld.kaart &&
          !beeld.vlak &&
          !eind &&
          bak.plekken.map((p) => {
            const opSlot = beeld.bak.slot.includes(p.n);
            const pakbaar = praatTegel && !opSlot;
            return (
              <div
                key={p.n}
                className={`${s.baktegel} ${opSlot ? s.bakslot : !praatTegel ? s.bakdof : ""} ${pakbaar ? s.pakbaar : ""} ${gekozen === p.n ? s.gekozen : ""}`}
                data-om={beeld.bak.om}
                style={{ left: p.x, top: p.y }}
                role={pakbaar ? "button" : undefined}
                aria-label={pakbaar ? `Tegel ${p.n}` : undefined}
                onPointerDown={(e) => {
                  if (!pakbaar) return;
                  e.preventDefault();
                  setHandGezien(true);
                  setSleep({ n: p.n, x: e.clientX, y: e.clientY, vanX: e.clientX, vanY: e.clientY });
                }}
              >
                <Tegel n={p.n} c={bak.c} />
              </div>
            );
          })}

        {beeld.hand && !handGezien && handStijl && (
          <svg className={s.hand} style={handStijl} viewBox="0 0 48 48" aria-hidden>
            <path
              d="M18 22V9.5a3 3 0 0 1 6 0V20l1-.2V17a3 3 0 0 1 6 0v3.5a3 3 0 0 1 5.5 1.6v2.7a3 3 0 0 1 5 2.2V33c0 7-5 12-12 12h-3c-4 0-6.5-1.7-9-5l-6-8a3.1 3.1 0 0 1 4.6-4.1L18 30z"
              fill="#ffffff"
              stroke="#1b2233"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        )}
        </div>

        {/* de kaart aan het eind */}
        {beeld.kaart && (
          /* Alleen in lessen met de nieuwe stemoptie (stemHeelUitpraten: de gouden klokles, Minsommen en Meer-minder; 10 nov
             2026, keuring Minsommen): de kaart staat links van het vaste tekstvak, zodat hij niet over Bliepo's laatste zin
             valt. Alle andere lessen houden de kaart op de oude plek. */
          <button type="button" className={les.stemHeelUitpraten ? `${s.kaart} ${s.kaartNaastTekst}` : s.kaart} onClick={() => wacht.current.kaart?.()} aria-label={`${les.titel}: tik om af te vinken`}>
            <svg width="244" height="190" viewBox="0 0 244 190" aria-hidden>
              {les.kaarttekening ? (
                <les.kaarttekening />
              ) : (
                (les.kaarttegels ?? [3, 1]).map((n, i) => <Lijntegel key={i} n={n} x={30 + i * 100} y={i === 0 ? 40 : 30} c={40} />)
              )}
            </svg>
            <span className={s.kaarttitel}>{les.titel}</span>
            {beeld.kaart.afgevinkt && (
              <span className={s.vinkje}>
                <Vink maat={34} />
              </span>
            )}
          </button>
        )}

        {pauze && (
          <div className={s.pauze}>
            <div className={s.pauzemenu}>
              <p>Pauze</p>
              <button
                type="button"
                className={`${s.knop} ${s.breed}`}
                autoFocus
                onClick={() => {
                  window.speechSynthesis?.resume();
                  setPauze(false);
                }}
              >
                Verder
              </button>
              {terugHref && (
                <a className={`${s.knop} ${s.breed}`} href={terugHref}>
                  Stoppen
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Nieuw, staand scherm: de ballon met Bliepo onder het speelvlak. */}
      {nieuw && staand && (
        <div ref={staandVak} className="les-staand" style={{ top: vlakBoven + 8 + vlakH * (schaal || 1) }}>
          <BliepoVloer
            naast={praatknop}
            gebaar={lesGebaar}
            onNogEens={
              beeld.praat || beeld.zichtbaar === 0
                ? undefined
                : () => zegNaElkaar(beeld.zinnen.slice(0, beeld.zichtbaar).map((z) => kaal(lesTekst(les.id, z))), () => {}, () => {}, true)
            }
          >
            {vraagBoven ? tutorTekstblok : tekstblok}
          </BliepoVloer>
        </div>
      )}

      {/* de tegel die onder de vinger hangt */}
      {sleep && Math.hypot(sleep.x - sleep.vanX, sleep.y - sleep.vanY) > 8 && (
        <div className={s.spook} style={{ left: sleep.x - CEL * schaal, top: sleep.y - (hoogte(sleep.n) * CEL * schaal) / 2 }}>
          <Tegel n={sleep.n} c={CEL * schaal} />
        </div>
      )}

      {/*
        De afspeelknop (BOUWREGELS 15.38, Sara 19 november 2026). Alleen als de browser het geluid nog tegenhoudt
        (geplakte link, na verversen): dan alleen de lesachtergrond en 1 grote ronde knop in het midden, zonder tekst en
        zonder Bliepo's tekstvak. De tik (op de knop) geeft de browser toestemming voor geluid; lib/stem.ts zegt dan
        Bliepo's eerste zin (de groet) opnieuw en deze laag verdwijnt. Via een klik in het lesoverzicht komt hij niet.
      */}
      {startLaag && (
        <div className={s.startLaag} data-startknop-laag="">
          {nieuw && <OpdrachtDecor />}
          {nieuw && les.nacht && <div className="opdracht-nacht" aria-hidden="true" />}
          {startTik && <button type="button" className={s.startKnop} data-startknop="" aria-label="Begin de les">
            <picture>
              <source type="image/webp" srcSet={`${STARTKNOP}.webp`} />
              <img src={`${STARTKNOP}.png`} alt="" draggable={false} />
            </picture>
          </button>}
        </div>
      )}
    </div>
  );
}

/* ---------- invoer ---------- */

function alleenCijfers(v: string) {
  return v.replace(/\D/g, "").slice(0, 3);
}

/** Een echt invulvak met het blauwe vinkje, en "Weet ik niet". */
function Getalvak({ onKlaar }: { onKlaar: (v: number | null) => void }) {
  const [waarde, setWaarde] = useState("");
  const { bijAandacht, bijWeggaan } = useInBeeld();
  return (
    <div className={s.bediening}>
      <form
        className={s.rij}
        onSubmit={(e) => {
          e.preventDefault();
          if (waarde) onKlaar(Number(waarde));
        }}
      >
        <input
          className={s.vak}
          autoFocus
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          aria-label="Jouw antwoord"
          value={waarde}
          onChange={(e) => setWaarde(alleenCijfers(e.target.value))}
          onFocus={(e) => bijAandacht(e.currentTarget)}
          onBlur={bijWeggaan}
        />
        <button type="submit" className={s.rond} aria-label="Controleer" data-controleer data-knop="controleer" disabled={!waarde}>
          <Vink />
        </button>
      </form>
      <IkoonKnop ikoon="vraag" label="Weet ik niet" knop="weetniet" onClick={() => onKlaar(null)} />
    </div>
  );
}

/** Een vakje in de som bovenaan, waarin het kind typt. */
function Somvak({ onKlaar }: { onKlaar: (v: number) => void }) {
  const [waarde, setWaarde] = useState("");
  const { bijAandacht, bijWeggaan } = useInBeeld();
  return (
    <form
      id="somvak"
      onSubmit={(e) => {
        e.preventDefault();
        if (waarde) onKlaar(Number(waarde));
      }}
    >
      <input
        className={s.somvak}
        autoFocus
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="off"
        aria-label="Vul het vakje in"
        value={waarde}
        style={{ color: waarde ? getalkleur(Number(waarde)) : undefined }}
        onChange={(e) => setWaarde(alleenCijfers(e.target.value))}
        onFocus={(e) => bijAandacht(e.currentTarget)}
        onBlur={bijWeggaan}
      />
    </form>
  );
}

/** Het vinkje links bij een vakje in de som. */
function SomBevestig() {
  return (
    <div className={s.bediening}>
      <button type="submit" form="somvak" className={s.rond} aria-label="Controleer" data-controleer data-knop="controleer">
        <Vink />
      </button>
    </div>
  );
}

/** Knoppen om te kiezen; pas het vinkje kijkt na. "Weet ik niet" gaat meteen. */
/* `stil`: Bliepo wijst nu een knop aan; dan het woord niet voorlezen, anders breekt het voorlezen de aanwijzing af en hangt de les (28 oktober 2026). */
/* Wat Bliepo zegt als hij een knop de eerste keer benoemt (groep 3 leest nog niet; zie benoem). */
export const BENOEM = {
  getallen: "Tik op het goede getal.",
  weetniet: "Weet je het niet? Tik dan op het vraagteken.",
  vinkje: "Tik daarna op het vinkje.",
  verder: "Tik op de pijl om verder te gaan.",
  getal: "Typ het getal. Tik dan op het vinkje.",
  controleer: "Klaar? Tik dan op het vinkje.",
  hulp: "Hulp nodig? Tik dan op het handje.",
  handje: "Wil je liever de les? Tik op het handje.",
} as const;

/** Een keuze zoals Bliepo hem voorleest: woorden gewoon, een som als "7 min 2 is 5". */
export function leesKeuze(o: string): string {
  return kaal(o).replace(/\s*=\s*/g, " is ").replace(/\s*\+\s*/g, " plus ").replace(/\?/g, "hoeveel").replace(/\s+/g, " ").trim();
}

function Keuzes({ opties, instel, synth, cijfers, onKlaar }: { opties: string[]; instel?: Kiesinstel; synth?: boolean; cijfers?: boolean; stil?: boolean; onKlaar: (v: string | null) => void }) {
  const [keuze, setKeuze] = useState<string | null>(null);
  /* Bij de indeling van Synthesis staan alleen getallen naast elkaar; woorden (Ja, Nee) onder elkaar over de hele breedte. */
  const kort = opties.every((o) => o.length <= 3) && (!synth || opties.every((o) => /^\d/.test(o)));
  const direct = !!instel?.direct;
  /* Overal dezelfde knop met dezelfde naam ("Weet ik niet"); `weetniet: false` = geen knop. */
  const weetniet = instel?.weetniet;
  /* Antwoordtegels in een raster van 3 breed (zoals Synthesis), of de gewone rij/kolom. */
  const lijst = instel?.raster ? s.raster3 : kort ? s.rij : s.bediening;
  /* `maxWidth`: op een smalle telefoon is de ballon maar ±258 px breed; een rij van 262 stak dan 2 px links buiten de ballon
     en die rand werd afgeknipt (keuring herstel AB2, N2). Overal waar 262 past, verandert er niets. */
  const lijstStijl = instel?.raster ? undefined : kort ? { flexWrap: "wrap" as const, width: instel?.perTwee ? 210 : 262, maxWidth: "100%" } :{ opacity: 1, animation: "none", ...(instel?.onderElkaar ? { alignItems: "stretch" as const, width: 270 } : {}) };
  useKeuzesAlvast(opties.map(leesKeuze));
  return (
    <div className={s.bediening}>
      {/* Drie of meer woordkeuzes: twee naast elkaar (alleen bij de indeling van Synthesis, via CSS), zodat de vraag van Bliepo niet omhoog uit beeld schuift. */}
      {/* 1 dec 2026 (Sara, S34): 3 woordkeuzes niet als 2 + 1. `data-drie`: korte woorden op 1 rij, lange onder elkaar (CSS, alleen gouden lessen). */}
      <div className={`${lijst} ${!instel?.raster && !instel?.onderElkaar && !kort && opties.length >= 3 ? s.twee : ""}`} style={lijstStijl} data-drie={opties.length === 3 ? (opties.every((o) => kaal(o).length <= 9) ? "rij" : "kolom") : undefined}>
        {opties.map((o) => (
          <button
            key={o}
            type="button"
            className={`${s.knop} ${/[=+−]/.test(o) || /^\d+$/.test(o) ? s.som : ""}`}
            aria-pressed={keuze === o}
            data-knop={/^\d+$/.test(o) ? "getaltegel" : `keuze:${o}`}
            data-keuze=""
            {...keuzeStem(leesKeuze(o))}
            onClick={() => {
              setKeuze(o);
              if (!direct) speelLesgeluid("keuze");
              /*
                Een tik kiest alleen; voorlezen gaat via muis, lang indrukken of het luidsprekertje
                (30 oktober 2026). Tot dan las Bliepo een woordkeuze voor bij het tikken.
              */
              if (direct) onKlaar(o);
            }}
          >
            {cijfers ? cijfersInTekst(o) : o}
          </button>
        ))}
      </div>
      <div className={s.rij}>
        {weetniet !== false && (
          <IkoonKnop ikoon="vraag" label="Weet ik niet" knop="weetniet" onClick={() => onKlaar(null)} />
        )}
        {keuze !== null && !direct && (
          <button type="button" className={s.rond} aria-label="Controleer" data-controleer data-knop="controleer" onClick={() => onKlaar(keuze)}>
            <Vink />
          </button>
        )}
      </div>
    </div>
  );
}

/** Een kort, vast kenmerk van een tekst (voor Praten met Bliepo: welke vraag in de les). */
function kortKenmerk(tekst: string): string {
  let h = 5381;
  for (let i = 0; i < tekst.length; i++) h = ((h << 5) + h + tekst.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
