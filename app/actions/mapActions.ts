"use server";

import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";

// Initialize Supabase with Service Role Key to bypass RLS for admin updates
const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Initialize regular client for public reads (optional, can use admin for simplicity in actions)
const supabasePublic = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export interface RegionStat {
    id?: number;
    region: string;
    value: number;
    description?: string;
}

export async function getRegionStats() {
    try {
        const { data, error } = await supabasePublic
            .from("region_stats")
            .select("id, region, value, description");

        if (error) {
            console.error("Error fetching region stats:", error);
            return [];
        }

        return data as RegionStat[];
    } catch (error) {
        console.error("Unexpected error fetching stats:", error);
        return [];
    }
}

export async function updateRegionStats(stats: RegionStat[]) {
    try {
        // Upsert data. We use 'region' as the conflict key.
        // Assuming the table has a unique constraint on 'region'.
        const { error } = await supabaseAdmin
            .from("region_stats")
            .upsert(stats, { onConflict: "region" });

        if (error) throw error;

        revalidatePath("/"); // Revalidate the home page or wherever the map is
        return { success: true };
    } catch (error) {
        console.error("Error updating region stats:", error);
        return { success: false, error };
    }
}
