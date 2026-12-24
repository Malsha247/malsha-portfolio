
import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
    let supabaseResponse = NextResponse.next({ request });

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
        throw new Error("Supabase environment variables are missing.");
    }

    const supabase = createServerClient(
        supabaseUrl,
        supabaseKey,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll();
                },
                setAll(cookiesToSet) {
                    cookiesToSet.forEach(({ name, value }) => {
                        request.cookies.set(name, value);
                    });

                    supabaseResponse = NextResponse.next({ request });

                    cookiesToSet.forEach(({ name, value, options }) => {
                        supabaseResponse.cookies.set(name, value, options);
                    });
                },
            },
        }
    );

    const {
        data: { user },
    } = await supabase.auth.getUser();

    const pathname = request.nextUrl.pathname;
    const isAdminRoute = pathname.startsWith("/admin");
    const isLoginPage = pathname === "/admin/login";

    if (isAdminRoute && !isLoginPage) {
        if (!user) {
            const redirectUrl = request.nextUrl.clone();
            redirectUrl.pathname = "/admin/login";

            return NextResponse.redirect(redirectUrl);
        }

        const { data: admin, error } = await supabase
            .from("portfolio_admins")
            .select("user_id")
            .eq("user_id", user.id)
            .maybeSingle();

        if (error || !admin) {
            await supabase.auth.signOut();

            const redirectUrl = request.nextUrl.clone();
            redirectUrl.pathname = "/admin/login";

            return NextResponse.redirect(redirectUrl);
        }
    }

    if (isLoginPage && user) {
        const { data: admin } = await supabase
            .from("portfolio_admins")
            .select("user_id")
            .eq("user_id", user.id)
            .maybeSingle();

        if (admin) {
            const redirectUrl = request.nextUrl.clone();
            redirectUrl.pathname = "/admin";

            return NextResponse.redirect(redirectUrl);
        }
    }

    return supabaseResponse;
}

export const config = {
    matcher: [
        "/admin/:path*",
    ],
};
