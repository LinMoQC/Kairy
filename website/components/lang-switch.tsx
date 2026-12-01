"use client";

import type { Lang } from "@/lib/i18n";

/** Remembers the choice, so `/` keeps serving it on the next visit. */
export function LangSwitch({
  to,
  href,
  label,
  children,
  className,
}: {
  to: Lang;
  href: string;
  label: string;
  children: string;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      hrefLang={to === "zh" ? "zh-CN" : "en"}
      aria-label={label}
      onClick={() => {
        document.cookie = `lang=${to}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      {children}
    </a>
  );
}
