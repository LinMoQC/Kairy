import { notFound } from "next/navigation";
import { Day } from "@/components/day";
import { DemoSection } from "@/components/demo-section";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { ReleaseProvider } from "@/components/release";
import { DesignDocs, Download, Footer } from "@/components/sections";
import { Showcase } from "@/components/showcase";
import { StatesGallery } from "@/components/states";
import { DICTS, isLang } from "@/lib/i18n";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = DICTS[lang];
  return (
    <ReleaseProvider>
      <Nav t={t} lang={lang} />
      <main id="top">
        <Hero t={t} lang={lang} />
        <DemoSection t={t} />
        <Day t={t} />
        <Showcase t={t} />
        <StatesGallery t={t} />
        <DesignDocs t={t} />
        <Download t={t} />
      </main>
      <Footer t={t} />
    </ReleaseProvider>
  );
}
