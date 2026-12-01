import type { Dict, Lang } from "@/lib/i18n";
import { asset, REPO } from "@/lib/site";
import { Icon } from "./icon";
import { LangSwitch } from "./lang-switch";
import { NavLinks } from "./nav-links";
import styles from "./nav.module.css";

const LANG_NAMES: Record<Lang, string> = { zh: "中", en: "EN" };

export function Nav({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <header className={styles.nav}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label={t.nav.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("icon.png")} width={30} height={30} alt="" />
          <span>Kairy</span>
        </a>

        <NavLinks
          label={t.nav.label}
          links={[
            { id: "demo", text: t.nav.demo },
            { id: "day", text: t.nav.day },
            { id: "design", text: t.nav.design },
            { id: "download", text: t.nav.download },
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
                <LangSwitch key={code} to={code} label={t.nav.switchLabel}>
                  {LANG_NAMES[code]}
                </LangSwitch>
              ),
            )}
          </div>
          <a className={styles.github} href={REPO} aria-label={t.nav.github}>
            <Icon name="github" />
          </a>
          <a className={`btn btn-primary btn-sm ${styles.download}`} href="#download">
            <Icon name="apple" />
            {t.nav.download}
          </a>
        </div>
      </div>
    </header>
  );
}
