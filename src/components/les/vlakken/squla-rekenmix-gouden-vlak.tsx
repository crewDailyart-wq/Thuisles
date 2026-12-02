"use client";

/**
 * Het speelvlak van de GOUDEN LES REKENMIX (squla-rekenmix-mix1-1-gouden, 11 november 2026; BOUWREGELS 15.25).
 * Een nieuw vlak naast SqulaRekenmix (squla-rekenmix-vlak.tsx); dat vlak en de oude les blijven zoals ze zijn.
 *
 * Alle vragen van deze les zijn telvragen; het vlak doet daarom precies wat het vlak van de gouden les Tellen doet
 * (squla-tellen-gouden-vlak.tsx), maar met de dingen van de Rekenmix (appels, ballen, potloden, auto's, bloemen,
 * knikkers, sterren; de vaste plaatjes uit public/voorwerpen, getekend zoals in de oude Rekenmix-les) en met hun eigen
 * plek (door elkaar, in rijen of 2 aan 2):
 *   - `nummers`: per ding het nummer dat erbij staat (0 = geen), in de kleur van het ding (BOUWREGELS 2.1, 2.2);
 *   - `tikbaar`: elk ding zonder nummer is een (onzichtbare) knop; een tik meldt `{ soort: "telTik", index }`;
 *   - `hand`: het hulphandje (15.19) wijst naar dit ding, schuin vanuit de lege ruimte rechtsonder;
 *   - `goed` / `fout`: tellers; ophogen = lichtgolf of zacht schudden (zoals Tellen).
 * Vaste zone (15.30): alles past in x 60–820 en y 40–660 van het vlak (980 × 720), links van het tekstvak.
 * Alle plaatjes worden 1 keer getekend (geen live filters; HARDE REGEL 7).
 */

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import type { Vlakbasis } from "../soort";
import { holoBasis, TX, type PhaserModule } from "../holo/basis";
import { HULPHAND_ANKER, HULPHAND_SCHAAL, laadHulphand } from "../holo/hulphand";
import { HOLO_CANVAS, useHoloMotor } from "../holo/motor";
import { LABELKLEUR, RM_MAAT, tekenDing } from "./squla-rekenmix-tekenen";
import s from "./squla-tellen-gouden.module.css";

export { KaartRekenmix as KaartRekenmixGouden } from "./squla-rekenmix-vlak";

/** 1 ding: het plaatje (naam in public/voorwerpen) en zijn plek, in punten ten opzichte van het midden van de tekening. */
export type RmgDing = { beeld: string; x: number; y: number; m: number; boven: number };
/** `reserveer`: zoveel punten bovenaan vrijhouden (Rekenmix 3 splitsen: daar staat het splitsbeen). */
export type RmgOpgave = { id: string; dingen: RmgDing[]; reserveer?: number };
/** Het splitsbeen (Rekenmix 3 splitsen): het totaal en het deel dat je ziet (allebei in de kleur van het ding, 19 nov) en een vraagteken. */
export type Splitsbeen = { tot: number; deel: number; kleur: string };

export type GoudenRekenmixProps = {
  opgave: RmgOpgave | null;
  nummers?: number[];
  /** De kleur van de nummers: de kleurnaam van het ding (dezelfde namen als in Bliepo's zinnen). */
  kleur?: string;
  tikbaar?: boolean;
  /** Alleen deze dingen zijn tikbaar (Rekenmix 4: in een druk plaatje tellen alleen de dingen van 1 soort mee). Zonder: alle dingen. */
  tikbaarOp?: number[];
  /** Deze dingen zijn er (nog) niet: onzichtbaar. Zodra ze uit de lijst gaan, wippen ze in beeld (de dingen uit de doos). */
  verborgen?: number[];
  splitsbeen?: Splitsbeen | null;
  /** Welk rondje van het splitsbeen Bliepo noemt (30 nov 2026, 15.61): dat krijgt een felle gele rand. */
  lichtBeen?: ("tot" | "deel" | "vraag")[];
  /** Een vinkje op dit ding (Rekenmix 2: het gekozen plaatje; alleen een vinkje, geen gloed, BOUWREGELS 6.5). */
  vinkje?: number | null;
  /** De tikvlakken zijn rechthoekig over het hele plaatje (Rekenmix 2: een boterham of spiesje kiezen). */
  vierkant?: boolean;
  hand?: number | null;
  /** Wat Bliepo noemt (Sara, 29/30 nov 2026, BOUWREGELS 15.61): deze dingen krijgen alleen een felle gele rand. Zonder: niets (oude stand). */
  licht?: number[];
  goed?: number;
  fout?: number;
  /** Alle plaatjes van de les: vooruit tekenen (geen hapering later). */
  voorraad?: string[];
};

