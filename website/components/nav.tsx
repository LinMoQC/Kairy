import type { Dict, Lang } from "@/lib/i18n";
import { downloadPath, homePath } from "@/lib/i18n";
import { asset, REPO } from "@/lib/site";
import { Icon } from "./icon";
import { LangSwitch } from "./lang-switch";
import { NavLinks } from "./nav-links";
import styles from "./nav.module.css";

const LANG_NAMES: Record<Lang, string> = { zh: "中", en: "EN" };

/** The site's nav. On the download page the section links lead back to the home page. */
export function Nav({ t, lang, page = "home" }: { t: Dict; lang: Lang; page?: "home" | "download" }) {
  const home = page === "home" ? "" : homePath(lang);
  const section = (id: string) => (page === "home" ? undefined : `${home}#${id}`);
  const here = (to: Lang) => (page === "home" ? homePath(to) : downloadPath(to));
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <a className={styles.brand} href={page === "home" ? "#top" : home} aria-label={t.nav.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("icon.png")} width={30} height={30} alt="" />
          <span>Kairy</span>
        </a>

        <NavLinks
          label={t.nav.label}
          links={[
            { id: "demo", text: t.nav.demo, href: section("demo") },
            { id: "day", text: t.nav.day, href: section("day") },
            { id: "design", text: t.nav.design, href: section("design") },
            { id: "download", text: t.nav.download, href: page === "home" ? undefined : downloadPath(lang) },
          ]}
        />

        <div className={styles.end}>
          <div className={styles.lang} role="group" aria-label={t.nav.langLabel}>
            {(Object.keys(LANG_NAMES) as Lang[]).map((code) =>
              code === lang ? (
                <span key={code} aria-current="true">
                  {LANG_NAMES[code]}
                </span>
              ) : (
                <LangSwitch key={code} to={code} href={here(code)} label={t.nav.switchLabel}>
                  {LANG_NAMES[code]}
                </LangSwitch>
              ),
            )}
          </div>
          <a className={styles.github} href={REPO} aria-label={t.nav.github}>
            <Icon name="github" />
          </a>
          <a className={`btn btn-primary btn-sm ${styles.download}`} href={downloadPath(lang)}>
            <Icon name="apple" />
            {t.nav.download}
          </a>
        </div>
      </div>
    </header>
  );
}
