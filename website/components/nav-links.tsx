"use client";

import { useEffect, useState } from "react";
import styles from "./nav.module.css";

/** A section of the home page; `href` leads there from another page. */
type Link = { id: string; text: string; href?: string };

/** The section you're reading gets a highlighter stroke under its link. */
export function NavLinks({ label, links }: { label: string; links: Link[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const seen = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (records) => {
        for (const r of records) seen.set(r.target.id, r.isIntersecting);
        setActive(links.find((l) => seen.get(l.id))?.id ?? null);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const { id } of links) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav className={styles.links} aria-label={label}>
      {links.map((l) => (
        <a key={l.id} href={l.href ?? `#${l.id}`} aria-current={active === l.id ? "location" : undefined}>
          {l.text}
        </a>
      ))}
    </nav>
  );
}
