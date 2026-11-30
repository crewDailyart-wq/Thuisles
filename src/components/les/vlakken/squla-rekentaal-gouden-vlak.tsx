"use client";

/**
 * Het speelvlak van de GOUDEN LES REKENTAAL (squla-rekentaal-gouden, "Groot en klein, vol en leeg", 11 november 2026;
 * BOUWREGELS hoofdstuk 15). Een nieuw vlak naast SqulaRekentaalKeuken (squla-rekentaal-keuken.tsx); dat vlak en de oude
 * les squla-rekentaal blijven precies zoals ze zijn.
 *
 * Dezelfde tekeningen als de oude les (pannenkoeken, bekers, glazen sap, manden, appels, een meloen, een aardbei, een zak
 * meel, broodjes en slierten spaghetti in de vlakke Bliepo-stijl, de tafel, het picknickkleed en de weegschaal), nu in
 * PHASER (HARDE REGEL 7): elke tekening wordt 1 keer in een plaatje getekend (zelfde vormen en kleuren als de SVG van het
 * oude vlak), daarna alleen nog neergezet. Alles staat links van het vaste tekstvak (x < 860 van de 980; 15.30): het midden
 * ligt op 420 in plaats van 480.
 *
 *   - `indeling` "rij" (naast elkaar, onderkant gelijk), "onder" (onder elkaar, links bij een startstreep), "weegschaal"
 *     (kantelt naar de zware kant) of "volgorde" (3 voorwerpen boven, 3 lege plekken op een plank eronder).
 *   - `beeld`: een nieuw beeld = Bliepo tovert alles tevoorschijn.
 *   - `geplaatst` (volgorde): welk voorwerp op plek 0, 1 en 2 staat; een voorwerp schuift erheen of terug.
 *   - `licht`: het RODE RONDJE om wat Bliepo noemt (7.8).
 *   - `kies`: welke voorwerpen het kind nu kan aantikken. Een tik meldt `{ soort: "rtTik", id }`; de les zet dan het
 *     VINKJE (6.5) of de nieuwe plek. Geen rand en geen gloed om een keuze (7.8a).
 *   - `hulphand`: het HULPHANDJE (15.19): komt vanzelf, is nooit een knop, alleen bij opdrachten.
 *   - `golf`: een rustige lichtgolf bij goed (7.6).
 * Maten in punten van het vlak (980 × 720).
 */

import { useEffect, useMemo, useRef } from "react";
import type { Vlakbasis } from "../soort";
import { holoBasis, type PhaserModule } from "../holo/basis";
import { HOLO_CANVAS, useHoloMotor } from "../holo/motor";
import { PALET } from "./bliepo-voorwerpen";
import type { RekenDing } from "./squla-rekentaal-keuken";
import s from "./squla-rekentaal-gouden.module.css";
import { HulphandDom } from "../holo/hulphand-dom";

export type Punt = { x: number; y: number };
export type Hand = { plek: Punt; sleutel: string };
export type Kies = { gekozen: string | null; tikbaar: string[] };
export type RTIndeling = "rij" | "onder" | "weegschaal" | "volgorde";

export type RTProps = {
  beeld: string;
  indeling: RTIndeling | null;
  dingen: RekenDing[];
  ondergrond: "tafel" | "kleed";
  zwaar?: string;
  geplaatst?: (string | null)[];
  licht?: string[];
  kies?: Kies | null;
  hulphand?: Hand | null;
  golf?: { id: string; n: number } | null;
  /** Alle voorwerpen van de les: hun plaatjes worden alvast getekend (geen hapering later). */
  voorbak?: RekenDing[];
  /** Opt-in (18 november 2026): teken de voorwerpen met de Magnific-plaatjes uit public/voorwerpen; een plaatje dat niet laadt, valt terug op de getekende versie hieronder. */
  plaatjes?: boolean;
};

/* ---------- de Magnific-plaatjes (Bliepo-stijl; de getekende voorwerpen hieronder blijven als reserve) ---------- */

export type Bron = (naam: string) => HTMLImageElement | null;
/**
 * Alle plaatjes van deze les (bestandsnamen in public/voorwerpen, zonder .png): ELK voorwerp, de tafel, het kleed, de
 * weegschaal, de plekken en de startstreep is 1 HEEL plaatje uit Magnific (18 november 2026, Sara: scherp, glanzend, niets
 * samengesteld of opgerekt). Laadt er 1 niet, dan tekent de les alles met de getekende reserve.
 */
export const RT_PLAATJES = [
  "rt-pannenkoek", "rt-beker", "rt-mand", "rt-appel", "rt-meloen", "rt-aardbei", "rt-zak", "rt-glas-leeg", "rt-glas-half",
  "rt-glas-vol", "rt-brood-kort", "rt-brood-middel", "rt-brood-lang", "rt-spaghetti-330", "rt-spaghetti-400", "rt-spaghetti-600", "rt-spaghetti-640", "rt-tafel-rij",
  "rt-tafel-vlak", "rt-kleed-rij", "rt-kleed-vlak", "rt-weegschaal-recht", "rt-weegschaal-links", "rt-plek", "rt-streep",
] as const;
/** Breed gedeeld door hoog van elk plaatje (de plaatjes zijn nooit opgerekt: alleen gelijkmatig geschaald). */
const RATIO: Record<string, number> = {
  "rt-brood-kort": 4.03, "rt-brood-middel": 7.0, "rt-brood-lang": 10.43, "rt-spaghetti-330": 9.74, "rt-spaghetti-400": 11.92, "rt-spaghetti-600": 17.53, "rt-spaghetti-640": 18.09,
  "rt-tafel-rij": 5.11, "rt-tafel-vlak": 2.44, "rt-kleed-rij": 4.13, "rt-kleed-vlak": 1.88, "rt-weegschaal": 1700 / 1265,
};
/** Welk plaatje bij welke lengte: gelijke dikte zoveel mogelijk (korte broodjes uit het korte plaatje, enzovoort). */
function broodNaam(l: number) {
  return l <= 330 ? "rt-brood-kort" : l <= 540 ? "rt-brood-middel" : "rt-brood-lang";
}
/** Per lengte een eigen heel plaatje (gelijke dikte): 330, 400, 600 en 640 punten lang. */
function spaNaam(l: number) {
  return l <= 365 ? "rt-spaghetti-330" : l <= 500 ? "rt-spaghetti-400" : l <= 620 ? "rt-spaghetti-600" : "rt-spaghetti-640";
}
/** De kleur van de zachte hologram-gloed per plaatje (subtiel, bij het voorwerp passend). */
const GLOED: Record<string, number> = {
  "rt-pannenkoek": 0xffd27a, "rt-beker": 0xff8f85, "rt-mand": 0xffc98a, "rt-appel": 0xff8f85, "rt-meloen": 0x8fe6a0, "rt-aardbei": 0xff8f85,
  "rt-zak": 0xb8e4ff, "rt-glas-leeg": 0x9fe3ff, "rt-glas-half": 0x9fe3ff, "rt-glas-vol": 0x9fe3ff, "rt-brood-kort": 0xffc98a,
  "rt-brood-middel": 0xffc98a, "rt-brood-lang": 0xffc98a, "rt-spaghetti-330": 0xffe08a, "rt-spaghetti-400": 0xffe08a,
  "rt-spaghetti-600": 0xffe08a, "rt-spaghetti-640": 0xffe08a, "rt-tafel-rij": 0xffd9a0, "rt-tafel-vlak": 0xffd9a0, "rt-kleed-rij": 0xffa8a8,
  "rt-kleed-vlak": 0xffa8a8, "rt-weegschaal": 0x9fe8ff, "rt-plek": 0xffc98a, "rt-streep": 0xffe08a,
};
function glasNaam(vul: number) {
  return vul >= 0.75 ? "rt-glas-vol" : vul > 0.25 ? "rt-glas-half" : "rt-glas-leeg";
}
const PLAAT_VAN: Record<Exclude<RekenDing["soort"], "glas" | "broodje" | "sliert">, string> = {
  pannenkoek: "rt-pannenkoek", beker: "rt-beker", mand: "rt-mand", appel: "rt-appel", meloen: "rt-meloen", aardbei: "rt-aardbei", zak: "rt-zak",
};
export function plaatNaam(d: RekenDing): string {
  if (d.soort === "glas") return glasNaam(d.vul ?? 0);
  if (d.soort === "broodje") return broodNaam(d.lengte ?? 300);
  if (d.soort === "sliert") return spaNaam(d.lengte ?? 300);
  return PLAAT_VAN[d.soort];
}

