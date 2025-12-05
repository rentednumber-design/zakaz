"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { Database, Shield, TrendingUp, Users } from "lucide-react";

export default function ProjectPurpose() {
    const { t } = useLanguage();

    const benefits = [
        {
            icon: Database,
            titleKey: "benefit1Title",
            descKey: "benefit1Desc",
        },
        {
            icon: Shield,
            titleKey: "benefit2Title",
            descKey: "benefit2Desc",
        },
        {
            icon: TrendingUp,
            titleKey: "benefit3Title",
            descKey: "benefit3Desc",
        },
        {
            icon: Users,
            titleKey: "benefit4Title",
            descKey: "benefit4Desc",
        },
    ];

    return (
        <section className="relative w-full py-20 bg-[#0a1628]">
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none opacity-30">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column - Title and Description */}
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-5xl font-bold text-white uppercase">
                            {t("whyProjectNeeded")}
                        </h2>
                        <p className="text-cyan-300/90 text-lg md:text-xl leading-relaxed">
                            {t("projectPurposeDesc")}
                        </p>
                    </div>

                    {/* Right Column - 2x2 Grid of Cards */}
                    <div className="grid grid-cols-2 gap-4">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;
                            return (
                                <div
                                    key={index}
                                    className="relative bg-transparent border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-500/60 transition-all duration-300 hover:bg-cyan-500/5 flex flex-col items-center justify-center text-center min-h-[180px]"
                                >
                                    {/* Icon */}
                                    <div className="mb-4">
                                        <Icon className="w-12 h-12 text-cyan-400 mx-auto" />
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-sm font-semibold text-white uppercase leading-tight">
                                        {t(benefit.titleKey)}
                                    </h3>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Border Line */}
                <div className="mt-16 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
            </div>
        </section>
    );
}