/** Waar de dingen mogen staan (vaste zone, links van het tekstvak; 15.30). */
const ZONE = { x0: 60, x1: 820, y0: 40, y1: 660 };
/** Hoe groot een ding hooguit getoond wordt ten opzichte van zijn eigen maat (niet te groot bij weinig dingen). */
const MAX_SCHAAL = 1.25;

/** De plekken in punten van het vlak: alles (met de nummers erboven) zo groot mogelijk in de zone, in het midden. */
export function indeling(o: RmgOpgave) {
  const links = Math.min(...o.dingen.map((d) => d.x - d.m / 2));
  const rechts = Math.max(...o.dingen.map((d) => d.x + d.m / 2));
  const boven = Math.min(...o.dingen.map((d) => d.y - d.boven - 22));
  const onder = Math.max(...o.dingen.map((d) => d.y + d.m / 2));
  const y0 = ZONE.y0 + (o.reserveer ?? 0);
  const f = Math.min(MAX_SCHAAL, (ZONE.x1 - ZONE.x0) / (rechts - links), (ZONE.y1 - y0) / (onder - boven));
  const cx = (ZONE.x0 + ZONE.x1) / 2 - ((links + rechts) / 2) * f;
  const cy = (y0 + ZONE.y1) / 2 - ((boven + onder) / 2) * f;
  return { id: o.id, f, plekken: o.dingen.map((d) => ({ beeld: d.beeld, x: cx + d.x * f, y: cy + d.y * f, m: d.m * f, boven: d.boven * f })) };
}
type Ind = ReturnType<typeof indeling>;

interface Scene {
  zetIndeling(o: Ind | null): void;
  pop(i: number): void;
  zetHand(i: number | null): void;
  zetVerborgen(lijst: number[]): void;
  zetLicht(ids: number[]): void;
  goed(): void;
  fout(): void;
  bakVooruit(namen: string[]): void;
}

