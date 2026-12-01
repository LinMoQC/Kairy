"use client";

import { useEffect, useRef, useState } from "react";
import type { Dict, Status } from "@/lib/i18n";
import { useReducedMotion } from "@/lib/motion";
import { Icon } from "./icon";
import { PresencePortrait, type Clip } from "./presence";
import styles from "./demo.module.css";

/* One scripted task, in milliseconds from the start of the loop. */
const AT = {
  ask: 700,
  think: 1500,
  web: 3500,
  approve: 7100,
  press: 9000,
  allowed: 9300,
  command: 9900,
  reply: 13200,
  done: 16500,
  idle: 19200,
  loop: 22400,
} as const;

/** What a reader without motion sees: the task finished, everything on screen. */
const STILL_AT = 18000;

const COMMAND = "python3 compare.py --week 49";
const URLS = ["a.example/changelog", "b.example/releases", "c.example/blog"];
const output = (file: string) => [
  "fetched  a.example/changelog   12 changes",
  "fetched  b.example/releases     7 changes",
  "fetched  c.example/blog         4 changes",
  "compared with week 48",
  `wrote    ${file}`,
];

function shownAt(t: number, status: Dict["status"]): { clip: Clip; status?: Status } {
  if (t >= AT.idle || t < AT.think) return { clip: "idle" };
  if (t >= AT.done) return { clip: "done", status: status.done };
  if (t >= AT.reply) return { clip: "writing", status: status.reply };
  if (t >= AT.command) return { clip: "command", status: status.command };
  if (t >= AT.approve) return { clip: "needsyou", status: status.needs };
  if (t >= AT.web) return { clip: "browsing", status: status.web };
  return { clip: "thinking", status: status.thinking };
}

const clamp = (n: number, max: number) => Math.max(0, Math.min(max, Math.floor(n)));

