import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("authToken")?.value;
  const role = request.cookies.get("role")?.value;

  const url = request.nextUrl.clone();
  const { pathname } = url;

  // 1️⃣ Authentication check
  if (pathname.startsWith("/dashboard") && !token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 2️⃣ Admin routes protection
  const adminRoutes = [
    "/dashboard/admin",
    "/dashboard/users",
    "/dashboard/category",
  ];
  if (
    adminRoutes.some((route) => pathname.startsWith(route)) &&
    role !== "super_admin"
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 3️⃣ User routes protection
  const userRoutes = [
    "/dashboard/business-profile",
    "/dashboard/add-product",
    "/dashboard/products",
    "/dashboard/contact -submissions",
  ];
  if (
    userRoutes.some((route) => pathname.startsWith(route)) &&
    role !== "user"
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

// ✅ VERY IMPORTANT: exclude api & static files
export const config = {
  matcher: ["/((?!_next|favicon.ico|api).*)"],
};