function maakScene(Phaser: PhaserModule, rustig: boolean) {
  const Basis = holoBasis(Phaser, rustig);
  type Img = import("phaser").GameObjects.Image;
  type Box = import("phaser").GameObjects.Container;

  class GoudenRekenmix extends Basis implements Scene {
    groep: Box | null = null;
    items: Img[] = [];
    ind: Ind | null = null;
    hand!: Img;
    handI: number | null = null;
    nieuweHand = false;
    wachtrij: string[] = [];

    constructor() {
      super("squla-rekenmix-gouden");
    }

    maak() {
      /* Het hulphandje: dezelfde simpele witte hand als in de gouden les Tellen (stijl B). */
      this.canvasPlaatje("rmg-hand", 90, 120, (c) => {
        const vorm = () => {
          c.beginPath();
          c.roundRect(34, 6, 20, 62, 10);
          c.roundRect(16, 52, 60, 56, 18);
          c.roundRect(52, 50, 17, 30, 8);
          c.roundRect(64, 58, 15, 28, 7);
          c.roundRect(8, 66, 18, 30, 9);
        };
        c.save();
        c.shadowColor = "rgba(0,0,20,0.45)";
        c.shadowBlur = 10;
        c.shadowOffsetY = 4;
        c.fillStyle = "#ffffff";
        vorm();
        c.fill();
        c.restore();
        c.strokeStyle = "#2b3a66";
        c.lineWidth = 3;
        vorm();
        c.stroke();
        c.fillStyle = "#ffffff";
        vorm();
        c.fill();
        c.strokeStyle = "rgba(43,58,102,0.55)";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(54, 66);
        c.lineTo(54, 78);
        c.moveTo(66, 70);
        c.lineTo(66, 84);
        c.stroke();
      });
      this.hand = this.plaats("rmg-hand", 0, 0).setOrigin(0.48, 0.03).setVisible(false).setDepth(10);
      /* Het Magnific-hulphandje (17 nov 2026): zodra het plaatje geladen is, vervangt het de getekende hand (die blijft als reserve). */
      void laadHulphand().then((img) => {
        if (!img || !this.sys?.isActive()) return;
        if (!this.textures.exists("rmg-hand-magnific")) this.textures.addImage("rmg-hand-magnific", img);
        this.nieuweHand = true;
        this.hand.setTexture("rmg-hand-magnific").setOrigin(HULPHAND_ANKER.x, HULPHAND_ANKER.y);
        if (this.handI != null) {
          const i = this.handI;
          this.handI = null;
          this.zetHand(i);
        }
      });
      /* Plaatjes die al gevraagd waren voor de scène klaar was, verspreid tekenen (1 per 2 beeldjes; geleerd bij Rekentaal). */
      this.bakStap();
    }

    tex(beeld: string) {
      const sl = `rmg-${beeld}`;
      this.canvasPlaatje(sl, RM_MAAT, RM_MAAT, (c) => tekenDing(c, beeld, RM_MAAT));
      return sl;
    }

    bakVooruit(namen: string[]) {
      this.wachtrij.push(...namen);
      if (this.klaar) this.bakStap();
    }

    bakStap() {
      const naam = this.wachtrij.shift();
      if (!naam) return;
      this.tex(naam);
      this.time.delayedCall(34, () => this.bakStap());
    }

    zetIndeling(o: Ind | null) {
      const oud = this.groep;
      this.groep = null;
      this.items = [];
      this.ind = o;
      this.zetHand(null);
      if (oud) this.verdwijn(oud);
      if (!o) return;
      /* De groep staat in het midden van de zone, zodat hij vanuit zijn midden tevoorschijn komt (tover). */
      const cx = (ZONE.x0 + ZONE.x1) / 2;
      const cy = (ZONE.y0 + ZONE.y1) / 2;
      const g = this.add.container(cx, cy);
      for (const pl of o.plekken) {
        const sc = pl.m / RM_MAAT / TX;
        const basis = this.tex(pl.beeld);
        const im = this.plaats(basis, pl.x - cx, pl.y - cy).setScale(sc).setData("sc", sc).setData("basis", basis);
        /* Alleen in de tafel-proef: een potlood ligt schuin op de tafel, het staat niet op zijn punt (S25). */
        if ((o as Ind & { tafel?: boolean }).tafel && pl.beeld.includes("potlood")) im.setAngle(35);
        g.add(im);
        this.items.push(im);
      }
      this.groep = g;
      this.tover(g);
    }

    /** Een ding wipt even op als het een nummer krijgt. Na killTweensOf: alpha en schaal terug (LESRECEPT, keuring Getallenlijn). */
    pop(i: number) {
      const im = this.items[i];
      if (!im || this.rustig) return;
      const basis = (im.getData("sc") as number | undefined) ?? 1 / TX;
      this.tweens.killTweensOf(im);
      im.setScale(basis).setAlpha(1);
      this.tweens.add({ targets: im, scale: basis * 1.16, duration: 110, yoyo: true, ease: "Sine.easeOut", onComplete: () => im.setScale(basis) });
    }

    /** Dingen die er nog niet zijn: onzichtbaar; zodra ze uit de lijst gaan, wippen ze in beeld. */
    zetVerborgen(lijst: number[]) {
      this.items.forEach((im, i) => {
        if (lijst.includes(i)) {
          this.tweens.killTweensOf(im);
          im.setVisible(false);
        } else if (!im.visible) {
          const basis = (im.getData("sc") as number | undefined) ?? 1 / TX;
          im.setVisible(true).setAlpha(1).setScale(basis);
          this.pop(i);
        }
      });
    }

    /** Wat Bliepo noemt: alleen een felle gele rand om precies die dingen (15.61); de rest blijft zoals hij is. */
    zetLicht(ids: number[]) {
      this.items.forEach((im, i) => {
        const basis = im.getData("basis") as string;
        const doel = ids.includes(i) ? this.texRand(basis) : basis;
        if (im.texture.key !== doel) im.setTexture(doel);
      });
    }

    /**
     * Sterk oplichten (zoals squla-splitsen-vlak, door Sara "perfect" gevonden): hetzelfde plaatje met een felle gele rand
     * en gloed erbuiten, 1 keer gebakken (HARDE REGEL 7). De schaal blijft gelijk: de rand komt er rondom bij.
     */
    texRand(basis: string) {
      const naam = `${basis}-rand`;
      if (this.textures.exists(naam)) return naam;
      const bron = this.textures.get(basis).getSourceImage() as HTMLCanvasElement;
      const w = bron.width;
      const h = bron.height;
      const m = Math.min(w, h);
      /* Dunner dan bij Splitsen: deze plaatjes staan veel groter in beeld (anders wordt het een gele vlek). */
      const dik = Math.max(3, m * 0.02);
      const pad = Math.ceil(m * 0.08);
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
      c.shadowBlur = m * 0.03;
      for (let i = 0; i < 16; i++) c.drawImage(vorm, pad + Math.cos((i / 16) * 2 * Math.PI) * dik, pad + Math.sin((i / 16) * 2 * Math.PI) * dik);
      c.shadowBlur = 0;
      c.drawImage(bron, pad, pad);
      this.textures.addCanvas(naam, doek);
      return naam;
    }

    /** Het handje wijst met de vingertop naar het ding, vanuit de ruimte rechtsonder, en beweegt zacht heen en weer. */
    zetHand(i: number | null) {
      if (i === this.handI) return;
      this.handI = i;
      this.tweens.killTweensOf(this.hand);
      const pl = i == null ? null : this.ind?.plekken[i];
      if (!pl) {
        this.hand.setVisible(false);
        return;
      }
      const tip = { x: pl.x + pl.m * 0.26, y: pl.y + pl.m * 0.3 };
      /* De Magnific-hand wijst zelf al schuin omhoog naar links (de vingertop is het ankerpunt): geen draaiing nodig. */
      const hoek = this.nieuweHand ? 0 : -0.65;
      const stap = this.nieuweHand ? { x: 5, y: 5 } : { x: -Math.sin(hoek) * 8, y: Math.cos(hoek) * 8 };
      this.hand.setScale(this.nieuweHand ? HULPHAND_SCHAAL : 0.55 / TX).setRotation(hoek).setPosition(tip.x, tip.y).setAlpha(1).setVisible(true);
      if (this.rustig) return;
      this.hand.setAlpha(0);
      this.tweens.add({ targets: this.hand, alpha: 1, duration: 300 });
      this.tweens.add({ targets: this.hand, x: tip.x + stap.x, y: tip.y + stap.y, duration: 520, yoyo: true, repeat: -1, ease: "Sine.easeInOut" });
    }

    goed() {
      this.golf((ZONE.x0 + ZONE.x1) / 2, (ZONE.y0 + ZONE.y1) / 2);
      if (this.rustig) return;
      this.items.forEach((im, i) => {
        const basis = (im.getData("sc") as number | undefined) ?? 1 / TX;
        this.tweens.killTweensOf(im);
        im.setScale(basis).setAlpha(1);
        this.tweens.add({ targets: im, scale: basis * 1.1, delay: i * 18, duration: 140, yoyo: true, onComplete: () => im.setScale(basis) });
      });
    }

    fout() {
      if (this.groep) this.schud(this.groep);
    }

    /** Voor `npm run vloeiend`: steeds opnieuw tevoorschijn toveren, een paar keer laten opwippen en goed. */
    demo(ms: number) {
      const eind = performance.now() + ms;
      const nu = this.ind;
      if (!nu) return super.demo(ms);
      let k = 0;
      const stap = () => {
        if (performance.now() > eind) return;
        this.zetIndeling({ ...nu, id: `${nu.id}-demo-${k++}` });
        for (let i = 0; i < nu.plekken.length; i++) this.time.delayedCall(350 + i * 40, () => this.pop(i));
        this.time.delayedCall(450, () => this.zetHand(0));
        this.time.delayedCall(1000, () => this.goed());
        this.time.delayedCall(1300, () => this.zetHand(null));
        this.time.delayedCall(1400, stap);
      };
      stap();
    }
  }
  return GoudenRekenmix as unknown as new () => import("phaser").Scene;
}

