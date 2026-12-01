import { Fragment } from "react";
import type { Dict, Lang } from "@/lib/i18n";
import { downloadPath } from "@/lib/i18n";
import { REPO, RELEASES } from "@/lib/site";
import { HeroArt } from "./hero-art";
import { Icon } from "./icon";
import { VersionText } from "./release";
import styles from "./hero.module.css";

export function Hero({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <h1 className={styles.h1}>
            {t.hero.title.map((part, i) =>
              "br" in part ? (
                <br key={i} />
              ) : part.mark ? (
                <span key={i} className="mark">
                  {part.text}
                </span>
              ) : (
                <Fragment key={i}>{part.text}</Fragment>
              ),
            )}
          </h1>
          <p className={styles.lead}>{t.hero.lead}</p>
          <div className={styles.cta}>
            <a className="btn btn-primary" href={downloadPath(lang)}>
              <Icon name="apple" />
              {t.hero.download}
            </a>
            <a className={`btn btn-ghost ${styles.github}`} href={REPO}>
              <Icon name="github" />
              <span className={styles.githubText}>{t.hero.github}</span>
            </a>
          </div>
          <p className={styles.meta}>
            <VersionText suffix=" · " />
            {t.hero.fine}
            <span aria-hidden="true"> · </span>
            <a href={RELEASES}>{t.hero.notes}</a>
          </p>
        </div>
        <HeroArt hero={t.hero} status={t.status} />
      </div>
    </section>
  );
}
