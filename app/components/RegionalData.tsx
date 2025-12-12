"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import KazakhstanMap from "./map";

export default function RegionalData() {
    const { t } = useLanguage();

    return (
        <section className="relative w-full py-20 bg-[#062038]">
            {/* Unified background overlay to match Hero */}
            <div className="absolute inset-0 bg-[#041526] opacity-40 z-0" />
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-20">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `radial-gradient(circle at 30% 50%, #00ffff15 0%, transparent 50%),
                                radial-gradient(circle at 70% 50%, #00ffff10 0%, transparent 50%)`,
                        }}
                    />
                </div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{
                            background:
                                "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        {t("regionalDataTitle")}
                    </h2>
                    <p className="text-cyan-100/80 text-lg max-w-3xl mx-auto">
                        {t("regionalDataDesc")}
                    </p>
                </div>

                {/* Map Container */}
                <div className="relative bg-[#0d1f3a]/50 backdrop-blur-sm border border-cyan-900/30 rounded-2xl p-8 md:p-12">
                    <div className="max-w-4xl mx-auto">
                        <KazakhstanMap />
                    </div>

                    {/* Decorative Elements */}
                    <div className="absolute top-4 right-4 w-24 h-24 border border-cyan-500/20 rounded-full blur-sm" />
                    <div className="absolute bottom-4 left-4 w-32 h-32 border border-cyan-500/10 rounded-full blur-md" />
                </div>

                {/* Info Text */}
                <div className="mt-8 text-center">
                    <p className="text-cyan-100/60 text-sm">
                        {t("regionalDataHint")}
                    </p>
                </div>
            </div>
        </section>
    );
}
