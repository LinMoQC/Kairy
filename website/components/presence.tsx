"use client";

import { useEffect, useRef } from "react";
import { asset } from "@/lib/site";
import styles from "./presence.module.css";

export const CLIPS = ["idle", "thinking", "browsing", "needsyou", "command", "writing", "done"] as const;
export type Clip = (typeof CLIPS)[number];

/**
 * Kairy's portrait as in the app: every clip stays mounted, the new one fades in over the old,
 * and the old one stops only once it is covered. A clip that comes back is not restarted.
 */
export function PresencePortrait({ clip, still, className }: { clip: Clip; still: boolean; className?: string }) {
  const videos = useRef<Partial<Record<Clip, HTMLVideoElement | null>>>({});
  const layer = useRef(1);

  useEffect(() => {
    if (still) return;
    const active = videos.current[clip];
    if (!active) return;
    active.style.zIndex = String(++layer.current);
    active.play().catch(() => {});
    const stop = window.setTimeout(() => {
      for (const name of CLIPS) {
        const video = videos.current[name];
        if (name !== clip && video && !video.paused) video.pause();
      }
    }, 420);
    return () => window.clearTimeout(stop);
  }, [clip, still]);

  return (
    <div className={[styles.portrait, className].filter(Boolean).join(" ")}>
      {still ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.on} src={asset(`presence/${clip}.jpg`)} alt="" />
      ) : (
        CLIPS.map((name) => (
          <video
            key={name}
            ref={(el) => {
              videos.current[name] = el;
            }}
            className={name === clip ? styles.on : undefined}
            src={asset(`presence/${name}.mp4`)}
            poster={asset(`presence/${name}.jpg`)}
            muted
            loop
            playsInline
            preload="auto"
          />
        ))
      )}
    </div>
  );
}