const NAVY = PALET.navy;
const LIJN = 6;

/* ---------- de maten (zoals het oude vlak) ---------- */

export function maten(d: RekenDing): { b: number; h: number } {
  const m = d.maat ?? 1;
  switch (d.soort) {
    case "pannenkoek":
      return { b: 220 * m, h: 220 * m };
    case "beker":
      return { b: 180 * m, h: 180 * m };
    case "glas":
      return { b: 130 * m, h: 190 * m };
    case "mand":
      return { b: 230 * m, h: 190 * m };
    case "appel":
      return { b: 120 * m, h: 125 * m };
    case "meloen":
      return { b: 210 * m, h: 165 * m };
    case "aardbei":
      return { b: 80 * m, h: 90 * m };
    case "zak":
      return { b: 150 * m, h: 175 * m };
    case "broodje": {
      const l = d.lengte ?? 300;
      return { b: l, h: l / RATIO[broodNaam(l)] };
    }
    case "sliert": {
      const l = d.lengte ?? 300;
      return { b: l, h: l / RATIO[spaNaam(l)] };
    }
  }
}
/** De tekening zelf is zoveel punten groot (het "viewBox" van het oude vlak); de maat schaalt haar. */
function tekenVak(d: RekenDing): { b: number; h: number } {
  const { b } = maten(d);
  switch (d.soort) {
    case "pannenkoek":
      return { b: 220, h: 220 };
    case "beker":
      return { b: 180, h: 180 };
    case "glas":
      return { b: 130, h: 190 };
    case "mand":
      return { b: 230, h: 190 };
    case "appel":
      return { b: 120, h: 125 };
    case "meloen":
      return { b: 210, h: 165 };
    case "aardbei":
      return { b: 80, h: 90 };
    case "zak":
      return { b: 150, h: 175 };
    case "broodje":
      return { b, h: 70 };
    case "sliert":
      return { b, h: 44 };
  }
}

/** Het midden van alles: links van het vaste tekstvak (15.30). */
const MIDDEN = 420;
/* De weegschaal (zoals het oude vlak, 60 punten naar links). */
const DX = MIDDEN;
const DY = 210;
const ARM = 230;
const HANG = 170;
const KANTEL = 10;
const ZAK = Math.round(ARM * Math.sin((KANTEL * Math.PI) / 180));
/* Op volgorde: boven de voorwerpen, onder de plank met 3 plekken. */
const VOLG_BOVEN = 400;
const VOLG_ONDER = 668;
const VOLG_X = [160, 420, 680];
const PLEK_X = [200, 420, 640];

/* ---------- de plaatjes-versie ("heel", alles uit Magnific): maten in punten van het vlak ---------- */
/** Zolang de plaatjes geladen zijn (de scène zet dit na het laden); plekVan rekent er dan mee. */
let HEEL = true;
const W_T = 60; // bovenkant van het weegschaalplaatje
const W_S = 0.39; // punten per pixel van het weegschaalplaatje (1700 breed)
const W_B = 1700 * W_S;
const W_H = 1265 * W_S;
const W_AFSTAND = 218; // schaal tot het midden
/** De bovenkant van de schaal (waar het voorwerp op staat), gemeten in het plaatje: recht, laag, hoog. */
const W_RIM = { recht: 796 * W_S, laag: 979 * W_S, hoog: 742 * W_S };
const ZINK = 5; // het voorwerp staat een klein stukje IN de schaal
const VOLG_ONDER_HEEL = 615;
/** Waar het oppervlak van een ondergrond begint en eindigt (deel van de hoogte van het plaatje), gemeten in het plaatje. */
const BAND: Record<string, [number, number]> = {
  "rt-tafel-rij": [0.02, 0.72], "rt-kleed-rij": [0.04, 0.96], "rt-tafel-vlak": [0.14, 0.88], "rt-kleed-vlak": [0.04, 0.96],
};
const VOET: Record<string, number> = { "rt-tafel-rij": 0.45, "rt-kleed-rij": 0.6 };
/** Het kleed bij "onder" (broodjes): links, bovenkant en breedte, zo dat de streep en het langste broodje erop liggen (keuring 19 nov). */
const KLEED_ONDER = { x: 16, top: 151, b: 830 };
/**
 * Een ondergrond in perspectief (boven smaller dan onder): de linkerrand ligt op (a - b * f) van de breedte, de rechterrand
 * op 1 - (a - b * f), met f = hoe ver omlaag in het plaatje (0 = boven, 1 = onder). Gemeten in rt-kleed-vlak.png (19 nov).
 * Alleen voor de zweef-controle: die kijkt zo of de uiteinden van een voorwerp en de streep echt OP het kleed liggen.
 */
const SCHUIN: Record<string, [number, number]> = { "rt-kleed-vlak": [0.108, 0.114] };
const ysOnder = (n: number) => (n === 2 ? [330, 470] : HEEL ? [285, 400, 515] : [270, 400, 530]);

/** Waar een voorwerp staat: `x` = midden, `y` = onderkant, `b` en `h` = de maat. Bij de weegschaal: na het kantelen. */
export type Plek = { x: number; y: number; b: number; h: number };
export function plekVan(p: Pick<RTProps, "indeling" | "dingen" | "zwaar" | "geplaatst">, id: string): Plek | null {
  const i = p.dingen.findIndex((d) => d.id === id);
  if (i < 0 || !p.indeling) return null;
  const d = p.dingen[i];
  const { b, h } = maten(d);
  const n = p.dingen.length;
  if (p.indeling === "rij") {
    const xs = n === 2 ? [270, 570] : n === 3 ? [160, 420, 680] : p.dingen.map((_, k) => 120 + (k * 600) / Math.max(1, n - 1));
    return { x: xs[i], y: 540, b, h };
  }
  if (p.indeling === "onder") {
    const ys = ysOnder(n);
    return { x: 120 + b / 2, y: ys[i] + h / 2, b, h };
  }
  if (p.indeling === "weegschaal") {
    const links = i === 0;
    const linksZwaar = p.zwaar === p.dingen[0]?.id;
    if (HEEL) {
      /* De eindstand: de zware kant staat laag. De voet staat een klein stukje in de schaal. */
      const laag = links === linksZwaar;
      return { x: links ? DX - W_AFSTAND : DX + W_AFSTAND, y: W_T + (laag ? W_RIM.laag : W_RIM.hoog) + ZINK, b, h };
    }
    const dl = linksZwaar ? ZAK : -ZAK;
    return { x: links ? DX - ARM : DX + ARM, y: DY + HANG - 4 + (links ? dl : -dl), b, h };
  }
  const k = (p.geplaatst ?? []).indexOf(id);
  const onder = HEEL ? VOLG_ONDER_HEEL : VOLG_ONDER - 4;
  return k >= 0 ? { x: PLEK_X[k], y: onder, b, h } : { x: VOLG_X[i], y: VOLG_BOVEN, b, h };
}
/** De plek van de lege plaats `k` op de plank (voor het hulphandje). */
export const plankPlek = (k: number): Punt => ({ x: PLEK_X[k], y: (HEEL ? VOLG_ONDER_HEEL + 4 : VOLG_ONDER) - 40 });

/* ---------- de tekeningen (zelfde vormen en kleuren als de SVG van het oude vlak) ---------- */

