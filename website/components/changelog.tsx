import type { Dict, Lang } from "@/lib/i18n";
import type { ReleaseNote } from "@/lib/releases";
import { RELEASES_PAGE } from "@/lib/site";
import styles from "./changelog.module.css";

const dateFormat = (lang: Lang) =>
  new Intl.DateTimeFormat(lang === "zh" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: lang === "zh" ? "long" : "short",
    day: "numeric",
    timeZone: lang === "zh" ? "Asia/Shanghai" : "UTC",
  });

/**
 * Each published version on a timeline, newest first, read from GitHub Releases. The English
 * page reads `## What's new` and falls back to the Chinese notes when a release has none.
 */
export function Changelog({ t, lang, releases }: { t: Dict; lang: Lang; releases: ReleaseNote[] | null }) {
  const c = t.changelog;
  const format = dateFormat(lang);
  return (
    <section className="section section-alt" id="changelog">
      <div className="wrap">
        <h2 className="title">{c.title}</h2>
        {releases?.length ? (
          <ol className={styles.timeline}>
            {releases.map((r, i) => {
              const own = lang === "en" ? r.en : r.zh;
              const notes = own.summary || own.notes.length ? own : r.zh;
              const date = format.format(new Date(r.date));
              return (
                <li key={r.tag} className={styles.entry} data-latest={i === 0 || undefined}>
                  <time className={styles.date} dateTime={r.date}>
                    {date}
                  </time>
                  <span className={styles.dot} aria-hidden="true" />
                  <div className={styles.body} lang={notes === r.zh ? "zh-CN" : "en"}>
                    <h3 className={styles.version}>
                      {r.tag}
                      {i === 0 && <span className={styles.latest}>{c.latest}</span>}
                      {r.prerelease && <span className={styles.tag}>{c.prerelease}</span>}
                    </h3>
                    <time className={styles.dateInline} dateTime={r.date}>
                      {date}
                    </time>
                    {notes.summary && <p className={styles.summary}>{notes.summary}</p>}
                    {notes.notes.length > 0 && (
                      <ul className={styles.notes}>
                        {notes.notes.map((note) => (
                          <li key={note}>{note}</li>
                        ))}
                      </ul>
                    )}
                    <a className={styles.full} href={r.url}>
                      {c.full}
                    </a>
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className={styles.empty}>
            {c.empty} <a href={RELEASES_PAGE}>{c.emptyLink}</a>
          </p>
        )}
      </div>
    </section>
  );
}