export function Demo({ t, status: statuses }: { t: Dict["demo"]; status: Dict["status"] }) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || !visible) return;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      const step = Math.min(now - last, 200);
      last = now;
      setElapsed((e) => (e + step) % AT.loop);
    }, 50);
    return () => window.clearInterval(id);
  }, [reduced, visible]);

  const now = reduced ? STILL_AT : elapsed;
  const { clip, status } = shownAt(now, statuses);
  const leaving = now > AT.loop - 500;
  const lines = output(t.file);

  const view = now < AT.web || now >= AT.idle ? "idle" : now < AT.command ? "browser" : "terminal";
  const urlIndex = clamp((now - AT.web) / 1200, URLS.length - 1);
  const typed = clamp((now - AT.command) / 28, COMMAND.length);
  const outputStart = AT.command + COMMAND.length * 28 + 250;
  const lineCount = now < outputStart ? 0 : clamp((now - outputStart) / 420 + 1, lines.length);
  const streamed = clamp((now - AT.reply) / 38, t.reply.length);

  return (
    <div className={styles.demo} ref={root}>
      <div className={styles.window} role="img" aria-label={t.label}>
        <div className={styles.titlebar} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className={styles.body} aria-hidden="true">
          <nav className={styles.rail}>
            <span className={styles.railOn}>
              <Icon name="chat" />
            </span>
            <span>
              <Icon name="search" />
            </span>
            <span>
              <Icon name="pulse" />
            </span>
            <span>
              <Icon name="target" />
            </span>
            <span>
              <Icon name="folder" />
            </span>
            <span className={styles.railGap} />
            <span>
              <Icon name="gear" />
            </span>
          </nav>

          <section className={styles.chat}>
            <div className={styles.capsule}>
              <PresencePortrait className={styles.portrait} clip={clip} still={reduced} />
              <div className={styles.capsuleText}>
                <b>Kairy</b>
                <span className={styles.statusRow} data-open={status ? "" : undefined}>
                  <span className={styles.statusClip}>
                    {status && (
                      <span key={status.label} className={styles.status} data-tone={status.tone}>
                        <Icon name={status.icon} />
                        {status.label}
                      </span>
                    )}
                  </span>
                </span>
              </div>
            </div>

            <div className={styles.messages} data-leaving={leaving ? "" : undefined}>
              {now >= AT.ask && <div className={`${styles.bubble} ${styles.user}`}>{t.ask}</div>}

              {now >= AT.approve && (
                <div className={styles.approval} data-resolved={now >= AT.allowed ? "" : undefined}>
                  <div className={styles.approvalCard}>
                    <div className={styles.approvalHead}>
                      <span className={styles.tagWarn}>{t.approvalTag}</span>
                      <b>{t.approvalTitle}</b>
                    </div>
                    <code>{COMMAND}</code>
                    <div className={styles.approvalFoot}>
                      <span>{t.approvalHint}</span>
                      <span className={styles.buttons}>
                        <span className={styles.miniBtn}>{t.reject}</span>
                        <span
                          className={`${styles.miniBtn} ${styles.miniPrimary}`}
                          data-pressed={now >= AT.press && now < AT.allowed ? "" : undefined}
                        >
                          {t.allow}
                        </span>
                      </span>
                    </div>
                  </div>
                  <div className={styles.approvalDone}>
                    <Icon name="shield" />
                    {t.allowed}
                  </div>
                </div>
              )}

              {now >= AT.reply && (
                <div className={`${styles.bubble} ${styles.kairy}`}>
                  <p>{t.reply.slice(0, streamed)}</p>
                  {now >= AT.done && (
                    <div className={styles.attach}>
                      <span className={styles.attachIcon}>
                        <Icon name="doc" />
                      </span>
                      <span>
                        <b>{t.file}</b>
                        <small>{t.fileMeta}</small>
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className={styles.composer}>
              <Icon name="paperclip" />
              <span className={styles.placeholder}>{t.composer}</span>
              <Icon name="mic" />
              <span className={styles.send}>
                <Icon name="send" />
              </span>
            </div>
          </section>

          <section className={styles.computer}>
            <div className={styles.pcHead}>
              <span className={styles.pcTitle}>{t.computer}</span>
              <span className={styles.tabs}>
                <span data-on={view === "browser" ? "" : undefined}>
                  <Icon name="globe" />
                  {t.browser}
                </span>
                <span data-on={view === "terminal" ? "" : undefined}>
                  <Icon name="terminal" />
                  {t.terminal}
                </span>
              </span>
              <span className={styles.takeover}>
                <Icon name="hand" />
                {t.takeover}
              </span>
            </div>
            <div className={styles.screen}>
              <div className={styles.idle} data-on={view === "idle" ? "" : undefined}>
                <Icon name="server" />
                <span>{t.idle}</span>
              </div>

              <div className={styles.browser} data-on={view === "browser" ? "" : undefined}>
                <div className={styles.url}>
                  <Icon name="globe" />
                  <span>{URLS[urlIndex]}</span>
                </div>
                <div key={urlIndex} className={styles.page} data-variant={urlIndex}>
                  <div className={styles.pgHero} />
                  <div className={styles.pgTitle} />
                  <div className={styles.pgLine} style={{ width: "92%" }} />
                  <div className={styles.pgLine} style={{ width: "78%" }} />
                  <div className={styles.pgLine} style={{ width: "60%" }} />
                  <div className={styles.pgCards}>
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className={styles.pgTitle} />
                  <div className={styles.pgLine} style={{ width: "86%" }} />
                  <div className={styles.pgLine} style={{ width: "70%" }} />
                  <div className={styles.pgLine} style={{ width: "90%" }} />
                  <div className={styles.pgLine} style={{ width: "48%" }} />
                </div>
              </div>

              <div className={styles.terminal} data-on={view === "terminal" ? "" : undefined}>
                <pre>
                  <span className={styles.prompt}>kairy@computer ~/work $ </span>
                  {COMMAND.slice(0, typed)}
                  {typed < COMMAND.length && now >= AT.command && <span className={styles.caret} />}
                  {lines.slice(0, lineCount).map((line) => (
                    <span key={line} className={styles.out}>
                      {"\n"}
                      {line}
                    </span>
                  ))}
                  {lineCount === lines.length && (
                    <>
                      {"\n"}
                      <span className={styles.prompt}>kairy@computer ~/work $ </span>
                    </>
                  )}
                </pre>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
