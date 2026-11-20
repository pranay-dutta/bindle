import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/betterauth/auth";
import { ADMIN_ROLE, ADMIN_ROUTES, AUTH_ROUTES, ROUTES } from "@/constants";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  if (!session && !isAuthRoute) {
    return NextResponse.redirect(new URL(ROUTES.login, request.url));
  }
  const isAdminRoute = ADMIN_ROUTES.some((route) => pathname.startsWith(route));

  if (isAdminRoute && session?.user.role !== ADMIN_ROLE) {
    return NextResponse.redirect(new URL(ROUTES.root, request.url));
  }

  if (session && isAuthRoute) {
    return NextResponse.redirect(new URL(ROUTES.root, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"],
};
