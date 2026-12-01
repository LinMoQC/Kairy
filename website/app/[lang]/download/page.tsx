import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Changelog } from "@/components/changelog";
import { Nav } from "@/components/nav";
import { ReleaseProvider } from "@/components/release";
import { Download, Footer } from "@/components/sections";
import { DICTS, downloadPath, isLang } from "@/lib/i18n";
import { getReleases } from "@/lib/releases";

// The changelog and the download link come from GitHub; asked again at most once an hour.
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/download">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = DICTS[lang];
  const title = `${t.download.title} · Kairy`;
  return {
    title,
    description: t.download.description,
    alternates: {
      canonical: downloadPath(lang),
      languages: { "zh-CN": "/download", en: "/en/download", "x-default": "/download" },
    },
    openGraph: { title, description: t.download.description, url: downloadPath(lang) },
    twitter: { title, description: t.download.description },
  };
}

/** The download page: the latest DMG from GitHub, one click away, and what each version changed. */
export default async function DownloadPage({ params }: PageProps<"/[lang]/download">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = DICTS[lang];
  const releases = await getReleases();
  // The release GitHub calls latest: the newest one that is not a preview.
  const latest = releases?.find((r) => !r.prerelease && r.dmg) ?? null;
  return (
    <ReleaseProvider
      initial={latest?.dmg ? { version: latest.tag, dmg: latest.dmg.url, size: latest.dmg.size } : null}
    >
      <Nav t={t} lang={lang} page="download" />
      <main id="top">
        <Download t={t} page />
        <Changelog t={t} lang={lang} releases={releases} />
      </main>
      <Footer t={t} />
    </ReleaseProvider>
  );
}
