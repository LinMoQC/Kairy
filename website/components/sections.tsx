import type { Dict } from "@/lib/i18n";
import { asset, AUTHOR, REPO, RELEASES } from "@/lib/site";
import { Icon } from "./icon";
import { DmgLink, SizeText, VersionText } from "./release";
import { Signature } from "./signature";
import styles from "./sections.module.css";

const DOCS = ["docs/design-principles.md", "docs/ui-design.md", "docs/copy.md"];

export function DesignDocs({ t }: { t: Dict }) {
  return (
    <section className="section section-alt" id="design">
      <div className="wrap">
        <div className="head">
          <h2 className="title">{t.design.title}</h2>
          <p className="lead">{t.design.lead}</p>
        </div>
        <div className={styles.docs}>
          {t.design.docs.map((doc, i) => (
            <a key={doc.title} className={`${styles.doc} reveal`} href={`${REPO}/blob/main/${DOCS[i]}`}>
              <span className={styles.path}>{DOCS[i]}</span>
              <h3>{doc.title}</h3>
              <p>{doc.body}</p>
              <span className={styles.more}>
                {t.design.read}
                <Icon name="arrow" />
              </span>
            </a>
          ))}
        </div>
        {t.design.note && <p className={styles.note}>{t.design.note}</p>}
      </div>
    </section>
  );
}

/** The download section of the home page, or (`page`) the body of the download page. */
export function Download({ t, page = false }: { t: Dict; page?: boolean }) {
  const d = t.download;
  const Title = page ? "h1" : "h2";
  return (
    <section className={`section ${page ? styles.page : ""}`} id="download">
      <div className="wrap">
        <div className="head">
          <Title className="title">{d.title}</Title>
          <p className="lead">
            {d.notes} <a href={RELEASES}>{d.notesLink}</a>
            {d.notesTail}
          </p>
        </div>

        <div className={styles.download}>
          <div className={styles.kairy}>
            <div className={`${styles.says} sticker`}>{d.says}</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("scenes/fullbody.webp")} width={300} height={450} alt="" loading="lazy" />
          </div>

          <div className={styles.cards}>
            <div className={`${styles.dlCard} ${styles.dlMain}`}>
              <h3>
                <Icon name="apple" />
                {d.macTitle}
              </h3>
              <p>{d.macBody}</p>
              <DmgLink className="btn btn-primary">
                <Icon name="download" />
                {d.macButton}
              </DmgLink>
              <span className={styles.dlMeta}>
                <VersionText />
                <SizeText prefix=" · " />
              </span>
            </div>
            <div className={styles.dlCard}>
              <h3>
                <Icon name="server" />
                {d.serverTitle}
              </h3>
              <p>{d.serverBody}</p>
              <a className="btn btn-ghost" href={RELEASES}>
                {d.serverButton}
              </a>
            </div>
            {d.uiNote && <p className={styles.uiNote}>{d.uiNote}</p>}
            <ol className={styles.steps}>
              {d.steps.map((step) => (
                <li key={step.title}>
                  <b>{step.title}</b>
                  <span>{step.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ t }: { t: Dict }) {
  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.footerTop}>
          <div className={styles.word} aria-hidden="true">
            Kairy
          </div>
          <a className={styles.sign} href={AUTHOR}>
            <span>{t.footer.madeBy}</span>
            <Signature className={styles.signature} />
            {/* The same quiet line in every language. */}
            <small className={styles.dedication} lang="en">
              just for you
            </small>
          </a>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`${styles.sleep} drawn`} src={asset("scenes/goodnight.webp")} alt="" loading="lazy" />
        </div>
        <div className={styles.footerBottom}>
          <div className={styles.footerBrand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset("icon.png")} width={32} height={32} alt="" />
            <span>{t.footer.tagline}</span>
          </div>
          <nav className={styles.footerLinks} aria-label={t.footer.label}>
            <a href={REPO}>{t.footer.github}</a>
            <a href={`${REPO}/releases`}>{t.footer.releases}</a>
            <a href={`${REPO}/issues`}>{t.footer.issues}</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
