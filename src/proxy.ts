import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/auth";

export const proxy = async (request: NextRequest) => {
  const session = await auth();
  const { pathname } = request.nextUrl;

  const isAuthRoute = pathname === "/login" || pathname === "/reg";
  const isDoctorDashboardRoute = pathname.startsWith("/doctor-dashboard");
  const isUserDashboardRoute = pathname.startsWith("/dashboard");

  if (!session?.user) {
    if (isDoctorDashboardRoute || isUserDashboardRoute) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
  }

  if (isAuthRoute) {
    const targetUrl = session.user.role === "doctor" ? "/doctor-dashboard" : "/dashboard";
    return NextResponse.redirect(new URL(targetUrl, request.url));
  }

  if (isDoctorDashboardRoute && session.user.role !== "doctor") {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
};

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/doctor-dashboard/:path*",
    "/login",
    "/reg",
  ],
};

