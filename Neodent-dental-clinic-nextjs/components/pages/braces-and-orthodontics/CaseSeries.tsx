"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import { CASE_SERIES, type CaseSeriesView } from "@/lib/braces-orthodontics-page";
import { Lightbox, type LightboxPhoto } from "./Lightbox";
import styles from "./CaseSeries.module.css";

/* ------------------------------------------------------------------
   Orthodontic case series, shown under the single case in "Orthodontic
   cases from Neodent".

   COLLAPSED  A dark card. Five round "after" photographs sit along a
              smile curve, one per view.
   EXPANDED   The card unfolds into a mouth-shaped board:
                 Left side | Front | Right side
                 Upper     | sweep | Lower
              The centre cell is one control. Dragging it (or pressing
              Before / After) wipes ALL FIVE views from before to after
              at once. On the first opening the sweep plays by itself.
              Each view is also a button that opens its pair in the
              lightbox.

   One boolean opens the card, one number (0-100) drives every wipe via
   the --v custom property. Reduced motion: no automatic sweep, the
   board opens at 50 and every jump is instant. Alt text is neutral.
   ------------------------------------------------------------------ */

const VIEWS = CASE_SERIES.views;
const SWEEP_DELAY = 700;
const SWEEP_MS = 2200;
const JUMP_MS = 900;

/* x / y (percent of the smile-curve box) of each round thumbnail. The
   curve is the quadratic M5 6 Q50 54 95 6 in a 100 x 50 box. */
const CURVE: Record<CaseSeriesView["id"], { x: number; y: number }> = {
  left: { x: 10, y: 22 },
  upper: { x: 30, y: 50 },
  front: { x: 50, y: 60 },
  lower: { x: 70, y: 50 },
  right: { x: 90, y: 22 },
};
const CURVE_ORDER: CaseSeriesView["id"][] = ["left", "upper", "front", "lower", "right"];

function byId(id: CaseSeriesView["id"]) {
  return VIEWS.find((v) => v.id === id) as CaseSeriesView;
}