type C = CanvasRenderingContext2D;
function pad(c: C, d: string, o: { vul?: string; lijn?: string; dik?: number; rond?: boolean; hoek?: boolean; alfa?: number }) {
  const p = new Path2D(d);
  c.save();
  if (o.alfa !== undefined) c.globalAlpha = o.alfa;
  if (o.vul) {
    c.fillStyle = o.vul;
    c.fill(p);
  }
  if (o.lijn) {
    c.strokeStyle = o.lijn;
    c.lineWidth = o.dik ?? LIJN;
    c.lineCap = o.rond ? "round" : "butt";
    c.lineJoin = o.hoek || o.rond ? "round" : "miter";
    c.stroke(p);
  }
  c.restore();
}
function ovaal(c: C, x: number, y: number, rx: number, ry: number, vul?: string, lijn?: string, dik = LIJN) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (vul) {
    c.fillStyle = vul;
    c.fill();
  }
  if (lijn) {
    c.strokeStyle = lijn;
    c.lineWidth = dik;
    c.stroke();
  }
}

function tekenPannenkoek(c: C) {
  ovaal(c, 110, 110, 100, 100, "#f6c768", NAVY);
  ovaal(c, 110, 110, 76, 76, "#f9d98f");
  for (const [x, y, rx, ry] of [
    [80, 85, 14, 9],
    [140, 100, 11, 7],
    [105, 145, 16, 9],
    [150, 150, 7, 5],
    [65, 130, 8, 5],
  ])
    ovaal(c, x, y, rx, ry, "#d99a45");
}
function tekenBeker(c: C) {
  const oor = "M136 62 h16 a24 24 0 0 1 0 48 h-16";
  pad(c, oor, { lijn: NAVY, dik: 18, rond: true });
  pad(c, oor, { lijn: PALET.koraal, dik: 7, rond: true });
  pad(c, "M30 30 h108 v118 a22 22 0 0 1 -22 22 h-64 a22 22 0 0 1 -22 -22 Z", { vul: PALET.koraal, lijn: NAVY, hoek: true });
  c.fillStyle = PALET.warmwit;
  c.fillRect(33, 78, 102, 24);
  pad(c, "M30 78 h108 M30 102 h108", { lijn: NAVY, dik: 3 });
}
function tekenGlas(c: C, vul: number) {
  const links = (y: number) => 12 + ((y - 12) / 168) * 14;
  const rechts = (y: number) => 118 - ((y - 12) / 168) * 14;
  const bodem = 174;
  const top = bodem - Math.max(0, Math.min(1, vul)) * 150;
  pad(c, "M12 12 H118 L104 180 H26 Z", { vul: "#dff1f7" });
  if (vul > 0) {
    pad(c, `M${links(top) + 4} ${top} H${rechts(top) - 4} L${rechts(bodem) - 4} ${bodem} H${links(bodem) + 4} Z`, { vul: "#ffa63d" });
    pad(c, `M${links(top) + 4} ${top} H${rechts(top) - 4}`, { lijn: "#e07f12", dik: 4 });
  }
  pad(c, "M12 12 H118 L104 180 H26 Z", { lijn: NAVY, hoek: true });
  pad(c, "M30 30 L38 150", { lijn: "#ffffff", dik: 5, rond: true, alfa: 0.8 });
}
function tekenMand(c: C) {
  const hengsel = "M48 92 C48 8, 182 8, 182 92";
  pad(c, hengsel, { lijn: NAVY, dik: 18, rond: true });
  pad(c, hengsel, { lijn: "#d9a066", dik: 7, rond: true });
  pad(c, "M14 86 H216 L194 182 H36 Z", { vul: "#d9a066", lijn: NAVY, hoek: true });
  pad(c, "M24 118 H206 M31 150 H199", { lijn: "#a8693a", dik: 5 });
  pad(c, "M66 90 L72 178 M115 90 V178 M164 90 L158 178", { lijn: "#a8693a", dik: 5 });
  c.beginPath();
  c.roundRect(14, 80, 202, 16, 6);
  c.fillStyle = PALET.koraal;
  c.fill();
  c.strokeStyle = NAVY;
  c.lineWidth = 4;
  c.stroke();
}
function tekenAppel(c: C) {
  pad(c, "M60 30 Q62 14 72 6", { lijn: NAVY, dik: 6, rond: true });
  pad(c, "M66 22 C78 6, 100 8, 104 18 C92 28, 76 30, 66 22 Z", { vul: "#5fbf6a", lijn: NAVY, dik: 4, hoek: true });
  pad(c, "M60 34 C30 16, 4 40, 11 76 C17 106, 40 124, 60 113 C80 124, 103 106, 109 76 C116 40, 90 16, 60 34 Z", { vul: "#e8504a", lijn: NAVY, hoek: true });
  pad(c, "M32 54 C26 64, 26 76, 30 86", { lijn: "#ffb3a6", dik: 6, rond: true });
}
function tekenMeloen(c: C) {
  ovaal(c, 105, 86, 98, 74, "#5cbf6e", NAVY);
  pad(c, "M40 40 C70 70, 70 110, 42 136 M85 16 C110 60, 110 116, 86 158 M140 18 C160 60, 160 116, 138 156 M178 42 C190 70, 190 104, 176 132", { lijn: "#2f7d44", dik: 7, rond: true });
  ovaal(c, 105, 86, 98, 74, undefined, NAVY);
}
function tekenAardbei(c: C) {
  pad(c, "M40 86 C12 62, 4 34, 14 24 C24 14, 56 14, 66 24 C76 34, 68 62, 40 86 Z", { vul: "#e8504a", lijn: NAVY, dik: 5, hoek: true });
  pad(c, "M18 22 L30 8 L40 20 L50 8 L62 22 Q40 30 18 22 Z", { vul: "#5fbf6a", lijn: NAVY, dik: 4, hoek: true });
  for (const [x, y] of [
    [28, 38],
    [44, 36],
    [56, 46],
    [36, 52],
    [48, 62],
    [26, 50],
    [40, 72],
  ])
    ovaal(c, x, y, 2.6, 3.6, PALET.geelLicht);
}
function tekenZak(c: C) {
  pad(c, "M36 50 C18 84, 14 140, 30 168 H120 C136 140, 132 84, 114 50 Z", { vul: PALET.warmwit, lijn: NAVY, hoek: true });
  pad(c, "M48 50 L38 14 H112 L102 50 Z", { vul: PALET.warmwit, lijn: NAVY, hoek: true });
  c.beginPath();
  c.roundRect(40, 42, 70, 14, 6);
  c.fillStyle = PALET.koraal;
  c.fill();
  c.strokeStyle = NAVY;
  c.lineWidth = 4;
  c.stroke();
  pad(c, "M75 150 V86", { lijn: "#c98b32", dik: 5, rond: true });
  for (const y of [94, 110, 126])
    for (const [x, hoek] of [
      [66, -30],
      [84, 30],
    ]) {
      c.save();
      c.translate(x, y);
      c.rotate((hoek * Math.PI) / 180);
      ovaal(c, 0, 0, 7, 11, PALET.geel, "#c98b32", 2);
      c.restore();
    }
}
function tekenBroodje(c: C, b: number) {
  c.beginPath();
  c.roundRect(4, 8, b - 8, 54, 27);
  c.fillStyle = "#e3a557";
  c.fill();
  c.strokeStyle = NAVY;
  c.lineWidth = LIJN;
  c.stroke();
  for (let x = 60; x < b - 40; x += 62) pad(c, `M${x - 12} 46 L${x + 12} 22`, { lijn: "#b97832", dik: 6, rond: true });
}
function tekenSliert(c: C, b: number) {
  const y = 22;
  let d = `M12 ${y}`;
  let omhoog = true;
  for (let x = 12; x < b - 12; x += 24) {
    const naar = Math.min(x + 24, b - 12);
    d += ` Q${(x + naar) / 2} ${omhoog ? y - 14 : y + 14} ${naar} ${y}`;
    omhoog = !omhoog;
  }
  pad(c, d, { lijn: NAVY, dik: 17, rond: true });
  pad(c, d, { lijn: "#ffd36b", dik: 8, rond: true });
}
function tekenDing(c: C, d: RekenDing) {
  switch (d.soort) {
    case "pannenkoek":
      return tekenPannenkoek(c);
    case "beker":
      return tekenBeker(c);
    case "glas":
      return tekenGlas(c, d.vul ?? 0);
    case "mand":
      return tekenMand(c);
    case "appel":
      return tekenAppel(c);
    case "meloen":
      return tekenMeloen(c);
    case "aardbei":
      return tekenAardbei(c);
    case "zak":
      return tekenZak(c);
    case "broodje":
      return tekenBroodje(c, maten(d).b);
    case "sliert":
      return tekenSliert(c, maten(d).b);
  }
}
/** Rand om een tekening (lijnen mogen iets buiten het vak, zoals in de SVG). */
const RAND = 10;
/** De startstreep (rt-streep): breed gedeeld door hoog. */
const SB_RATIO = 56 / 1400;

