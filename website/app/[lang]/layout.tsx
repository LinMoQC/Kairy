import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { DICTS, homePath, isLang, LANGS } from "@/lib/i18n";
import { SITE_URL } from "@/lib/site";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = DICTS[lang];
  const url = homePath(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    alternates: { canonical: url, languages: { "zh-CN": "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "website",
      siteName: "Kairy",
      title: t.meta.title,
      description: t.meta.og,
      url,
      locale: lang === "zh" ? "zh_CN" : "en_US",
      images: [{ url: `/assets/og-${lang}.png`, width: 1200, height: 630, alt: "Kairy" }],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.og,
      images: [`/assets/og-${lang}.png`],
    },
  };
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#faf8f5",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={DICTS[lang].htmlLang}>
      <body>{children}</body>
    </html>
  );
}