function altFor(view: CaseSeriesView, phase: "before" | "after") {
  return `${view.name} view, intraoral photograph ${phase} orthodontic treatment`;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function CaseSeries() {
  const drawerId = useId();
  const [expanded, setExpanded] = useState(false);
  const [value, setValue] = useState(0);
  const [openView, setOpenView] = useState<CaseSeriesView["id"] | null>(null);
  const valueRef = useRef(0);
  const rafRef = useRef(0);
  const timerRef = useRef<number | undefined>(undefined);
  const swept = useRef(false);

  const stop = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    window.clearTimeout(timerRef.current);
  }, []);

  const set = useCallback((next: number) => {
    valueRef.current = next;
    setValue(next);
  }, []);

  const animateTo = useCallback(
    (to: number, duration: number) => {
      stop();
      if (prefersReducedMotion()) {
        set(to);
        return;
      }
      const from = valueRef.current;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        set(from + (to - from) * eased);
        if (t < 1) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [set, stop],
  );

  useEffect(() => stop, [stop]);

  const toggle = () => {
    if (expanded) {
      stop();
      setExpanded(false);
      return;
    }
    setExpanded(true);
    if (!swept.current) {
      swept.current = true;
      if (prefersReducedMotion()) {
        set(50);
      } else {
        set(0);
        timerRef.current = window.setTimeout(() => animateTo(100, SWEEP_MS), SWEEP_DELAY);
      }
    }
  };

  const rounded = Math.round(value);
  const state = rounded <= 2 ? "Before" : rounded >= 98 ? "After" : `${rounded}% after`;
  const openedView = openView ? byId(openView) : null;
  const lightboxPhotos: LightboxPhoto[] = openedView
    ? [
        { ...openedView.before, alt: altFor(openedView, "before"), label: "Before" },
        { ...openedView.after, alt: altFor(openedView, "after"), label: "After" },
      ]
    : [];

  const tile = (view: CaseSeriesView) => (
    <li
      key={view.id}
      className={`${styles.cell} ${styles[`cell_${view.id}`]} ${
        view.id === "upper" || view.id === "lower" ? styles.arch : styles.wide
      }`}
    >
      <button
        type="button"
        className={styles.tile}
        onClick={() => setOpenView(view.id)}
        aria-haspopup="dialog"
        aria-label={`${view.name} view. Open the before and after pair`}
      >
        <span className={styles.base}>
          <Image
            src={view.before.src}
            alt={altFor(view, "before")}
            fill
            sizes="(max-width: 767px) 48vw, 380px"
            className={styles.photo}
          />
        </span>
        <span className={styles.top}>
          <Image
            src={view.after.src}
            alt={altFor(view, "after")}
            fill
            sizes="(max-width: 767px) 48vw, 380px"
            className={styles.photo}
          />
        </span>
        <span className={styles.seam} aria-hidden="true" />
        <span className={styles.name}>{view.name}</span>
      </button>
    </li>
  );

  return (
    <div
      className={styles.series}
      data-state={expanded ? "open" : "closed"}
      role="group"
      aria-labelledby="brc-series-title"
    >
      <div className={styles.head}>
        <div className={styles.copy}>
          <p className={styles.kicker}>
            {CASE_SERIES.kicker} <span aria-hidden="true">&middot;</span> 5 views{" "}
            <span aria-hidden="true">&middot;</span> 10 photographs
          </p>
          <h3 id="brc-series-title" className={styles.title}>
            {CASE_SERIES.title} <span className={styles.accent}>{CASE_SERIES.accent}</span>
          </h3>
          <p className={styles.intro}>{CASE_SERIES.intro}</p>
          <button
            type="button"
            className={styles.cta}
            aria-expanded={expanded}
            aria-controls={drawerId}
            onClick={toggle}
          >
            {expanded ? (
              <>
                {CASE_SERIES.closeLabel} <X size={14} aria-hidden="true" />
              </>
            ) : (
              <>
                {CASE_SERIES.openLabel}
                <span className={styles.ctaArrow} aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        <div className={styles.smile} aria-hidden="true">
          <svg viewBox="0 0 100 50" preserveAspectRatio="none" className={styles.curve}>
            <path d="M5 6 Q50 54 95 6" vectorEffect="non-scaling-stroke" />
          </svg>
          {CURVE_ORDER.map((id, i) => (
            <span
              key={id}
              className={styles.bead}
              style={
                {
                  left: `${CURVE[id].x}%`,
                  top: `${CURVE[id].y}%`,
                  "--n": i,
                } as CSSProperties
              }
            >
              <Image
                src={byId(id).after.src}
                alt=""
                width={96}
                height={96}
                sizes="96px"
                className={styles.beadImage}
              />
            </span>
          ))}
        </div>
      </div>

      <div id={drawerId} className={styles.drawer} inert={!expanded}>
        <div className={styles.drawerInner}>
          <div className={styles.board} style={{ "--v": value } as CSSProperties}>
            <div className={`${styles.cell} ${styles.panelCell}`}>
              <div className={styles.panel}>
                <p className={styles.panelKicker}>Sweep all five views</p>
                <p className={styles.readout} aria-hidden="true">
                  {state}
                </p>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={rounded}
                  className={styles.range}
                  aria-label="Sweep all five views from before to after"
                  aria-valuetext={state}
                  onChange={(event) => {
                    stop();
                    set(Number(event.target.value));
                  }}
                />
                <div className={styles.jumps}>
                  <button type="button" className={styles.jump} onClick={() => animateTo(0, JUMP_MS)}>
                    Before
                  </button>
                  <button type="button" className={styles.jump} onClick={() => animateTo(100, JUMP_MS)}>
                    After
                  </button>
                </div>
              </div>
            </div>
            <ul className={styles.tiles}>{VIEWS.map(tile)}</ul>
          </div>
        </div>
      </div>

      {openedView ? (
        <Lightbox
          title="Orthodontic case series"
          caption={`${openedView.name} view, before and after`}
          photos={lightboxPhotos}
          onClose={() => setOpenView(null)}
        />
      ) : null}
    </div>
  );
}
