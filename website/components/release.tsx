"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { LATEST_API, RELEASES } from "@/lib/site";

type Release = { version: string | null; dmg: string };

const ReleaseContext = createContext<Release>({ version: null, dmg: RELEASES });

type Asset = { name: string; browser_download_url: string };

/** Asks GitHub for the latest release once; until it answers, links go to the releases page. */
export function ReleaseProvider({ children }: { children: ReactNode }) {
  const [release, setRelease] = useState<Release>({ version: null, dmg: RELEASES });

  useEffect(() => {
    const controller = new AbortController();
    fetch(LATEST_API, { headers: { Accept: "application/vnd.github+json" }, signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { tag_name?: string; assets?: Asset[] } | null) => {
        if (!data?.tag_name) return;
        const dmg = data.assets?.find((a) => a.name.endsWith(".dmg"))?.browser_download_url;
        setRelease({ version: data.tag_name, dmg: dmg ?? RELEASES });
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

export function DmgLink({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <a className={className} href={useContext(ReleaseContext).dmg}>
      {children}
    </a>
  );
}
