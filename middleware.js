import { NextResponse } from "next/server";
const locales = ["tr", "ar", "en", "bg", "ru"];
const fallback = "en";
export function middleware(request) {
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/_next") || pathname.startsWith("/_vercel") || pathname.startsWith("/api") ||
      pathname.startsWith("/studio") || pathname.startsWith("/game") ||
      /\.(png|jpg|jpeg|svg|gif|ico|woff2?|ttf|css|js|xml|txt|pdf)$/.test(pathname)) return;
  if (locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) return;
  const accept = request.headers.get("accept-language") || "";
  const preferred = accept.split(",").map(x => x.trim().split("-")[0].split(";")[0]);
  const locale = preferred.find(x => locales.includes(x)) || fallback;
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