/*
 * PROEF MET TAFEL (Sara, 1 december 2026): met `&tafel=1` (en nu ook zonder, behalve in Rekenmix 4) ligt er een houten tafel onder de dingen, zodat
 * ze niet zweven. Zonder dat stukje is de les precies zoals hij was; Sara vergelijkt de 2. Het plaatje komt uit de
 * beeldbibliotheek (rt-tafel-vlak, van Rekentaal).
 */
const TAFEL_RAND = 18;
/* Besluit Sara (1 dec 2026, "doe wat je denkt dat het beste is"): de tafel staat nu standaard in Rekenmix 1, 2 en 3 (niet in
   Rekenmix 4: dat is de ruimte). Wil je de oude versie zonder tafel zien: zet `&tafel=0` in het adres. */
const leesTafel = () => {
  const t = new URLSearchParams(window.location.search).get("tafel");
  return t === "1" || (t !== "0" && !window.location.pathname.includes("mix4"));
};
const geenAbonnement = () => () => {};

/* `boven`: hoger dan dit komt de tafel niet (de balk bovenaan, of de rondjes van het splitsbeen). */
function tafelMaat(ind: Ind, boven: number) {
  const x0 = Math.max(0, Math.min(...ind.plekken.map((p) => p.x - p.m / 2)) - TAFEL_RAND * 2);
  const x1 = Math.min(860, Math.max(...ind.plekken.map((p) => p.x + p.m / 2)) + TAFEL_RAND * 2);
  const y0 = Math.max(boven, Math.min(...ind.plekken.map((p) => p.y - Math.max(p.boven + 22, p.m / 2))) - TAFEL_RAND);
  const y1 = Math.min(720, Math.max(...ind.plekken.map((p) => p.y + p.m / 2)) + TAFEL_RAND * 2);
  return { left: x0, top: y0, width: x1 - x0, height: y1 - y0 };
}

