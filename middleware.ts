import { NextResponse, type NextRequest } from "next/server";

// Keep the shop dashboard behind sign-in.
export function middleware(req: NextRequest) {
  if (!req.cookies.get("lk_session")) return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };
