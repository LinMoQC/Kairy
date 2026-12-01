"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict, DayTime } from "@/lib/i18n";
import { asset } from "@/lib/site";
import styles from "./day.module.css";

const TONES: DayTime[] = ["dawn", "morning", "noon", "afternoon", "evening", "night"];

/** Where a time sits on a day that starts at 06:00 and ends at 06:00 the next morning. */
function dayProgress(time: string): number {
  const [h, m] = time.split(":").map(Number);
  const hours = (h < 6 ? h + 24 : h) + m / 60;
  return (hours - 6) / 24;
}

/**
 * Scrollytelling: the scene stays put while the day's moments scroll past.
 * The moment crossing the middle of the screen is the one shown.
 */
export function Day({ t }: { t: Dict }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const items = t.day.items;
  const current = items[active];

  useEffect(() => {
    const entries = list.current?.querySelectorAll<HTMLElement>("[data-index]");
    if (!entries?.length) return;
    const observer = new IntersectionObserver(
      (records) => {
        for (const record of records) {
          if (record.isIntersecting) setActive(Number((record.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    entries.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className={`section ${styles.section}`} id="day">
      <div className="wrap">
        <div className="head">
          <h2 className="title">{t.day.title}</h2>
          <p className="lead">{t.day.lead}</p>
        </div>

        <div className={styles.layout}>
          <div className={styles.sticky}>
            <div className={styles.panel} aria-hidden="true">
              {TONES.map((tone) => (
                <div key={tone} className={styles.sky} data-tone={tone} data-on={current.tone === tone ? "" : undefined} />
              ))}
              {items.map((item, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={item.time}
                  className={`${styles.scene} drawn`}
                  data-on={i === active ? "" : undefined}
                  src={asset(`scenes/${item.scene}.webp`)}
                  alt=""
                  loading={i < 2 ? "eager" : "lazy"}
                />
              ))}
              <div className={styles.clock} key={current.time}>
                {current.time}
              </div>
              <div className={styles.track}>
                <span className={styles.trackFill} style={{ width: `${dayProgress(current.time) * 100}%` }} />
                <span className={styles.sun} data-night={current.tone === "night" ? "" : undefined} style={{ left: `${dayProgress(current.time) * 100}%` }} />
              </div>
            </div>
          </div>

          <ol className={styles.list} ref={list}>
            {items.map((item, i) => (
              <li
                key={item.time}
                data-index={i}
                data-tone={item.tone}
                className={styles.item}
                data-on={i === active ? "" : undefined}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={`${styles.inline} drawn`} src={asset(`scenes/${item.scene}.webp`)} alt="" loading="lazy" />
                <time className={styles.time}>{item.time}</time>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
