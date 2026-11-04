import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/betterauth/auth";

const authRoutes = ["/login", "/register"];
const adminRoutes = ["/admin"];

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const session = await auth.api.getSession({
    headers: request.headers,
  });

  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  if (!session && !isAuthRoute) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));

  if (isAdminRoute && session?.user.role !== "admin") {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (session && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"],
};
