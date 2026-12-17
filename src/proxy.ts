import { NextRequest, NextResponse } from "next/server";
import { resolvePublicPath } from "@/i18n/routes";

export function proxy(request: NextRequest) {
  const { rewrite, redirect } = resolvePublicPath(request.nextUrl.pathname);
  const url = request.nextUrl.clone();
  if (redirect) {
    url.pathname = redirect;
    return NextResponse.redirect(url, 308);
  }
  url.pathname = rewrite!;
  return NextResponse.rewrite(url);
}

// Fuera: API, ficheros de Next y cualquier archivo con extensión (sitemap.xml, PDF…).
export const config = { matcher: ["/((?!api|_next|.*\\..*).*)"] };
