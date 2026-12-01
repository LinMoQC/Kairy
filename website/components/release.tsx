"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { LATEST_API, RELEASES } from "@/lib/site";

export type Release = { version: string | null; dmg: string; size: number | null };

const ReleaseContext = createContext<Release>({ version: null, dmg: RELEASES, size: null });

type Asset = { name: string; browser_download_url: string; size?: number };

/**
 * Asks GitHub for the latest release once; until it answers, links go to the releases page, or
 * to `initial` when the page already knows the release (the download page reads it when built).
 */
export function ReleaseProvider({ children, initial }: { children: ReactNode; initial?: Release | null }) {
  const [release, setRelease] = useState<Release>(initial ?? { version: null, dmg: RELEASES, size: null });

  useEffect(() => {
    const controller = new AbortController();
    fetch(LATEST_API, { headers: { Accept: "application/vnd.github+json" }, signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { tag_name?: string; assets?: Asset[] } | null) => {
        if (!data?.tag_name) return;
        const dmg = data.assets?.find((a) => a.name.endsWith(".dmg"));
        setRelease({
          version: data.tag_name,
          dmg: dmg?.browser_download_url ?? RELEASES,
          size: dmg?.browser_download_url && dmg.size ? dmg.size : null,
        });
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return <ReleaseContext value={release}>{children}</ReleaseContext>;
}

/** The latest version with its surrounding text, or nothing until GitHub answers. */
export function VersionText({ prefix = "", suffix = "" }: { prefix?: string; suffix?: string }) {
  const { version } = useContext(ReleaseContext);
  return version ? <>{`${prefix}${version}${suffix}`}</> : null;
}

/** The DMG's size in MB, or nothing until GitHub answers. */
export function SizeText({ prefix = "" }: { prefix?: string }) {
  const { size } = useContext(ReleaseContext);
  return size ? <>{`${prefix}${Math.round(size / 1_000_000)} MB`}</> : null;
}

export function DmgLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a className={className} href={useContext(ReleaseContext).dmg}>
      {children}
    </a>
  );
}
