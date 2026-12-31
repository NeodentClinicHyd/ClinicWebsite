import styles from "./DrSirajBackdrop.module.css";

/* ------------------------------------------------------------------
   Dark-band layers (fork of DrMiftahBackdrop; the home hero recipe, as
   /clinic, /about and /doctors copy it): a red radial glow and the
   dental icon pattern as a luminance mask over an ivory fill. The
   pattern is never a CSS background-image.

   `withFilter` renders the SVG filter that maps the tile's alpha so only
   its lines show. Render it once per page (the header does); every
   backdrop references it by id (#siraj-pattern-levels).
   ------------------------------------------------------------------ */

export function DrSirajBackdrop({ withFilter = false }: { withFilter?: boolean }) {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <span className={styles.glow} />
      <span className={styles.pattern}>
        <span className={styles.tile} />
      </span>
      {withFilter && (
        <svg className={styles.filter} width="0" height="0" focusable="false">
          <filter id="siraj-pattern-levels" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 3.5 -0.5"
            />
          </filter>
        </svg>
      )}
    </div>
  );
}
