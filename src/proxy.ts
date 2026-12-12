import { NextResponse, type NextRequest } from "next/server";
import { ACCESS_COOKIE, accessMode, hasAccess } from "@/lib/server/access";

/**
 * Private access gate: every page and API route requires the signed access cookie,
 * except the unlock page, its API, health check and static assets.
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (await hasAccess(req.cookies.get(ACCESS_COOKIE)?.value)) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: accessMode() === "misconfigured" ? "Accès non configuré" : "Accès refusé" }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = "/unlock";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!unlock|api/unlock|api/health|_next/static|_next/image|icons/|fonts/|sw\\.js|manifest\\.webmanifest|favicon\\.ico|robots\\.txt|offline).*)"],
};
