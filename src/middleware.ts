import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/session";

export default async function middleware(req: NextRequest) {
    const path = req.nextUrl.pathname;
    const isDashboard = path === "/managingCenter/dashboard" || path === "/managingCenter/dashboard/admins";
    const isProtectedRoute = path.startsWith("/managingCenter/dashboard");
    const isPublicRoute = path.startsWith("/managingCenter") && !isProtectedRoute;
    const cookie = (await cookies()).get("session")?.value;
    const session = await decrypt(cookie);

    // 1. Redirect unauthenticated users from protected routes
    if (isProtectedRoute && !session?.userId) {
        return NextResponse.redirect(new URL("/managingCenter", req.nextUrl));
    }

    // 2. Only allow Admin to access exact /managingCenter/dashboard path
    if (isDashboard && session?.role !== "Admin") {
        return NextResponse.redirect(new URL("/managingCenter/dashboard/orders", req.nextUrl));
    }

    // 3. Redirect authenticated users away from public routes
    if (isPublicRoute && session?.userId) {
        return NextResponse.redirect(new URL("/managingCenter/dashboard/orders", req.nextUrl));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/managingCenter/:path*'],
};