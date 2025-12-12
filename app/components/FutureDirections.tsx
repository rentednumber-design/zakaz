"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { Droplet, Lock, LineChart, Wrench } from "lucide-react";

export default function FutureDirections() {
    const { t } = useLanguage();

    const directions = [
        { icon: Droplet, titleKey: "direction1Title", descKey: "direction1Desc" },
        { icon: Lock, titleKey: "direction2Title", descKey: "direction2Desc" },
        { icon: LineChart, titleKey: "direction3Title", descKey: "direction3Desc" },
        { icon: Wrench, titleKey: "direction4Title", descKey: "direction4Desc" },
    ];

    return (
        <section className="relative w-full py-20 bg-[#062038]">
            {/* Unified background overlay to match Hero */}
            <div className="absolute inset-0 bg-[#041526] opacity-40 z-0" />
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-cyan-900/10 via-transparent to-transparent" />
            </div>

            {/* Same layout width as AboutAuthor */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex flex-col gap-10">

                {/* Section Header */}
                <div className="text-center">
                    <h2
                        className="text-4xl md:text-5xl font-bold mb-6"
                        style={{
                            background:
                                "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        {t("futureDirectionsTitle")}
                    </h2>
                </div>

                {/* Directions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                    {directions.map((direction, index) => {
                        const Icon = direction.icon;
                        return (
                            <div
                                key={index}
                                className="group relative bg-[#0d1f3a] border-2 border-cyan-900/30 rounded-xl p-8 
                                           hover:border-cyan-500/50 transition-all duration-300 
                                           hover:scale-105 hover:shadow-xl hover:shadow-cyan-500/20"
                            >
                                {/* Icon */}
                                <div className="mb-6 inline-flex p-4 bg-cyan-500/10 rounded-xl group-hover:bg-cyan-500/20 transition-colors">
                                    <Icon className="w-10 h-10 text-cyan-400" strokeWidth={1.5} />
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                                    {t(direction.titleKey)}
                                </h3>

                                {/* Description */}
                                <p className="text-cyan-100/70 leading-relaxed">
                                    {t(direction.descKey)}
                                </p>

                                {/* Hover Gradient Overlay */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-xl">
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent rounded-xl" />
                                </div>

                                {/* Top-right Accent Border */}
                                <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-cyan-500/20 rounded-tr-xl group-hover:border-cyan-500/50 transition-colors" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
