"use client";

import { useEffect, useRef, useState } from "react";
import { SIGNATURE_PATH, SIGNATURE_VIEWBOX } from "@/lib/signature-path";
import styles from "./signature.module.css";

type State = "still" | "waiting" | "writing";

/**
 * The author's signature. It writes itself out once, the first time it scrolls into view.
 * It starts fully drawn, so it is there without JavaScript, and it only hides itself to wait
 * when it is still off screen (and motion is welcome).
 */
export function Signature({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [state, setState] = useState<State>("still");

  useEffect(() => {
    // Watch the wrapper: while waiting, the signature clips itself to nothing, and Chrome
    // counts a target's own clip-path, so it would never be seen arriving.
    const el = ref.current?.parentElement;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          if (entry.isIntersecting) {
            observer.disconnect();
            return;
          }
          setState("waiting");
          return;
        }
        if (entry.isIntersecting) {
          setState("writing");
          observer.disconnect();
        }
      },
      { threshold: 0.8 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`${styles.signature} ${className ?? ""}`}
      viewBox={SIGNATURE_VIEWBOX}
      data-state={state}
      role="img"
      aria-label="LinMoQC"
    >
      <path d={SIGNATURE_PATH} fill="currentColor" />
    </svg>
  );
}
