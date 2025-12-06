"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function getDocuments() {
    try {
        const { data, error } = await supabaseAdmin
            .from("documents")
            .select("id, metadata") // Don't fetch content/embedding
            .order("id", { ascending: false });

        if (error) {
            console.error("Error fetching documents:", error);
            return [];
        }

        return data.map(doc => ({
            id: doc.id,
            filename: doc.metadata?.filename || "Unknown",
            type: doc.metadata?.type || "Unknown",

        }));
    } catch (error) {
        console.error("Unexpected error:", error);
        return [];
    }
}

export async function deleteDocument(id: number) {
    try {
        const { error } = await supabaseAdmin
            .from("documents")
            .delete()
            .eq("id", id);

        if (error) throw error;
        revalidatePath("/admin");
        return { success: true };
    } catch (error) {
        console.error("Error deleting document:", error);
        return { success: false, error };
    }
}

export async function deleteDocuments(ids: number[]) {
    try {
        const { error } = await supabaseAdmin
            .from("documents")
            .delete()
            .in("id", ids);

        if (error) throw error;
        revalidatePath("/admin");
        return { success: true };
    } catch (error) {
        console.error("Error deleting documents:", error);
        return { success: false, error };
    }
}
