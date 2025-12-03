import { NextResponse } from "next/server";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    const { email, password, full_name } = await req.json();

    const cookieStore = await cookies();
    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
        {
            cookies: {
                get(name: string) {
                    return cookieStore.get(name)?.value;
                },
                set(name: string, value: string, options: CookieOptions) {
                    cookieStore.set({ name, value, ...options });
                },
                remove(name: string, options: CookieOptions) {
                    cookieStore.set({ name, value: "", ...options });
                },
            },
        }
    );

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    });

    if (error) return NextResponse.json({ error: error.message }, { status: 400 });

    if (!data.user) {
        return NextResponse.json({ error: "User creation failed" }, { status: 400 });
    }

    // Use service role key to bypass RLS for profile creation
    const { createClient } = await import("@supabase/supabase-js");
    const supabaseAdmin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { error: profileError } = await supabaseAdmin.from("profiles").upsert({
        id: data.user.id,
        full_name: full_name,
        role: "visitor",
        approved: false
    });

    if (profileError) {
        console.error("Profile creation error:", profileError);
        return NextResponse.json({ error: "Profile creation failed" }, { status: 400 });
    }

    return NextResponse.json({ user: data.user });
}
