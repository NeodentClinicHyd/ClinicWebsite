"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { SIRAJ_PHOTOS } from "@/lib/pages/dr-siraj-content";
import { ImageLightbox } from "./ImageLightbox";
import type { LightboxItem } from "./ImageLightbox";
import { DrSirajBackdrop } from "./DrSirajBackdrop";
import { SectionHead } from "./SectionHead";
import styles from "./PhotoWall.module.css";

/* ------------------------------------------------------------------
   Photograph wall (fork of the Dr. Miftah photograph wall). Dark band.
   One <ul> of seven <li><a> tiles. Not a slider: all seven are visible
   together as a justified mosaic.

   Rows (CSS only, one copy of the markup): every tile has aspect-ratio
   from its real pixel size, and its width is its share of its row
   (ratio / sum of the ratios in that row). The shares for the three
   groupings are computed here and written as custom properties; CSS
   picks the set for the breakpoint:
     desktop and laptop (from 900 px)  4 + 3
     tablet (640 to 899 px)            3 + 2 + 2
     phone (under 640 px)              2 + 2 + 3
   Tiles are real links to the original file, so with JavaScript off the
   link opens the full image; with JavaScript on it opens the viewer.
   ------------------------------------------------------------------ */

const GROUPS = { d: [4, 3], t: [3, 2, 2], m: [2, 2, 3] } as const;
const MIN_RATIO = 0.5;

function shares(ratios: number[], rows: readonly number[]) {
  const out: { w: number; n: number }[] = [];
  let start = 0;
  for (const count of rows) {
    const slice = ratios.slice(start, start + count);
    const sum = slice.reduce((a, b) => a + b, 0);
    for (const r of slice) out.push({ w: r / sum, n: count - 1 });
    start += count;
  }
  return out;
}

export function PhotoWall() {
  const [open, setOpen] = useState<number | null>(null);

  const tiles = useMemo(() => {
    const ratios = SIRAJ_PHOTOS.map((p) => Math.max(p.width / p.height, MIN_RATIO));
    const d = shares(ratios, GROUPS.d);
    const t = shares(ratios, GROUPS.t);
    const m = shares(ratios, GROUPS.m);
    return SIRAJ_PHOTOS.map((photo, i) => ({
      photo,
      style: {
        "--r": ratios[i].toFixed(4),
        "--wd": d[i].w.toFixed(5),
        "--nd": d[i].n,
        "--wt": t[i].w.toFixed(5),
        "--nt": t[i].n,
        "--wm": m[i].w.toFixed(5),
        "--nm": m[i].n,
      } as CSSProperties,
    }));
  }, []);

  const lightboxItems = useMemo<LightboxItem[]>(
    () =>
      SIRAJ_PHOTOS.map((p) => ({
        src: p.src,
        width: p.width,
        height: p.height,
        alt: p.alt,
        caption: p.alt,
      })),
    [],
  );

  return (
    <section className={styles.section} aria-labelledby="siraj-wall-title">
      <DrSirajBackdrop />
      <div className={styles.container}>
        <SectionHead
          tone="dark"
          className={styles.head}
          eyebrow="PHOTOGRAPHS"
          id="siraj-wall-title"
          title="Dr. Siraj, in photographs."
          lede="Seven photographs of Dr. Mohd. Siraj Ur Rahman and Neodent Dental Hospital in Hyderabad: in the treatment room, with colleagues, on television, at the Republic Day address and at the Mehdipatnam clinic. Select any photograph to enlarge it."
        />

        <div className={styles.wall}>
          <Reveal
            as="ul"
            className={styles.list}
            stagger={70}
            aria-label="Photographs of Dr. Mohd. Siraj Ur Rahman"
          >
            {tiles.map(({ photo, style }, i) => (
              <li key={photo.n} className={styles.tile} style={style}>
                <a
                  href={photo.src}
                  className={styles.link}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    e.preventDefault();
                    setOpen(i);
                  }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, 320px"
                    className={styles.image}
                  />
                </a>
              </li>
            ))}
          </Reveal>

          <details className={styles.details}>
            <summary className={styles.summary}>Photograph details</summary>
            <ul className={styles.captions}>
              {SIRAJ_PHOTOS.map((photo) => (
                <li key={photo.n}>{photo.alt}</li>
              ))}
            </ul>
          </details>
        </div>
      </div>

      {open !== null && (
        <ImageLightbox
          title="Photographs"
          items={lightboxItems}
          initialIndex={open}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
