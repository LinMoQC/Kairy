import type { ReactNode } from "react";
import type { Dict } from "@/lib/i18n";
import { asset } from "@/lib/site";
import { Icon, type IconName } from "./icon";
import styles from "./showcase.module.css";

type RowCopy = { kicker: string; title: string; body: string; ticks: string[] };

function Row({
  copy,
  flip,
  peek,
  peekAt,
  children,
}: {
  copy: RowCopy;
  flip?: boolean;
  peek: string;
  peekAt: "left" | "right";
  children: ReactNode;
}) {
  return (
    <div className={styles.row} data-flip={flip ? "" : undefined}>
      <div className={styles.text}>
        <span className={styles.kicker}>{copy.kicker}</span>
        <h2>{copy.title}</h2>
        <p>{copy.body}</p>
        <ul className={styles.ticks}>
          {copy.ticks.map((tick) => (
            <li key={tick}>{tick}</li>
          ))}
        </ul>
      </div>
      <div className={styles.visual}>
        {/* The art sits outside the revealed card, so it can multiply onto the page and peek from behind the card. */}
        <div className={styles.frame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={`${styles.peek} drawn`} data-at={peekAt} src={asset(`scenes/${peek}.webp`)} alt="" loading="lazy" />
          <div className={`${styles.lift} reveal`}>{children}</div>
        </div>
      </div>
    </div>
  );
}

function Portrait({ clip }: { clip: string }) {
  return (
    <span className={styles.portrait}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`presence/${clip}.jpg`)} alt="" />
    </span>
  );
}

function Approval({
  m,
  icon,
  title,
  detail,
  warn,
}: {
  m: Dict["mocks"];
  icon: IconName;
  title: string;
  detail: ReactNode;
  warn?: boolean;
}) {
  return (
    <div className={styles.apprItem}>
      <div className={styles.apprRow}>
        <span className={styles.apprIcon}>
          <Icon name={icon} />
        </span>
        <span className={styles.apprText}>
          <b>{title}</b>
          <small data-warn={warn ? "" : undefined}>{detail}</small>
        </span>
      </div>
      <div className={styles.apprActions}>
        <span className={styles.miniBtn}>{m.details}</span>
        <span className={styles.miniBtn}>{m.reject}</span>
        <span className={`${styles.miniBtn} ${styles.miniPrimary}`}>{m.allow}</span>
      </div>
    </div>
  );
}

export function Showcase({ t }: { t: Dict }) {
  const m = t.mocks;
  return (
    <section className="section section-alt">
      <div className={`wrap ${styles.rows}`}>
        <Row copy={t.rows.computer} peek="clicking" peekAt="right">
          <div className={`${styles.card} ${styles.takeover}`} aria-hidden="true">
            <div className={styles.pcHead}>
              <b>{m.computer}</b>
              <span className={styles.you}>
                <i />
                {m.youControl}
              </span>
              <span className={styles.handBack}>{m.handBack}</span>
            </div>
            <div className={styles.browser}>
              <div className={styles.url}>
                <Icon name="globe" />
                accounts.example/sign-in
              </div>
              <div className={styles.login}>
                <div className={styles.loginLogo} />
                <div className={styles.loginTitle} />
                <div className={`${styles.field} ${styles.fieldFocus}`} />
                <div className={styles.field} />
                <div className={styles.fieldBtn} />
              </div>
              <div className={styles.paused}>
                <Portrait clip="needsyou" />
                {m.paused}
              </div>
            </div>
          </div>
        </Row>

        <Row flip copy={t.rows.permission} peek="needsyou" peekAt="left">
          <div className={`${styles.card} ${styles.approvals}`} aria-hidden="true">
            <div className={styles.listHead}>
              {m.pending}
              <span className={styles.count}>3</span>
            </div>
            <Approval m={m} icon="terminal" title={m.runCommand} detail={<code>npm run build</code>} />
            <Approval m={m} icon="doc" title={m.editFile} detail={m.editMeta} />
            <Approval m={m} icon="globe" title={m.openSite} detail={m.openMeta} warn />
          </div>
        </Row>

        <Row copy={t.rows.memory} peek="organizing" peekAt="right">
          <div className={`${styles.card} ${styles.memory}`} aria-hidden="true">
            <div className={styles.docHead}>
              <Icon name="book" />
              <b>{m.aboutYou}</b>
              <span>{m.updated}</span>
            </div>
            <div className={styles.docBody}>
              <h4>{m.workStyle}</h4>
              <p>
                {m.focus}
                <span className={styles.src}>{m.focusSrc}</span>
              </p>
              <p>
                {m.report}
                <span className={styles.src}>{m.reportSrc}</span>
              </p>
              <h4>{m.nowDoing}</h4>
              <p className={styles.struck}>
                {m.old}
                <span className={styles.src}>{m.oldSrc}</span>
              </p>
              <p className={styles.fresh}>
                {m.fresh}
                <span className={styles.src}>{m.freshSrc}</span>
              </p>
            </div>
            <div className={styles.docActions}>
              <span className={styles.miniBtn}>{m.correct}</span>
              <span className={styles.miniBtn}>{m.forget}</span>
              <span className={styles.miniBtn}>{m.history}</span>
            </div>
          </div>
        </Row>

        <Row flip copy={t.rows.initiative} peek="thinking" peekAt="left">
          <div className={`${styles.card} ${styles.proactive}`} aria-hidden="true">
            <div className={styles.proMsg}>
              <Portrait clip="done" />
              <div className={styles.bubble}>
                <p>{m.proactive}</p>
                <div className={styles.attach}>
                  <span className={styles.attachIcon}>
                    <Icon name="doc" />
                  </span>
                  <span>
                    <b>{m.diffFile}</b>
                    <small>{m.diffMeta}</small>
                  </span>
                </div>
              </div>
            </div>
            <div className={styles.listHead}>{m.following}</div>
            <div className={styles.follow}>
              <i data-warn="" />
              <span>
                <b>{m.followA}</b>
                <small>{m.followAMeta}</small>
              </span>
            </div>
            <div className={styles.follow}>
              <i />
              <span>
                <b>{m.followB}</b>
                <small>{m.followBMeta}</small>
              </span>
            </div>
          </div>
        </Row>
      </div>
    </section>
  );
}
