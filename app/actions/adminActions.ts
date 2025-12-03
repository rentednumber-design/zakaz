"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

// Initialize Supabase with Service Role Key to bypass RLS
const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function getUsers() {
    try {
        const { data, error } = await supabaseAdmin
            .from("profiles")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error fetching users:", error);
            return [];
        }

        return data;
    } catch (error) {
        console.error("Unexpected error:", error);
        return [];
    }
}

export async function approveUser(id: string) {
    try {
        const { error } = await supabaseAdmin
            .from("profiles")
            .update({ approved: true })
            .eq("id", id);

        if (error) throw error;
        revalidatePath("/admin");
        return { success: true };
    } catch (error) {
        console.error("Error approving user:", error);
        return { success: false, error };
    }
}

export async function promoteUser(id: string) {
    try {
        const { error } = await supabaseAdmin
            .from("profiles")
            .update({ role: "admin" })
            .eq("id", id);

        if (error) throw error;
        revalidatePath("/admin");
        return { success: true };
    } catch (error) {
        console.error("Error promoting user:", error);
        return { success: false, error };
    }
}

export async function demoteUser(id: string) {
    try {
        const { error } = await supabaseAdmin
            .from("profiles")
            .update({ role: "visitor" })
            .eq("id", id);

        if (error) throw error;
        revalidatePath("/admin");
        return { success: true };
    } catch (error) {
        console.error("Error demoting user:", error);
        return { success: false, error };
    }
}
