import { REPO_API } from "./site";

/** How often the download page asks GitHub again, in seconds. */
export const RELEASES_REVALIDATE = 3600;

/** What a version changed, in one language. */
export type Notes = { summary: string | null; notes: string[] };

export type ReleaseNote = {
  tag: string;
  date: string;
  prerelease: boolean;
  /** `## 更新内容` (with the paragraph under the title as its summary) and `## What's new`. */
  zh: Notes;
  en: Notes;
  url: string;
  dmg: { url: string; size: number } | null;
};

type GitHubRelease = {
  tag_name: string;
  published_at: string | null;
  prerelease: boolean;
  draft: boolean;
  body: string | null;
  html_url: string;
  assets: { name: string; browser_download_url: string; size: number }[];
};

/** Inline Markdown the notes may carry, as plain text. */
const plain = (line: string) =>
  line
    .replace(/\*\*|__|`/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .trim();

/** The lines of the `## <heading>` section, or null when the notes have none. */
function section(lines: string[], heading: RegExp): string[] | null {
  const start = lines.findIndex((l) => heading.test(l.trim()));
  if (start === -1) return null;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => /^## /.test(l));
  return end === -1 ? rest : rest.slice(0, end);
}

const firstParagraph = (lines: string[]) => {
  const line = lines.map((l) => l.trim()).find((l) => l && !l.startsWith("#") && !/^[-*|] /.test(l));
  return line ? plain(line) : null;
};

const bullets = (lines: string[]) =>
  lines
    .filter((l) => /^[-*] /.test(l))
    .map((l) => plain(l.slice(2)))
    .filter(Boolean);

/**
 * A release's notes as docs/releases/README.md in Kairy-Desktop lays them out: the paragraph
 * under the title and `## 更新内容` in Chinese (the app's update card reads the same bullets),
 * then `## What's new` with an English summary and the same bullets in English.
 */
export function readNotes(body: string): { zh: Notes; en: Notes } {
  const lines = body.replace(/\r/g, "").split("\n");
  const firstHeading = lines.findIndex((l) => /^## /.test(l));
  const intro = lines.slice(0, firstHeading === -1 ? lines.length : firstHeading);
  const zh = section(lines, /^## 更新内容$/) ?? [];
  const en = section(lines, /^## What[’']s new$/i);
  return {
    zh: { summary: firstParagraph(intro), notes: bullets(zh) },
    en: en ? { summary: firstParagraph(en), notes: bullets(en) } : { summary: null, notes: [] },
  };
}

/**
 * Kairy's published app releases (`v…` tags), newest first. Asked of GitHub when the page is
 * built and again at most once an hour after (ISR). A failed answer while the site runs throws,
 * so the last good page stays; while building, the page goes out without the log instead.
 */
export async function getReleases(): Promise<ReleaseNote[] | null> {
  try {
    const res = await fetch(`${REPO_API}/releases?per_page=20`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: RELEASES_REVALIDATE },
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const list = (await res.json()) as GitHubRelease[];
    return list
      .filter((r) => !r.draft && r.published_at && /^v\d/.test(r.tag_name))
      .map((r) => {
        const dmg = r.assets.find((a) => a.name.endsWith(".dmg"));
        return {
          tag: r.tag_name,
          date: r.published_at!,
          prerelease: r.prerelease,
          ...readNotes(r.body ?? ""),
          url: r.html_url,
          dmg: dmg ? { url: dmg.browser_download_url, size: dmg.size } : null,
        };
      });
  } catch (error) {
    if (process.env.NEXT_PHASE === "phase-production-build") return null;
    throw error;
  }
}
