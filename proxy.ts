import { i18n } from "./lib/i18n";
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // split()[1] is `string | undefined` once noUncheckedIndexedAccess is on;
  // "" is not a locale, so a missing segment falls through to the redirect.
  const locale = pathname.split("/")[1] ?? "";

  if (i18n.locales.includes(locale)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${i18n.defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
