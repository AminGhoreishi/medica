import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/auth";

export const proxy = async (request: NextRequest) => {
  const session = await auth();
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname === "/login" || pathname === "/reg";
  const isDoctorDashboardRoute = pathname.startsWith("/doctor-dashboard");
  const isUserDashboardRoute = pathname.startsWith("/dashboard");
  const isAdminRoute = pathname.startsWith("/admin");

  if (!session?.user) {
    if (isAdminRoute || isDoctorDashboardRoute || isUserDashboardRoute) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (isAuthRoute) {
    const targetUrl =
      session.user.role === "admin"
        ? "/admin"
        : session.user.role === "doctor"
        ? "/doctor-dashboard"
        : "/dashboard";
    return NextResponse.redirect(new URL(targetUrl, request.url));
  }

  if (isAdminRoute && session.user.role !== "admin") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (isDoctorDashboardRoute && session.user.role !== "doctor") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
};

export const config = {
  matcher: [
    "/admin/:path*",
    "/dashboard/:path*",
    "/doctor-dashboard/:path*",
    "/login",
    "/reg",
  ],
};

