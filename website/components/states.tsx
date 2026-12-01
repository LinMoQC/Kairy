"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict } from "@/lib/i18n";
import { asset } from "@/lib/site";
import styles from "./states.module.css";

const STATES: { clip: string; tone?: "warn" | "ok" }[] = [
  { clip: "thinking" },
  { clip: "reading" },
  { clip: "browsing" },
  { clip: "clicking" },
  { clip: "command" },
  { clip: "editing" },
  { clip: "memory" },
  { clip: "remembering" },
  { clip: "needsyou", tone: "warn" },
  { clip: "checking", tone: "warn" },
  { clip: "writing" },
  { clip: "done", tone: "ok" },
];

/** The clips load and play only while the grid is on screen, and never with reduced motion. */
export function StatesGallery({ t }: { t: Dict }) {
  const grid = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = grid.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => setPlaying(entry.isIntersecting && !still.matches),
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    for (const video of grid.current?.querySelectorAll("video") ?? []) {
      if (playing) video.play().catch(() => {});
      else video.pause();
    }
  }, [playing]);

  return (
    <section className="section" id="presence">
      <div className="wrap">
        <div className="head">
          <h2 className="title">{t.states.title}</h2>
          <p className="lead">{t.states.lead}</p>
        </div>
        <div className={styles.grid} ref={grid}>
          {STATES.map((s) => (
            <figure key={s.clip} className={`${styles.state} reveal`}>
              <div className={styles.pic}>
                <video
                  src={playing ? asset(`presence/${s.clip}.mp4`) : undefined}
                  poster={asset(`presence/${s.clip}.jpg`)}
                  muted
                  loop
                  playsInline
                  autoPlay={playing}
                  preload="none"
                />
              </div>
              <figcaption data-tone={s.tone}>{t.states.labels[s.clip]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
