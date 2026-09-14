import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const protectedRoutes = [
  "/dashboard",
  "/farmers",
  "/plots",
  "/weather",
  "/recommendations",
  "/history",
];

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Enable CORS for API endpoints (handles OPTIONS preflight requests)
  if (pathname.startsWith("/api")) {
    const isOptions = request.method === "OPTIONS";
    const response = isOptions
      ? new NextResponse(null, { status: 200 })
      : NextResponse.next();

    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With, Accept");

    return response;
  }

  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (!isProtectedRoute) {
    return NextResponse.next();
  }

  const sessionCookie = request.cookies.get("admin_session")?.value;
  const sessionToken = process.env.ADMIN_SESSION_TOKEN;

  if (!sessionCookie || !sessionToken || sessionCookie !== sessionToken) {
    const loginUrl = new URL("/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/:path*",
    "/dashboard/:path*",
    "/farmers/:path*",
    "/plots/:path*",
    "/weather/:path*",
    "/recommendations/:path*",
    "/history/:path*",
  ],
};