/**
 * De LICHTE RAND (Sara, 12 november 2026): de donkerblauwe lijnen van de tekeningen zijn in de donkere ruimte slecht te
 * zien. Elke tekening krijgt daarom een dunne lichte omtrek LANGS DE VORM zelf: geen vak, geen kader, geen rechthoek,
 * geen witte achtergrond. Hoe: de tekening wordt 1 keer in een hulpplaatje getekend; de omtrek is dat plaatje, in
 * 16 richtingen een klein stukje opgeschoven, 1 keer in lichte kleur gezet (alleen waar de tekening zit) en achter de
 * tekening gelegd. Dit gebeurt alleen bij het bakken van het plaatje (nooit elk beeld; HARDE REGEL 7): er is geen filter.
 */
export const LICHT_RAND = "#e4edff";
const LICHT_DIK = 3;
/** Ruimte rondom een plaatje voor de lichte rand (lijnen steken al buiten het vak). */
const LICHT_RUIMTE = 10;
function metLichteRand(c: C, teken: (c: C) => void) {
  const W = c.canvas.width;
  const H = c.canvas.height;
  const maak = () => {
    const k = document.createElement("canvas");
    k.width = W;
    k.height = H;
    return k;
  };
  const tek = maak();
  const tc = tek.getContext("2d")!;
  tc.setTransform(c.getTransform());
  teken(tc);
  const halo = maak();
  const hc = halo.getContext("2d")!;
  const r = LICHT_DIK * c.getTransform().a;
  for (let i = 0; i < 16; i++) {
    const hoek = (i / 16) * Math.PI * 2;
    hc.drawImage(tek, Math.cos(hoek) * r, Math.sin(hoek) * r);
  }
  hc.globalCompositeOperation = "source-in";
  hc.fillStyle = LICHT_RAND;
  hc.fillRect(0, 0, W, H);
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.drawImage(halo, 0, 0);
  c.drawImage(tek, 0, 0);
  c.restore();
}

/* ---------- Phaser ---------- */

interface Scene {
  bakVooruit(dingen: RekenDing[]): void;
  zetBeeld(p: RTProps): void;
  zetGeplaatst(geplaatst: (string | null)[]): void;
  zetLicht(ids: string[]): void;
  golfBij(id: string): void;
}

type Box = import("phaser").GameObjects.Container;
type Img = import("phaser").GameObjects.Image;

