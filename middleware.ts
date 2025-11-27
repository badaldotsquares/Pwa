import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const pathname = request.nextUrl.pathname;

  const protectedRoutes = ["/overview", "/customer", "/orders", "/products", "/account"];

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected && !token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  const publicAuthRoutes = ["/", "/login", "/signup", "/forgotPassword", "/resetpassword"];
  const isPublicAuth = publicAuthRoutes.includes(pathname);

  if (token && isPublicAuth) {
    return NextResponse.redirect(new URL("/overview", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/", 
    "/login",
    "/signup",
    "/forgotPassword/:path*",
    "/resetpassword/:path*",
    "/overview/:path*",
    "/customer/:path*",
    "/orders/:path*",
    "/products/:path*",
    "/account/:path*"
  ],
};
