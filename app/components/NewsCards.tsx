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

        const { data, error } = await supabase
            .from("newsdata")
            .select("*")
            .order("id", { ascending: false });

        if (!error) setNewsItems(data || []);
        setLoading(false);
    }

    if (loading) return null;

    return (
        <section className="relative w-full py-20 bg-[#062038]">
            {/* Unified background overlay to match Hero */}
            <div className="absolute inset-0 bg-[#041526] opacity-40 z-0" />
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6">

                {/* Header */}
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-14 text-white uppercase tracking-wide">
                    ПОСЛЕДНИЕ НОВОСТИ О ПРОЕКТЕ
                </h2>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {newsItems.map((item) => (
                        <Link
                            key={item.id}
                            href={`/news/${item.id}`}
                            className="group rounded-xl bg-[#0d2535] overflow-hidden
                                       shadow-lg shadow-black/40 hover:shadow-cyan-500/30
                                       transition-all duration-300 hover:scale-105"
                        >
                            {/* Image */}
                            <div className="relative h-48 w-full">
                                <Image
                                    src={item.image_url}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Title */}
                            <div className="p-5 min-h-[120px] flex items-center justify-center">
                                <p className="text-white text-center text-base font-medium leading-relaxed">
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
