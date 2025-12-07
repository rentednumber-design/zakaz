"use server";

import { supabaseAdmin } from "../lib/SupabaseAdminClient";

export type NewsItem = {
    id?: number;
    name: string;
    image_url: string;
    full_data: {
        description: string;
        [key: string]: any;
    };
};

export async function uploadNewsImageAction(formData: FormData) {
    const file = formData.get("file") as File;
    if (!file) {
        return { error: "No file provided" };
    }

    const filePath = `images/${crypto.randomUUID()}-${file.name}`;

    // Convert File to ArrayBuffer for upload
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const { error: uploadError } = await supabaseAdmin.storage
        .from("news-images")
        .upload(filePath, buffer, {
            contentType: file.type,
            cacheControl: "3600",
            upsert: false,
        });

    if (uploadError) {
        console.error("Upload error:", uploadError);
        return { error: uploadError.message };
    }

    const { data: urlData } = supabaseAdmin.storage
        .from("news-images")
        .getPublicUrl(filePath);

    return { url: urlData.publicUrl };
}

export async function createNewsItemAction(item: NewsItem) {
    const itemWithDate = {
        ...item,
        full_data: {
            ...item.full_data,
            created_at: new Date().toISOString()
        }
    };

    const { error } = await supabaseAdmin
        .from("newsdata")
        .insert(itemWithDate);

    if (error) {
        console.error("Create error:", error);
        return { error: error.message };
    }
    return { success: true };
}

export async function updateNewsItemAction(item: NewsItem) {
    if (!item.id) return { error: "No ID provided for update" };

    const { error } = await supabaseAdmin
        .from("newsdata")
        .update({
            name: item.name,
            image_url: item.image_url,
            full_data: item.full_data
        })
        .eq("id", item.id);

    if (error) {
        console.error("Update error:", error);
        return { error: error.message };
    }
    return { success: true };
}

export async function deleteNewsItemAction(id: number) {
    const { error } = await supabaseAdmin
        .from("newsdata")
        .delete()
        .eq("id", id);

    if (error) {
        console.error("Delete error:", error);
        return { error: error.message };
    }
    return { success: true };
}
