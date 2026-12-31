"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ImageLightbox } from "./ImageLightbox";
import type { LightboxItem } from "./ImageLightbox";
import { DrSirajBackdrop } from "./DrSirajBackdrop";
import { SectionHead } from "./SectionHead";
import { SIRAJ_PRESS_CLIPPINGS } from "@/lib/siraj-press-archive";
import styles from "./PressArchive.module.css";

/* ------------------------------------------------------------------
   Recognition (fork of the Dr. Miftah press archive). Dark band.
   The eleven press clippings that name him, in one swipe row, each
   shown whole (contain) at the compact media cap and opening the zoom
   viewer (ImageLightbox), which moves through all eleven. Previous and
   next buttons (44 px) scroll the row and switch off at either end; a
   thin progress bar replaces dots. The heading reuses the home page's
   approved press-row title, "Three decades, on record".
   ------------------------------------------------------------------ */

export function PressArchive() {
  const items = SIRAJ_PRESS_CLIPPINGS;
  const total = items.length;
  const railRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [ends, setEnds] = useState({ start: true, end: false });
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const el = railRef.current?.querySelector<HTMLElement>("[data-swipe]");
    if (!el) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = el.scrollWidth - el.clientWidth;
      setProgress(max > 0 ? el.scrollLeft / max : 0);
      setEnds({ start: el.scrollLeft <= 2, end: max <= 2 || el.scrollLeft >= max - 2 });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const scrollByPage = useCallback((dir: 1 | -1) => {
    const el = railRef.current?.querySelector<HTMLElement>("[data-swipe]");
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth * 0.75, behavior: reduced ? "auto" : "smooth" });
  }, []);

  const lightboxItems = useMemo<LightboxItem[]>(
    () =>
      items.map((item) => ({
        src: item.src,
        width: item.width,
        height: item.height,
        alt: item.alt,
        caption: item.publication,
      })),
    [items],
  );

  return (
    <section className={styles.section} aria-labelledby="siraj-recognition-title">
      <DrSirajBackdrop />
      <div className={styles.container}>
        <div className={styles.headRow}>
          <SectionHead
            tone="dark"
            eyebrow="RECOGNITION"
            id="siraj-recognition-title"
            title="Three decades, on record."
            lede="Press coverage from The Siasat Daily, Hyderabad: professional lectures, dental health camps and features on dental care at Neodent."
          />
          <Reveal as="p" className={styles.meta}>
            <span>Press archive</span>
            <span>{total} clippings &middot; select to enlarge</span>
          </Reveal>
        </div>

        <div className={styles.rail} ref={railRef}>
          <Reveal as="ul" className={styles.row} stagger={60} aria-label="Press archive" data-swipe>
            {items.map((item, i) => (
              <li
                key={item.src}
                className={styles.item}
                style={{ "--ratio": (item.width / item.height).toFixed(4) } as CSSProperties}
              >
                <button
                  type="button"
                  className={styles.card}
                  onClick={() => setOpen(i)}
                  aria-label={`Open press clipping ${i + 1} of ${total} \u2014 ${item.publication}`}
                  aria-haspopup="dialog"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={`${Math.ceil((item.width / item.height) * 340)}px`}
                    className={styles.image}
                    draggable={false}
                  />
                </button>
              </li>
            ))}
          </Reveal>
        </div>

        <div className={styles.controls}>
          <div className={styles.track} aria-hidden="true">
            <span className={styles.fill} style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }} />
          </div>
          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.nav}
              onClick={() => scrollByPage(-1)}
              aria-label="Previous clippings"
              disabled={ends.start}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={styles.nav}
              onClick={() => scrollByPage(1)}
              aria-label="Next clippings"
              disabled={ends.end}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {open !== null && (
        <ImageLightbox
          key="press-lightbox"
          title="Press archive"
          items={lightboxItems}
          initialIndex={open}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