export function GoudenRekenmixVlak({ opgave, nummers = [], kleur = "wit", tikbaar = false, tikbaarOp, hand = null, licht, goed = 0, fout = 0, voorraad, verborgen, splitsbeen = null, lichtBeen = [], vinkje = null, vierkant = false, meld, schaal }: GoudenRekenmixProps & Vlakbasis) {
  const { plek, scene } = useHoloMotor<Scene>(schaal, maakScene);
  const opgaveSleutel = opgave ? JSON.stringify(opgave) : "";
  const ind = useMemo(() => (opgaveSleutel ? indeling(JSON.parse(opgaveSleutel) as RmgOpgave) : null), [opgaveSleutel]);
  const voorraadSleutel = voorraad ? voorraad.join(",") : "";

  useEffect(() => {
    if (scene && voorraadSleutel) scene.bakVooruit(voorraadSleutel.split(","));
  }, [scene, voorraadSleutel]);

  useEffect(() => {
    scene?.zetIndeling(ind && leesTafel() ? ({ ...ind, tafel: true } as Ind) : ind);
  }, [scene, ind]);

  /* Een ding dat net een nummer kreeg, wipt even op. */
  const vorige = useRef<{ id: string; n: number[] }>({ id: "", n: [] });
  const nummerSleutel = nummers.join(",");
  useEffect(() => {
    if (!scene || !ind) return;
    const v = vorige.current;
    const nu = nummerSleutel ? nummerSleutel.split(",").map(Number) : [];
    if (v.id === ind.id) nu.forEach((x, i) => x > 0 && !(v.n[i] > 0) && scene.pop(i));
    vorige.current = { id: ind.id, n: nu };
  }, [scene, ind, nummerSleutel]);

  const verborgenSleutel = verborgen ? verborgen.join(",") : "";
  useEffect(() => {
    scene?.zetVerborgen(verborgenSleutel ? verborgenSleutel.split(",").map(Number) : []);
  }, [scene, ind, verborgenSleutel]);

  useEffect(() => {
    scene?.zetHand(hand);
  }, [scene, ind, hand]);

  /* Alleen lessen die `licht` meegeven (Rekenmix 2, 3, 4; 30 nov 2026) gebruiken dit; zonder blijft alles zoals het was. */
  const lichtSleutel = licht ? licht.join(",") : null;
  useEffect(() => {
    if (lichtSleutel === null) return;
    scene?.zetLicht(lichtSleutel ? lichtSleutel.split(",").map(Number) : []);
  }, [scene, ind, lichtSleutel]);

  const vorigGoed = useRef(goed);
  useEffect(() => {
    if (!scene || goed === vorigGoed.current) return;
    vorigGoed.current = goed;
    scene.goed();
  }, [scene, goed]);
  const vorigFout = useRef(fout);
  useEffect(() => {
    if (!scene || fout === vorigFout.current) return;
    vorigFout.current = fout;
    scene.fout();
  }, [scene, fout]);

  const kleurHex = LABELKLEUR[kleur] ?? "#ffffff";
  const tafel = useSyncExternalStore(geenAbonnement, leesTafel, () => false);
  return (
    <div className={s.vlak} data-rekenmix-gouden="" data-tafel={tafel ? "" : undefined}>
      {tafel && ind && <div className={s.tafel} style={tafelMaat(ind, splitsbeen ? 284 : 54)} aria-hidden data-tafelblad="" />}
      <div ref={plek} style={HOLO_CANVAS} aria-hidden />
      {splitsbeen && (
        <svg style={{ position: "absolute", left: 0, top: 0, width: 980, height: 720, pointerEvents: "none" }} viewBox="0 0 980 720" aria-hidden data-splitsbeen="">
          {/* 1 dec 2026 (S26/S68): 40 punten lager; het totaal raakte de voortgangsbalk. */}
          <g stroke="#ffffff" strokeWidth="4" strokeLinecap="round">
            <line x1="190" y1="132" x2="110" y2="218" />
            <line x1="190" y1="132" x2="270" y2="218" />
          </g>
          {[
            /* Keuring 19 nov 2026 (2.1/2.2): het totaal telt dezelfde dingen (alle ballen), dus de kleur van die dingen,
               net als in Bliepo's zin ("Er zijn {7} ballen."). Was wit (WEGGEHAALD.md). Het vraagteken is geen getal: wit. */
            { x: 190, y: 114, r: 42, t: String(splitsbeen.tot), c: LABELKLEUR[splitsbeen.kleur] ?? "#ffffff", deel: "tot" as const },
            { x: 110, y: 240, r: 38, t: String(splitsbeen.deel), c: LABELKLEUR[splitsbeen.kleur] ?? "#ffffff", deel: "deel" as const },
            { x: 270, y: 240, r: 38, t: "?", c: "#ffffff", deel: "vraag" as const },
          ].map((k, i) => (
            <g key={i} data-licht={lichtBeen.includes(k.deel) ? "" : undefined}>
              {/* 15.61: wat Bliepo noemt, krijgt alleen een felle gele rand (geen vlek, het getal blijft zijn kleur). */}
              {lichtBeen.includes(k.deel) && <circle cx={k.x} cy={k.y} r={k.r + 4} fill="none" stroke="#ffd400" strokeWidth="12" opacity="0.45" />}
              <circle cx={k.x} cy={k.y} r={k.r} fill="#0d2466" stroke={lichtBeen.includes(k.deel) ? "#fff23a" : "#ffffff"} strokeWidth={lichtBeen.includes(k.deel) ? 7 : 4} />
              <text x={k.x} y={k.y + 14} textAnchor="middle" fontSize="42" fontWeight="800" fill={k.c} fontFamily="inherit">
                {k.t}
              </text>
            </g>
          ))}
        </svg>
      )}
      {ind?.plekken.map((p, i) =>
        nummers[i] > 0 ? (
          <div key={`${ind.id}-n${i}`} className={s.nummer} style={{ left: p.x, top: p.y - p.boven, color: kleurHex }} aria-hidden data-nummer="">
            {nummers[i]}
          </div>
        ) : null,
      )}
      {vinkje != null && ind?.plekken[vinkje] && (
        <div
          key={`${ind.id}-v${vinkje}`}
          style={{ position: "absolute", left: ind.plekken[vinkje].x + ind.plekken[vinkje].m * (ind.plekken[vinkje].beeld.startsWith("spies") ? 0.08 : 0.3), top: ind.plekken[vinkje].y - ind.plekken[vinkje].m * 0.5 - 8, width: 64, height: 64, borderRadius: "50%", background: "#2fbf71", display: "grid", placeItems: "center", pointerEvents: "none", boxShadow: "0 3px 10px rgba(0,0,0,0.35)" }}
          aria-hidden
          data-vinkje=""
        >
          <svg viewBox="0 0 24 24" width="38" height="38" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
      )}
      {tikbaar &&
        ind?.plekken.map((p, i) => {
          if (nummers[i] > 0 || (tikbaarOp && !tikbaarOp.includes(i))) return null;
          const b = Math.max(p.beeld === "potlood" ? p.m * 0.42 : p.m, 44 / schaal);
          const h = Math.max(p.m, 44 / schaal);
          return (
            <button
              key={`${ind.id}-t${i}`}
              type="button"
              className={s.tik}
              style={{ left: p.x - b / 2, top: p.y - h / 2, width: b, height: h, borderRadius: vierkant ? 18 : p.beeld === "potlood" ? 18 : "50%" }}
              aria-label="Tel dit ding"
              data-ding={`tel-${i}`}
              onClick={() => meld({ soort: "telTik", index: i })}
            />
          );
        })}
    </div>
  );
}
