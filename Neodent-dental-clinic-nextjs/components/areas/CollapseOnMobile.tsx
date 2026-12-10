"use client";

import { useEffect, useRef } from "react";

/* Renders an invisible marker. On phones (max-width 767px) it closes the
   <details data-collapse-mobile> elements in the marker's parent once,
   after hydration. The server renders them open, so the content is
   readable without JavaScript and on wider screens. */
export function CollapseOnMobile() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    ref.current?.parentElement
      ?.querySelectorAll<HTMLDetailsElement>("details[data-collapse-mobile]")
      .forEach((details) => {
        details.open = false;
      });
  }, []);

  return <span ref={ref} hidden />;
}
