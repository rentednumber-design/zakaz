"use server";

import { supabaseAdmin } from "../lib/SupabaseAdminClient";

export type NewsItem = {
    id?: number;
    title: string;
    description: string;
    image_url: string;
    created_at?: string;
    updated_at?: string;
};

/**
 * Get all news items ordered by creation date (newest first)
 */
export async function getNews(): Promise<NewsItem[]> {
    try {
        const { data, error } = await supabaseAdmin
            .from("news")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            console.error("Error fetching news:", error);
            return [];
        }

        return data || [];
    } catch (error) {
        console.error("Error in getNews:", error);
        return [];
    }
}

/**
 * Get latest N news items
 */
export async function getLatestNews(limit: number = 3): Promise<NewsItem[]> {
    try {
        const { data, error } = await supabaseAdmin
            .from("news")
            .select("*")
            .order("created_at", { ascending: false })
            .limit(limit);

        if (error) {
            console.error("Error fetching latest news:", error);
            return [];
        }

        return data || [];
    } catch (error) {
        console.error("Error in getLatestNews:", error);
        return [];
    }
}

/**
 * Create a new news item
 */
export async function createNews(newsData: Omit<NewsItem, "id" | "created_at" | "updated_at">): Promise<{ success: boolean; data?: NewsItem; error?: string }> {
    try {
        const { data, error } = await supabaseAdmin
            .from("news")
            .insert([newsData])
            .select()
            .single();

        if (error) {
            console.error("Error creating news:", error);
            return { success: false, error: error.message };
        }

        return { success: true, data };
    } catch (error) {
        console.error("Error in createNews:", error);
        return { success: false, error: String(error) };
    }
}

/**
 * Update an existing news item
 */
export async function updateNews(id: number, newsData: Partial<Omit<NewsItem, "id" | "created_at" | "updated_at">>): Promise<{ success: boolean; data?: NewsItem; error?: string }> {
    try {
        const { data, error } = await supabaseAdmin
            .from("news")
            .update(newsData)
            .eq("id", id)
            .select()
            .single();

        if (error) {
            console.error("Error updating news:", error);
            return { success: false, error: error.message };
        }

        return { success: true, data };
    } catch (error) {
        console.error("Error in updateNews:", error);
        return { success: false, error: String(error) };
    }
}

/**
 * Delete a news item
 */
export async function deleteNews(id: number): Promise<{ success: boolean; error?: string }> {
    try {
        // First, get the news item to retrieve the image URL
        const { data: newsItem, error: fetchError } = await supabaseAdmin
            .from("news")
            .select("image_url")
            .eq("id", id)
            .single();

        if (fetchError) {
            console.error("Error fetching news for deletion:", fetchError);
            return { success: false, error: fetchError.message };
        }

        // Delete the news item from the database
        const { error: deleteError } = await supabaseAdmin
            .from("news")
            .delete()
            .eq("id", id);

        if (deleteError) {
            console.error("Error deleting news:", deleteError);
            return { success: false, error: deleteError.message };
        }

        // Try to delete the image from storage if it exists
        if (newsItem?.image_url) {
            try {
                // Extract the file path from the URL
                const urlParts = newsItem.image_url.split("/");
                const bucketIndex = urlParts.findIndex((part: string) => part === "news-images");
                if (bucketIndex !== -1 && bucketIndex < urlParts.length - 1) {
                    const filePath = urlParts.slice(bucketIndex + 1).join("/");
                    await supabaseAdmin.storage
                        .from("news-images")
                        .remove([filePath]);
                }
            } catch (storageError) {
                console.error("Error deleting image from storage:", storageError);
                // Don't fail the whole operation if image deletion fails
            }
        }

        return { success: true };
    } catch (error) {
        console.error("Error in deleteNews:", error);
        return { success: false, error: String(error) };
    }
}

/**
 * Upload a news image to Supabase Storage
 */
export async function uploadNewsImage(file: File): Promise<{ success: boolean; url?: string; error?: string }> {
    try {
        // Generate a unique filename
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = fileName;

        // Convert File to ArrayBuffer for upload
        const arrayBuffer = await file.arrayBuffer();
        const buffer = new Uint8Array(arrayBuffer);

        // Upload to Supabase Storage
        const { data, error } = await supabaseAdmin.storage
            .from("news-images")
            .upload(filePath, buffer, {
                contentType: file.type,
                upsert: false,
            });

        if (error) {
            console.error("Error uploading image:", error);
            return { success: false, error: error.message };
        }

        // Get the public URL
        const { data: { publicUrl } } = supabaseAdmin.storage
            .from("news-images")
            .getPublicUrl(filePath);

        return { success: true, url: publicUrl };
    } catch (error) {
        console.error("Error in uploadNewsImage:", error);
        return { success: false, error: String(error) };
    }
}
