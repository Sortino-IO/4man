import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const GONE_PATHS = new Set([
  "/profile/info43978/profile",
  "/profile/analyst40868/profile",
  "/profile/erez18010338144/profile",
  "/inquiry-services-page",
]);

function normalizedPath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

export function middleware(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0];
  if (host === "4man.co.il") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.hostname = "www.4man.co.il";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  const path = normalizedPath(request.nextUrl.pathname);
  if (GONE_PATHS.has(path)) {
    return new NextResponse("Gone", {
      status: 410,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-robots-tag": "noindex, nofollow",
        "cache-control": "public, max-age=0, must-revalidate",
      },
    });
  }
  if (path === "/blog" || path.startsWith("/blog/")) {
    return NextResponse.redirect(new URL("/articles", request.url), 301);
  }
  if (path === "/hl-products" || path.startsWith("/hl-products/")) {
    return NextResponse.redirect(new URL("/", request.url), 301);
  }
  if (path === "/articles/page/1" || path === "/articles/page/3") {
    return NextResponse.redirect(new URL("/articles", request.url), 301);
  }
  if (path === "/post/cne-treatment-for-men-causes-and-solutions") {
    return NextResponse.redirect(new URL("/post/acne-treatment-for-men-causes-and-solutions", request.url), 301);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|media/|favicon.ico).*)"],
};
