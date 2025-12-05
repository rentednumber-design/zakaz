"use client";

import React from "react";
import Image from "next/image";
import { getLatestNews } from "../data/newsData";

export default function NewsCards() {
    const newsItems = getLatestNews(3);

    if (newsItems.length === 0) {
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
                        <div
                            key={item.id}
                            className="group relative bg-[#0d2535] rounded-lg overflow-hidden border-4 border-cyan-500/60 hover:border-cyan-400 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/30"
                        >
                            {/* Image */}
                            <div className="relative h-52 w-full overflow-hidden">
                                <Image
                                    src={item.image_url}
                                    alt={item.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-5 bg-[#0d2535] min-h-[120px] flex items-center justify-center">
                                <p className="text-white text-center text-base leading-relaxed font-medium">
                                    {item.title}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
