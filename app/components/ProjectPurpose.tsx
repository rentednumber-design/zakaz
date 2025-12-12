"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { Database, Shield, TrendingUp, Users } from "lucide-react";

export default function ProjectPurpose() {
    const { t } = useLanguage();

    const benefits = [
        { icon: Database, titleKey: "benefit1Title", descKey: "benefit1Desc" },
        { icon: Shield, titleKey: "benefit2Title", descKey: "benefit2Desc" },
        { icon: TrendingUp, titleKey: "benefit3Title", descKey: "benefit3Desc" },
        { icon: Users, titleKey: "benefit4Title", descKey: "benefit4Desc" },
    ];

    return (
        <section className="relative w-full py-20 bg-[#062038]">
            {/* Unified background overlay to match Hero */}
            <div className="absolute inset-0 bg-[#041526] opacity-40 z-0" />
            {/* Soft glow effects */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-cyan-500/20 blur-[130px] rounded-full" />
                <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-cyan-400/10 blur-[140px] rounded-full" />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
                {/* Two-column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* LEFT TEXT */}
                    <div className="space-y-6">
                        <h2 className="text-4xl md:text-5xl font-bold text-white uppercase">
                            {t("whyProjectNeeded")}
                        </h2>

                        <p className="text-cyan-300/90 text-lg md:text-xl leading-relaxed">
                            {t("projectPurposeDesc")}
                        </p>
                    </div>

                    {/* RIGHT CARDS */}
                    <div className="grid grid-cols-2 gap-6">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <div
                                    key={index}
                                    className="bg-[#0d2535]/30 border border-cyan-500/20 rounded-xl p-6
                                               hover:border-cyan-400/50 hover:bg-cyan-500/5
                                               transition-all duration-300 backdrop-blur-sm
                                               shadow-lg shadow-black/20 hover:shadow-cyan-500/30"
                                >
                                    <Icon className="w-12 h-12 text-cyan-400 mb-4 mx-auto" />

                                    <h3 className="text-base font-semibold text-white text-center uppercase">
                                        {t(benefit.titleKey)}
                                    </h3>

                                    <p className="text-sm text-cyan-200/70 mt-2 text-center leading-relaxed">
                                        {t(benefit.descKey)}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* bottom line */}
                <div className="mt-16 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
            </div>
        </section>
    );
}