function maakScene(Phaser: PhaserModule, rustig: boolean, plaatjesAan = false) {
  const Basis = holoBasis(Phaser, rustig);

  class GoudenRekentaal extends Basis implements Scene {
    beeld = "";
    p: RTProps | null = null;
    dozen = new Map<string, Box>();
    achter: import("phaser").GameObjects.GameObject[] = [];
    balk: Img | null = null;
    rondjes: Img[] = [];
    licht: string[] = [];

    constructor() {
      super("squla-rekentaal-gouden");
    }

    preload() {
      this.load.image("rt-rondje", "/rondje/rondje-rood-2.png");
      if (plaatjesAan) for (const n of RT_PLAATJES) this.load.image(`rtp-${n}`, `/voorwerpen/${n}.png?v=2`);
    }

    /** Een geladen Magnific-plaatje (null als hij niet geladen is of de les het niet aanzet). */
    bron: Bron = (naam) => (plaatjesAan && this.textures.exists(`rtp-${naam}`) ? (this.textures.get(`rtp-${naam}`).getSourceImage() as HTMLImageElement) : null);

    /** Alleen als ALLE plaatjes geladen zijn tekent de les met de Magnific-plaatjes; anders met de getekende reserve. */
    heelBepaald: boolean | null = null;
    get heel(): boolean {
      if (this.heelBepaald === null) {
        this.heelBepaald = plaatjesAan && RT_PLAATJES.every((n) => this.textures.exists(`rtp-${n}`));
        HEEL = this.heelBepaald;
      }
      return this.heelBepaald;
    }

    /** Een plaatje 1 keer bakken met de lichte rand om de vorm (zie metLichteRand); de ruimte eromheen komt erbij, het midden blijft. */
    randPlaatje(sl: string, b: number, h: number, teken: (c: C) => void, ruimte = LICHT_RUIMTE) {
      this.canvasPlaatje(sl, b + 2 * ruimte, h + 2 * ruimte, (c) => {
        c.translate(ruimte, ruimte);
        /* De getekende reserve van voor 18 november: met de lichte rand om de vorm (besluit Sara 12 november). */
        metLichteRand(c, teken);
      });
    }

    /** Het plaatje van een voorwerp (1 keer getekend per soort en maat). Een heel Magnific-plaatje past in zijn vak, gelijkmatig geschaald, midden onderaan. */
    plaatje(d: RekenDing): string {
      const { b, h } = maten(d);
      const img = this.heel ? this.bron(plaatNaam(d)) : null;
      if (img) {
        const sl = `rtp-${plaatNaam(d)}-${Math.round(b)}-${Math.round(h)}`;
        const k = Math.min(b / img.naturalWidth, h / img.naturalHeight);
        const w = img.naturalWidth * k;
        const hh = img.naturalHeight * k;
        this.canvasPlaatje(sl, b, h, (c) => {
          c.imageSmoothingQuality = "high";
          c.drawImage(img, (b - w) / 2, h - hh, w, hh);
        });
        return this.gloedPlaatje(sl, plaatNaam(d));
      }
      const sl = `rt-${d.soort}-${Math.round(b)}-${Math.round(h)}-${d.vul ?? ""}`;
      const vak = tekenVak(d);
      this.randPlaatje(sl, b, h, (c) => {
        c.scale(b / vak.b, h / vak.h);
        tekenDing(c, d);
      }, RAND);
      return sl;
    }

    /**
     * Alle plaatjes van de les alvast tekenen, verspreid over de eerste seconden (1 per 2 beeldjes), zodat het tekenen
     * van een groot plaatje (het kleed) later geen hapering geeft (HARDE REGEL 7). Het eerste beeld wacht hier niet op.
     */
    bakVooruit(dingen: RekenDing[]) {
      const taken: (() => void)[] = this.heel
        ? [
            () => this.heelWeegPlaatjes(),
            ...(["rt-tafel-rij", "rt-kleed-rij"] as const).flatMap((g) => [800, 700, 620].map((b) => () => void this.heelGrondPlaatje(g, b))),
            () => void this.heelGrondPlaatje("rt-tafel-vlak", 740),
            () => void this.heelGrondPlaatje("rt-kleed-vlak", 740),
            () => void this.heelGrondPlaatje("rt-kleed-vlak", KLEED_ONDER.b),
            ...dingen.map((d) => () => void this.plaatje(d)),
          ]
        : [
            () => this.weegPlaatjes(),
            ...(["tafel", "kleed"] as const).flatMap((g) => [
              [800, g === "kleed" ? 150 : 110],
              [740, 300],
              [740, 420],
              [620, g === "kleed" ? 110 : 80],
              [800, g === "kleed" ? 120 : 60],
            ].map(([b, h]) => () => void this.grondPlaatje(g, b, h))),
            ...dingen.map((d) => () => void this.plaatje(d)),
          ];
      taken.forEach((x, i) => this.time.delayedCall(300 + i * 34, x));
    }

    grondPlaatje(soort: "tafel" | "kleed", b: number, h: number): string {
      const sl = `rt-grond-${soort}-${b}-${h}`;
      this.randPlaatje(sl, b, h, (c) => {
        if (soort === "tafel") {
          c.beginPath();
          c.roundRect(0, 0, b, Math.min(h, 34), 10);
          c.fillStyle = "#c98b52";
          c.fill();
          c.strokeStyle = NAVY;
          c.lineWidth = LIJN;
          c.stroke();
          if (h > 34) {
            c.beginPath();
            c.roundRect(6, 34, b - 12, h - 34, 10);
            c.fillStyle = "#b5773f";
            c.fill();
          }
          return;
        }
        /* Het picknickkleed: geblokt, koraal en warmwit. */
        c.save();
        c.beginPath();
        c.roundRect(0, 0, b, h, 14);
        c.clip();
        c.fillStyle = PALET.warmwit;
        c.fillRect(0, 0, b, h);
        c.fillStyle = PALET.koraal;
        const cel = 46;
        for (let r = 0; r * cel < h; r++) for (let k = 0; k * cel < b; k++) if ((r + k) % 2 === 0) c.fillRect(k * cel, r * cel, cel, cel);
        c.restore();
        c.beginPath();
        c.roundRect(0, 0, b, h, 14);
        c.strokeStyle = NAVY;
        c.lineWidth = LIJN;
        c.stroke();
      });
      return sl;
    }

    ondergrond(soort: "tafel" | "kleed", x: number, y: number, b: number, h: number) {
      const sl = this.grondPlaatje(soort, b, h);
      const img = this.plaats(sl, x + b / 2, y + h / 2).setDepth(0);
      this.achter.push(img);
      this.tover(img);
    }

    weegPlaatjes() {
      /* De paal en de voet (vast). */
      this.randPlaatje("rt-paal", 200, 420, (c) => {
        c.translate(100 - DX, -200);
        pad(c, `M${DX - 14} ${DY} H${DX + 14} V590 H${DX - 14} Z`, { vul: PALET.petrol, lijn: NAVY });
        pad(c, `M${DX - 90} 616 L${DX - 64} 584 H${DX + 64} L${DX + 90} 616 Z`, { vul: PALET.petrol, lijn: NAVY, hoek: true });
      });
      /* Een schaal met de touwtjes; (0, 0) van de groep = de lijn bovenop de schaal. */
      this.randPlaatje("rt-schaal", 240, HANG + 50, (c) => {
        c.translate(120, HANG + 6);
        pad(c, `M-104 0 L0 ${-HANG} L104 0`, { lijn: "#d6d8e1", dik: 3 });
        pad(c, "M-112 0 A112 30 0 0 0 112 0 Z", { vul: PALET.warmwit, lijn: NAVY, hoek: true });
      });
      this.randPlaatje("rt-balk", 2 * ARM + 34, 28, (c) => {
        c.beginPath();
        c.roundRect(5, 5, 2 * ARM + 24, 18, 9);
        c.fillStyle = PALET.geel;
        c.fill();
        c.strokeStyle = NAVY;
        c.lineWidth = 5;
        c.stroke();
      });
      this.randPlaatje("rt-spil", 40, 40, (c) => ovaal(c, 20, 20, 15, 15, PALET.koraal, NAVY, 5));
    }

    /* ---------- de plaatjes-versie: alles HEEL uit Magnific ---------- */

    gronden: { naam: string; x0: number; x1: number; top: number; bottom: number; y: number; h: number; schuin: [number, number] | null }[] = [];
    /** De startstreep bij "onder" (voor de zweef-controle): midden en boven- en onderkant. */
    streepMaat: { x: number; top: number; bottom: number } | null = null;
    /** Weegschaal: de schalen (x, de stand van de bovenkant van de schaal bij recht en aan het eind) en het voorwerp erop. */
    schalen: { x: number; recht: number; eind: number; doos: Box | null }[] = [];
    weegBeelden: { recht: Img; scheef: Img } | null = null;
    weegP = 0;

    /** De zachte hologram-gloed van Synthesis, 1 keer in het plaatje gebakken (nooit per beeld uitrekenen); geen witte rand. */
    gloedPlaatje(sl: string, naam: string): string {
      const doel = `${sl}-g`;
      this.bak(sl, doel, GLOED[naam] ?? 0x9fe3ff);
      return doel;
    }

    heelGrondPlaatje(naam: string, b: number): string {
      const sl = `rtg-${naam}-${Math.round(b)}`;
      const img = this.bron(naam)!;
      const h = b / RATIO[naam];
      this.canvasPlaatje(sl, b, h, (c) => {
        c.imageSmoothingQuality = "high";
        c.drawImage(img, 0, 0, b, h);
      });
      return this.gloedPlaatje(sl, naam);
    }

    /** Een ondergrond neerzetten (x = linkerkant, y = bovenkant). Geeft de hoogte terug. */
    heelGrond(naam: string, x: number, y: number, b: number): number {
      const h = b / RATIO[naam];
      const o = this.plaats(this.heelGrondPlaatje(naam, b), x + b / 2, y + h / 2).setDepth(0);
      this.achter.push(o);
      this.tover(o);
      const [b0, b1] = BAND[naam];
      this.gronden.push({ naam, x0: x, x1: x + b, top: y + b0 * h, bottom: y + b1 * h, y, h, schuin: SCHUIN[naam] ?? null });
      return h;
    }

    /** Een rij-ondergrond waar de voeten op de lijn `voetY` staan. */
    heelRij(naam: string, x: number, voetY: number, b: number) {
      this.heelGrond(naam, x, voetY - VOET[naam] * (b / RATIO[naam]), b);
    }

    heelWeegPlaatjes() {
      for (const [n, sl] of [["rt-weegschaal-recht", "rtw-recht"], ["rt-weegschaal-links", "rtw-links"]] as const) {
        const img = this.bron(n)!;
        this.canvasPlaatje(sl, W_B, W_H, (c) => {
          c.imageSmoothingQuality = "high";
          c.drawImage(img, 0, 0, W_B, W_H);
        });
        this.gloedPlaatje(sl, "rt-weegschaal");
      }
    }

    /** Het tafereel met de Magnific-plaatjes: de voorwerpen staan ECHT OP het hout, het kleed of in de schaal. */
    bouwHeel(p: RTProps) {
      const n = p.dingen.length;
      const tafel = p.ondergrond === "tafel";
      const rij = tafel ? "rt-tafel-rij" : "rt-kleed-rij";
      if (p.indeling === "rij") this.heelRij(rij, 20, 540, 800);
      else if (p.indeling === "onder") {
        const ys = ysOnder(n);
        const naam = tafel ? "rt-tafel-vlak" : "rt-kleed-vlak";
        /* Het kleed is in perspectief getekend (boven smaller dan onder). Keuring 19 november 2026: het lange broodje
           stak rechts buiten het kleed en de startstreep stond links naast het kleed. Daarom is het kleed bij "onder"
           breder (830 i.p.v. 740) en hoger gezet, zodat de bovenste rij en de hele streep echt OP het kleed liggen;
           de streep is iets korter (35 i.p.v. 45 punten boven en onder de rijen). De tafel blijft zoals hij was. */
        if (tafel) this.heelGrond(naam, 60, ys[0] - 80, 740);
        else this.heelGrond(naam, KLEED_ONDER.x, KLEED_ONDER.top, KLEED_ONDER.b);
        /* De startstreep (heel plaatje): de slierten en broodjes beginnen er allemaal bij. */
        const sh = ys[ys.length - 1] - ys[0] + (tafel ? 90 : 70);
        const sb = sh * (SB_RATIO);
        const sl = `rtp-streep-${Math.round(sh)}`;
        const img = this.bron("rt-streep")!;
        this.canvasPlaatje(sl, sb, sh, (c) => {
          c.imageSmoothingQuality = "high";
          c.drawImage(img, 0, 0, sb, sh);
        });
        const streep = this.plaats(this.gloedPlaatje(sl, "rt-streep"), 110, (ys[0] + ys[ys.length - 1]) / 2).setDepth(1);
        this.streepMaat = { x: 110, top: (ys[0] + ys[ys.length - 1]) / 2 - sh / 2, bottom: (ys[0] + ys[ys.length - 1]) / 2 + sh / 2 };
        this.achter.push(streep);
        this.tover(streep);
      } else if (p.indeling === "weegschaal") {
        /* De tafel (of het kleed) waar de voet van de weegschaal op staat. */
        const voet = W_T + W_H;
        this.heelRij(rij, DX - 310, voet, 620);
        this.heelWeegPlaatjes();
        const linksZwaar = p.zwaar === p.dingen[0]?.id;
        const recht = this.plaats("rtw-recht-g", DX, W_T + W_H / 2).setDepth(1);
        const scheef = this.plaats("rtw-links-g", DX, W_T + W_H / 2).setDepth(1).setAlpha(0);
        if (!linksZwaar) scheef.setFlipX(true);
        this.achter.push(recht, scheef);
        this.tover(recht);
        this.weegBeelden = { recht, scheef };
        const stand = (links: boolean) => (links === linksZwaar ? W_RIM.laag : W_RIM.hoog);
        this.schalen = p.dingen.slice(0, 2).map((d, i) => ({ x: i === 0 ? DX - W_AFSTAND : DX + W_AFSTAND, recht: W_RIM.recht, eind: stand(i === 0), doos: null as Box | null }));
      } else {
        /* Op volgorde: boven de voorwerpen op het kleed (of de tafel), onder een houten plank met 3 plekken. */
        this.heelRij(rij, 20, VOLG_BOVEN, 800);
        this.heelRij("rt-tafel-rij", 70, VOLG_ONDER_HEEL, 700);
        const plek = this.bron("rt-plek")!;
        const opMaat = [...p.dingen].sort((x, y) => maten(x).b * maten(x).h - maten(y).b * maten(y).h);
        opMaat.forEach((d, i) => {
          const { b, h } = maten(d);
          const zijde = Math.max(70, Math.min(96, Math.max(b, h) * 0.5 + 34));
          const sl = `rtp-plek-${Math.round(zijde)}`;
          this.canvasPlaatje(sl, zijde, zijde, (c) => {
            c.imageSmoothingQuality = "high";
            c.drawImage(plek, 0, 0, zijde, zijde);
          });
          const o = this.plaats(this.gloedPlaatje(sl, "rt-plek"), PLEK_X[i], VOLG_ONDER_HEEL - zijde / 2 + 14).setDepth(1);
          this.achter.push(o);
          this.tover(o);
        });
      }
      /* De voorwerpen. */
      p.dingen.forEach((d, i) => {
        const pl = plekVan(p.indeling === "weegschaal" ? { ...p, zwaar: undefined, dingen: p.dingen } : p, d.id);
        if (!pl) return;
        /* Op de weegschaal: eerst recht (het voorwerp zakt of stijgt daarna mee met zijn schaal). */
        const y = p.indeling === "weegschaal" ? W_T + W_RIM.recht + ZINK : pl.y;
        const x = p.indeling === "weegschaal" ? (i === 0 ? DX - W_AFSTAND : DX + W_AFSTAND) : pl.x;
        const doos = this.add.container(x, y).setDepth(5);
        doos.add(this.plaats(this.plaatje(d), 0, -pl.h / 2));
        doos.setData("h", pl.h);
        this.dozen.set(d.id, doos);
        if (this.schalen[i]) this.schalen[i].doos = doos;
        this.tover(doos, { vertraging: 80 + i * 70 });
      });
      if (p.indeling === "weegschaal") {
        /* Eerst recht, dan rustig naar de zware kant (na 0,45 s, 0,9 s lang): het plaatje wisselt zacht en de voorwerpen gaan met hun schaal mee. */
        this.kantel(450);
      }
      this.zetLicht(this.licht);
    }

    /** De weegschaal laten kantelen: eerst recht, dan na `wacht` ms 0,9 s lang naar de zware kant (ook voor de zweefcontrole). */
    kantel(wacht: number) {
      if (this.rustig) {
        this.zetWeegP(1);
        return;
      }
      this.zetWeegP(0);
      const stap = { p: 0 };
      this.tweens.add({ targets: stap, p: 1, delay: wacht, duration: 900, ease: "Sine.easeInOut", onUpdate: () => this.zetWeegP(stap.p), onComplete: () => this.zetWeegP(1) });
    }

    /** De weegschaal op stand `q` (0 = recht, 1 = helemaal gekanteld): plaatjes, en elk voorwerp staat op zijn schaal. */
    zetWeegP(q: number) {
      this.weegP = q;
      const w = this.weegBeelden;
      if (w) {
        w.scheef.setAlpha(Math.min(1, q * 2));
        w.recht.setAlpha(q < 0.5 ? 1 : Math.max(0, (1 - q) * 2));
      }
      for (const s of this.schalen) if (s.doos) s.doos.y = W_T + s.recht + (s.eind - s.recht) * q + ZINK;
    }

    /** Voor de zweefcontrole (scripts/zweef-controle.mjs): waar staat elk voorwerp en waar is zijn ondergrond. */
    meet() {
      const sleutel = (id: string) => this.p?.dingen.find((d) => d.id === id);
      return {
        beeld: this.beeld,
        indeling: this.p?.indeling ?? null,
        heel: this.heel,
        weegP: this.weegP,
        dingen: [...this.dozen.entries()].map(([id, doos]) => ({ id, soort: sleutel(id)?.soort ?? "", x: doos.x, voet: doos.y, b: sleutel(id) ? maten(sleutel(id)!).b : 0, h: sleutel(id) ? maten(sleutel(id)!).h : 0 })),
        gronden: this.gronden,
        streep: this.streepMaat,
        schalen: this.schalen.map((s) => ({ x: s.x, bovenkant: W_T + s.recht + (s.eind - s.recht) * this.weegP, doos: s.doos ? [...this.dozen.entries()].find(([, d]) => d === s.doos)?.[0] ?? null : null })),
      };
    }

    weegschaal(p: RTProps) {
      this.weegPlaatjes();
      const paal = this.plaats("rt-paal", DX, 410).setDepth(1);
      this.achter.push(paal);
      this.tover(paal);
      const [a, b] = p.dingen;
      const linksZwaar = p.zwaar === a?.id;
      const dl = linksZwaar ? ZAK : -ZAK;
      const schalen: [number, number, RekenDing | undefined][] = [
        [DX - ARM, dl, a],
        [DX + ARM, -dl, b],
      ];
      const naar: { doos: Box; dy: number }[] = [];
      for (const [x, dy, d] of schalen) {
        const schaal = this.add.container(x, DY + HANG).setDepth(2);
        schaal.add(this.plaats("rt-schaal", 0, -HANG - 6 + (HANG + 50) / 2));
        this.achter.push(schaal);
        this.tover(schaal);
        naar.push({ doos: schaal, dy });
        if (d) {
          const doos = this.dozen.get(d.id);
          if (doos) naar.push({ doos, dy });
        }
      }
      this.balk = this.plaats("rt-balk", DX, DY).setDepth(3);
      const spil = this.plaats("rt-spil", DX, DY).setDepth(4);
      this.achter.push(this.balk, spil);
      this.tover(this.balk);
      this.tover(spil);
      /* Eerst recht, dan rustig naar de zware kant (zoals het oude vlak: na 0,45 s, 0,9 s lang). */
      const hoek = ((linksZwaar ? -KANTEL : KANTEL) * Math.PI) / 180;
      if (this.rustig) {
        this.balk.setRotation(hoek);
        for (const { doos, dy } of naar) doos.y += dy;
        return;
      }
      this.tweens.add({ targets: this.balk, rotation: hoek, delay: 450, duration: 900, ease: "Sine.easeInOut" });
      for (const { doos, dy } of naar) this.tweens.add({ targets: doos, y: doos.y + dy, delay: 450, duration: 900, ease: "Sine.easeInOut" });
    }

    zetBeeld(p: RTProps) {
      const nieuw = p.beeld !== this.beeld;
      const w = window as unknown as { __rtMeet?: () => unknown; __rtKantel?: () => void };
      w.__rtMeet = () => this.meet();
      w.__rtKantel = () => this.kantel(0);
      this.p = p;
      if (!nieuw) return;
      this.beeld = p.beeld;
      for (const o of this.achter) this.verdwijn(o as Box);
      for (const d of this.dozen.values()) this.verdwijn(d);
      this.achter = [];
      this.dozen.clear();
      this.balk = null;
      this.gronden = [];
      this.streepMaat = null;
      this.schalen = [];
      this.weegBeelden = null;
      if (!p.indeling) return;
      if (this.heel) {
        this.bouwHeel(p);
        return;
      }
      const n = p.dingen.length;
      /* De ondergrond (zoals het oude vlak, 60 punten naar links). */
      /* Met de plaatjes staan de voorwerpen ECHT OP het hout of het kleed (Sara, 18 november 2026): de ondergrond begint hoger, de voeten staan er een stuk in. */
      const op = false;
      if (p.indeling === "rij") this.ondergrond(p.ondergrond, 20, op ? 490 : p.ondergrond === "kleed" ? 510 : 540, 800, op ? 170 : p.ondergrond === "kleed" ? 150 : 110);
      else if (p.indeling === "onder") {
        const ys = ysOnder(n);
        const top = ys[0] - 80;
        const bodem = ys[ys.length - 1] + 80;
        this.ondergrond(p.ondergrond, 60, top, 740, bodem - top);
        /* De startstreep (gestippeld). */
        const sl = `rt-streep-${bodem - top}`;
        this.randPlaatje(sl, 12, bodem - top - 28, (c) => {
          c.setLineDash([12, 10]);
          c.lineCap = "round";
          c.strokeStyle = NAVY;
          c.lineWidth = 5;
          c.beginPath();
          c.moveTo(6, 3);
          c.lineTo(6, bodem - top - 31);
          c.stroke();
        });
        const streep = this.plaats(sl, 120, (top + bodem) / 2).setDepth(1);
        this.achter.push(streep);
        this.tover(streep);
      } else if (p.indeling === "weegschaal") this.ondergrond(p.ondergrond, 110, op || p.ondergrond === "kleed" ? 586 : 616, 620, op || p.ondergrond === "kleed" ? 110 : 80);
      else {
        this.ondergrond(p.ondergrond, 20, op || p.ondergrond === "kleed" ? VOLG_BOVEN - 30 : VOLG_BOVEN, 800, op || p.ondergrond === "kleed" ? 120 : 60);
        /* De plank met 3 lege plekken die van klein naar groot gaan (zoals het oude vlak). */
        this.randPlaatje("rt-plank", 770, 32, (c) => {
          c.beginPath();
          c.roundRect(4, 4, 760, 22, 8);
          c.fillStyle = "#c98b52";
          c.fill();
          c.strokeStyle = NAVY;
          c.lineWidth = LIJN;
          c.stroke();
        });
        const plank = this.plaats("rt-plank", 420, VOLG_ONDER + 11).setDepth(1);
        this.achter.push(plank);
        this.tover(plank);
        const opMaat = [...p.dingen].sort((x, y) => maten(x).b * maten(x).h - maten(y).b * maten(y).h);
        opMaat.forEach((d, i) => {
          const { b, h } = maten(d);
          const sl = `rt-plek-${Math.round(b)}-${Math.round(h)}`;
          this.canvasPlaatje(sl, b + 24, h + 18, (c) => {
            c.setLineDash([12, 9]);
            c.strokeStyle = "rgba(160,180,220,0.55)";
            c.lineWidth = 4;
            c.beginPath();
            c.roundRect(6, 6, b + 12, h + 6, 16);
            c.stroke();
          });
          const plek = this.plaats(sl, PLEK_X[i], VOLG_ONDER - h / 2 - 7).setDepth(1);
          this.achter.push(plek);
          this.tover(plek);
        });
      }
      /* De voorwerpen. */
      p.dingen.forEach((d, i) => {
        const pl = plekVan(p.indeling === "weegschaal" ? { ...p, zwaar: undefined, dingen: p.dingen } : p, d.id);
        if (!pl) return;
        /* Op de weegschaal: eerst recht (de schaal zakt of stijgt daarna mee). */
        const y = p.indeling === "weegschaal" ? DY + HANG - 4 : pl.y;
        const doos = this.add.container(pl.x, y).setDepth(5);
        doos.add(this.plaats(this.plaatje(d), 0, -pl.h / 2));
        doos.setData("h", pl.h);
        this.dozen.set(d.id, doos);
        this.tover(doos, { vertraging: 80 + i * 70 });
      });
      if (p.indeling === "weegschaal") this.weegschaal(p);
      this.zetLicht(this.licht);
    }

    zetGeplaatst(geplaatst: (string | null)[]) {
      const p = this.p;
      if (!p || p.indeling !== "volgorde") return;
      this.p = { ...p, geplaatst };
      for (const d of p.dingen) {
        const doos = this.dozen.get(d.id);
        const pl = plekVan(this.p, d.id);
        if (!doos || !pl || (Math.abs(doos.x - pl.x) < 1 && Math.abs(doos.y - pl.y) < 1)) continue;
        /* Alleen de beweeg-tween stoppen (nooit killTweensOf: dan blijft iets van tover() doorzichtig; keuring Getallenlijn). */
        (doos.getData("beweeg") as import("phaser").Tweens.Tween | undefined)?.stop();
        if (this.rustig) doos.setPosition(pl.x, pl.y);
        else doos.setData("beweeg", this.tweens.add({ targets: doos, x: pl.x, y: pl.y, duration: 380, ease: "Cubic.easeOut" }));
      }
      this.zetLicht(this.licht);
    }

    /**
     * Wat Bliepo noemt licht op (Sara, 29/30 nov 2026, BOUWREGELS 15.61): GEEN rood rondje meer, maar alleen een felle gele
     * rand om precies dat voorwerp; het voorwerp houdt zijn eigen kleur, er ligt niets overheen en de rest blijft gewoon.
     * Het rondje (`rt-rondje`, `this.rondjes`) wordt niet meer getoond (WEGGEHAALD.md, 30 nov 2026).
     */
    zetLicht(ids: string[]) {
      this.licht = [...ids];
      this.rondjes.forEach((r) => r.setVisible(false));
      for (const [id, doos] of this.dozen) {
        const im = doos.list[0] as Img | undefined;
        if (!im || !im.active) continue;
        const basis = (im.getData("basis") as string | undefined) ?? im.texture.key;
        if (!im.getData("basis")) im.setData("basis", basis);
        const doel = ids.includes(id) ? this.texRand(basis) : basis;
        if (doel && im.texture.key !== doel) im.setTexture(doel);
      }
    }

    /**
     * Sterk oplichten (zoals squla-splitsen-vlak, door Sara "perfect" gevonden): hetzelfde plaatje met een felle gele rand
     * en gloed erbuiten, 1 keer gebakken (HARDE REGEL 7). Bij een plaatje met de zachte hologram-gloed (`…-g`) komt de rand
     * om het plaatje zelf (de canvas eronder); de schaal en het midden blijven gelijk.
     */
    texRand(basis: string): string {
      const bronSl = basis.endsWith("-g") && this.textures.exists(basis.slice(0, -2)) ? basis.slice(0, -2) : basis;
      const naam = `${bronSl}-rand`;
      if (this.textures.exists(naam)) return naam;
      const bron = this.textures.get(bronSl).getSourceImage() as HTMLCanvasElement | HTMLImageElement;
      if (!(bron instanceof HTMLCanvasElement) && !(bron instanceof HTMLImageElement)) return basis;
      const w = bron.width;
      const h = bron.height;
      const m = Math.min(w, h);
      const dik = Math.max(4, Math.min(m * 0.04, 9));
      const pad = Math.ceil(dik * 4);
      const doek = document.createElement("canvas");
      doek.width = w + 2 * pad;
      doek.height = h + 2 * pad;
      const c = doek.getContext("2d")!;
      const vorm = document.createElement("canvas");
      vorm.width = w;
      vorm.height = h;
      const v = vorm.getContext("2d")!;
      v.drawImage(bron, 0, 0);
      v.globalCompositeOperation = "source-in";
      v.fillStyle = "#fff23a";
      v.fillRect(0, 0, w, h);
      c.shadowColor = "#ffd400";
      c.shadowBlur = dik * 2.5;
      for (let i = 0; i < 16; i++) c.drawImage(vorm, pad + Math.cos((i / 16) * 2 * Math.PI) * dik, pad + Math.sin((i / 16) * 2 * Math.PI) * dik);
      c.shadowBlur = 0;
      c.drawImage(bron, pad, pad);
      this.textures.addCanvas(naam, doek);
      return naam;
    }

    golfBij(id: string) {
      const p = this.p;
      const pl = p ? plekVan(p, id) : null;
      if (pl) this.golf(pl.x, pl.y - pl.h / 2);
    }

    /** Voor `npm run vloeiend`: steeds een ander tafereel tevoorschijn toveren (ook de weegschaal), rondjes en een golf. */
    demo(ms: number) {
      const eind = performance.now() + ms;
      let k = 0;
      const beelden: Omit<RTProps, "beeld">[] = [
        { indeling: "weegschaal", ondergrond: "tafel", zwaar: "m", dingen: [{ id: "a", soort: "appel", naam: "a" }, { id: "m", soort: "meloen", naam: "m", maat: 0.8 }] },
        { indeling: "rij", ondergrond: "kleed", dingen: [{ id: "a", soort: "mand", naam: "a", maat: 0.85 }, { id: "b", soort: "mand", naam: "b", maat: 1.12 }, { id: "c", soort: "mand", naam: "c", maat: 0.6 }] },
        { indeling: "onder", ondergrond: "kleed", dingen: [{ id: "a", soort: "broodje", naam: "a", lengte: 300 }, { id: "b", soort: "broodje", naam: "b", lengte: 640 }, { id: "c", soort: "broodje", naam: "c", lengte: 470 }] },
        { indeling: "volgorde", ondergrond: "kleed", geplaatst: [null, null, null], dingen: [{ id: "a", soort: "appel", naam: "a", maat: 0.95 }, { id: "b", soort: "appel", naam: "b", maat: 1.3 }, { id: "c", soort: "appel", naam: "c", maat: 0.6 }] },
      ];
      const stap = () => {
        if (performance.now() > eind) return;
        const b = beelden[k % beelden.length];
        this.zetBeeld({ ...b, beeld: `demo-${k++}` });
        const ids = b.dingen.map((d) => d.id);
        ids.forEach((id, i) => this.time.delayedCall(250 + i * 180, () => this.zetLicht([id])));
        if (b.indeling === "volgorde") this.time.delayedCall(800, () => this.zetGeplaatst(["c", null, null]));
        this.time.delayedCall(900, () => {
          this.zetLicht([]);
          this.golfBij(ids[1]);
        });
        this.time.delayedCall(1300, stap);
      };
      stap();
    }
  }
  return GoudenRekentaal as unknown as new () => import("phaser").Scene;
}

