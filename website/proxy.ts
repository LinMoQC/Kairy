import { NextResponse, type NextRequest } from "next/server";

/**
 * The root picks a language: the visitor's earlier choice (the `lang` cookie the switch sets),
 * otherwise the browser's first language. Chinese is served at `/`, English redirects to `/en`.
 */
export function proxy(request: NextRequest) {
  const chosen = request.cookies.get("lang")?.value;
  const lang = chosen === "zh" || chosen === "en" ? chosen : prefersChinese(request) ? "zh" : "en";
  if (lang === "en") return NextResponse.redirect(new URL("/en", request.url));
  return NextResponse.rewrite(new URL("/zh", request.url));
}

function prefersChinese(request: NextRequest): boolean {
  const first = request.headers.get("accept-language")?.split(",")[0]?.trim().toLowerCase() ?? "";
  // No header (most crawlers) gets the product's own language.
  return first === "" || first.startsWith("zh");
}

export const config = { matcher: ["/"] };
