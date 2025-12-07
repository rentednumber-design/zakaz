"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { type NewsItem } from "../admin/actions";
import { supabase } from "../lib/SupabaseClient";

export default function NewsCards() {
    const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadNews();
    }, []);

    async function loadNews() {
        setLoading(true);
        // We can still read from client if RLS allows public read, 
        // otherwise we should move this to a server action too.
        // Assuming public read is allowed for news.
        const { data, error } = await supabase
            .from("newsdata")
            .select("*")
            .order("id", { ascending: false });

        if (error) {
            console.error("Error loading news:", error);
        } else {
            setNewsItems(data || []);
        }
        setLoading(false);
    }

    if (loading) {
        return null;
    }

    return (
        <section className="relative w-full py-20 bg-[#0a1f2e]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8">
                {/* Section Header */}
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white uppercase tracking-wide">
                    ПОСЛЕДНИЕ НОВОСТИ О ПРОЕКТЕ
                </h2>

                {/* News Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {newsItems.map((item) => (
                        <Link
                            key={item.id}
                            href={`/news/${item.id}`}
                            className="group relative bg-[#0d2535] rounded-lg overflow-hidden border-4 border-cyan-500/60 hover:border-cyan-400 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/30 block"
                        >
                            {/* Image */}
                            <div className="relative h-52 w-full overflow-hidden">
                                <Image
                                    src={item.image_url}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5 bg-[#0d2535] min-h-[120px] flex items-center justify-center">
                                <p className="text-white text-center text-base leading-relaxed font-medium">
                                    {item.name}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>



        </section>
    );
}