/* ---------- het vlak ---------- */

export function RekentaalGoudenVlak(props: RTProps & Vlakbasis) {
  const { beeld, indeling, dingen, ondergrond, zwaar, geplaatst, licht = [], kies = null, hulphand = null, golf = null, voorbak, plaatjes = false, meld, schaal } = props;
  const plaatjesRef = useRef(plaatjes);
  const { plek, scene } = useHoloMotor<Scene>(schaal, (P, r) => maakScene(P, r, plaatjesRef.current));
  const dingSleutel = JSON.stringify(dingen);
  const lijst = useMemo(() => JSON.parse(dingSleutel) as RekenDing[], [dingSleutel]);
  const plaatsSleutel = (geplaatst ?? []).join(",");
  const lichtSleutel = licht.join(",");
  const voorbakRef = useRef(voorbak);
  useEffect(() => {
    if (scene && voorbakRef.current) scene.bakVooruit(voorbakRef.current);
  }, [scene]);

  useEffect(() => {
    scene?.zetBeeld({ beeld, indeling, dingen: lijst, ondergrond, zwaar, geplaatst: plaatsSleutel ? plaatsSleutel.split(",").map((x) => x || null) : [] });
    /* Alleen bij een nieuw beeld (de rest gaat via de effecten hieronder). */
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, beeld]);
  useEffect(() => {
    if (indeling === "volgorde") scene?.zetGeplaatst(plaatsSleutel ? plaatsSleutel.split(",").map((x) => x || null) : [null, null, null]);
  }, [scene, plaatsSleutel, indeling, beeld]);
  useEffect(() => {
    scene?.zetLicht(lichtSleutel ? lichtSleutel.split(",") : []);
  }, [scene, lichtSleutel, beeld, plaatsSleutel]);
  const vorigGolf = useRef(golf?.n ?? 0);
  useEffect(() => {
    if (!scene || !golf || golf.n === vorigGolf.current) return;
    vorigGolf.current = golf.n;
    scene.golfBij(golf.id);
  }, [scene, golf]);

  const p = { indeling, dingen: lijst, zwaar, geplaatst: plaatsSleutel ? plaatsSleutel.split(",").map((x) => x || null) : [] };
  return (
    <div className={s.vlak} data-rekentaal-gouden="">
      <div ref={plek} style={HOLO_CANVAS} aria-hidden />
      {kies &&
        lijst.map((d) => {
          const r = plekVan(p, d.id);
          if (!r) return null;
          const vinkje = kies.gekozen === d.id;
          const mag = kies.tikbaar.includes(d.id);
          const opPlank = indeling === "volgorde" && p.geplaatst.includes(d.id);
          return (
            <button
              key={`${beeld}-${d.id}`}
              type="button"
              className={s.knop}
              style={{ left: r.x - r.b / 2, top: r.y - r.h, width: r.b, height: r.h }}
              data-ding={d.naam}
              /* Wat al gekozen is of al op de plank staat, heeft geen data-plek: dan tikt de speelcontrole iets anders aan
                 (geleerd bij Getallenlijn). */
              data-plek={mag && !vinkje && !opPlank ? "ding" : undefined}
              data-gekozen={vinkje ? "" : undefined}
              disabled={!mag}
              aria-label={d.naam}
              aria-pressed={vinkje}
              onClick={() => {
                if (mag) meld({ soort: "rtTik", id: d.id });
              }}
            >
              {vinkje && <Vinkje />}
            </button>
          );
        })}
      {hulphand && (
        <HulphandDom key={hulphand.sleutel} left={hulphand.plek.x} top={hulphand.plek.y} animatie={s.tikGebaar} handKlasse={s.hand} reserve={
          <svg viewBox="0 0 90 120" className={s.handTekening}>
            <g>
              <rect x="34" y="6" width="20" height="62" rx="10" />
              <rect x="16" y="52" width="60" height="56" rx="18" />
              <rect x="52" y="50" width="17" height="30" rx="8" />
              <rect x="64" y="58" width="15" height="28" rx="7" />
              <rect x="8" y="66" width="18" height="30" rx="9" />
            </g>
            <path d="M54 66v12M66 70v14" className={s.lijn} />
          </svg>
        } />
      )}
    </div>
  );
}

function Vinkje() {
  return (
    <span className={s.vinkje} aria-hidden data-vinkje="">
      <svg viewBox="0 0 24 24">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}
