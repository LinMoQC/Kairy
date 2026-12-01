import type { Dict } from "@/lib/i18n";
import { Demo } from "./demo";
import styles from "./demo-section.module.css";

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg className={styles.arrow} data-flip={flip ? "" : undefined} viewBox="0 0 80 64" aria-hidden="true">
      <path d="M8 6c18 2 34 12 42 30" />
      <path d="M41 30l9 7 3-11" />
    </svg>
  );
}

export function DemoSection({ t }: { t: Dict }) {
  return (
    <section className={`section ${styles.section}`} id="demo">
      <div className="wrap">
        <div className="head">
          <h2 className="title">{t.demo.title}</h2>
          <p className="lead">{t.demo.lead}</p>
        </div>
        <div className={styles.stage}>
          <span className={`${styles.note} ${styles.noteAsk}`}>
            {t.demo.noteAsk}
            <Arrow flip />
          </span>
          <span className={`${styles.note} ${styles.noteComputer}`}>
            {t.demo.noteComputer}
            <Arrow />
          </span>
          <Demo t={t.demo} status={t.status} />
        </div>
      </div>
    </section>
  );
}
