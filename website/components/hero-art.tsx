"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/motion";
import { asset } from "@/lib/site";
import { Icon } from "./icon";
import styles from "./hero.module.css";

const TYPE_MS = 42;
const HOLD_MS = 2800;

/** Kairy at work, saying one thing at a time; the status capsule follows along. */
export function HeroArt({ hero, status }: { hero: Dict["hero"]; status: Dict["status"] }) {
  const reduced = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);

  const say = hero.says[index];
  const shown = reduced ? say.text.length : typed;

  useEffect(() => {
    if (reduced) {
      video.current?.pause();
      return;
    }
    video.current?.play().catch(() => {});
    const done = typed >= say.text.length;
    const timer = window.setTimeout(
      () => {
        if (done) {
          setIndex((i) => (i + 1) % hero.says.length);
          setTyped(0);
        } else {
          setTyped((n) => n + 1);
        }
      },
      done ? HOLD_MS : TYPE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [reduced, typed, say.text.length, hero.says.length]);

  const s = status[say.status];

  return (
    <div className={styles.art}>
      <div className={styles.desk} aria-hidden="true" />
      <video
        ref={video}
        className={`${styles.kairy} drawn`}
        src={asset("scenes/working.mp4")}
        poster={asset("scenes/working.webp")}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-label={hero.art}
      />

      <div className={`${styles.bubble} sticker`} key={`b${index}`} aria-live="polite">
        <span className={styles.bubbleText}>
          {say.text.slice(0, shown)}
          <span className={styles.ghost}>{say.text.slice(shown)}</span>
        </span>
      </div>

      <div className={`${styles.capsule} sticker`}>
        <b>Kairy</b>
        <span key={s.label} className={styles.status} data-tone={s.tone}>
          <Icon name={s.icon} />
          {s.label}
        </span>
      </div>
    </div>
  );
}
