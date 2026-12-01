import { NextResponse, type NextRequest } from "next/server";

/**
 * The root and `/download` pick a language: the visitor's earlier choice (the `lang` cookie the
 * switch sets), otherwise the browser's first language. Chinese is served at `/` and `/download`;
 * English redirects to `/en` and `/en/download`.
 */
export function proxy(request: NextRequest) {
  const chosen = request.cookies.get("lang")?.value;
  const lang = chosen === "zh" || chosen === "en" ? chosen : prefersChinese(request) ? "zh" : "en";
  const rest = request.nextUrl.pathname === "/" ? "" : request.nextUrl.pathname;
  if (lang === "en") return NextResponse.redirect(new URL(`/en${rest}`, request.url));
  return NextResponse.rewrite(new URL(`/zh${rest}`, request.url));
}

function prefersChinese(request: NextRequest): boolean {
  const first = request.headers.get("accept-language")?.split(",")[0]?.trim().toLowerCase() ?? "";
  // No header (most crawlers) gets the product's own language.
  return first === "" || first.startsWith("zh");
}

export const config = { matcher: ["/", "/download"] };
