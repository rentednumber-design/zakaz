"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { Bot, MessageSquare, Sparkles } from "lucide-react";

export default function AIAssistantSection() {
    const { t } = useLanguage();

    return (
        <section className="relative w-full py-20 bg-[#062038]">
            {/* Unified background overlay to match Hero */}
            <div className="absolute inset-0 bg-[#041526] opacity-40 z-0" />
            {/* Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-0 opacity-30">
                    <div
                        className="absolute inset-0"
                        style={{
                            backgroundImage: `radial-gradient(circle at 50% 50%, #00ffff20 0%, transparent 60%)`,
                        }}
                    />
                </div>
            </div>

            {/* Same width + layout as AboutAuthor */}
            <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex flex-col lg:flex-row gap-10 items-center">

                {/* LEFT (text content) */}
                <div className="flex-1 space-y-6 text-white text-lg leading-relaxed">
                    <h2
                        className="text-4xl md:text-5xl font-bold"
                        style={{
                            background:
                                "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        {t("aiAssistantTitle")}
                    </h2>

                    <p className="text-cyan-100/90">{t("aiAssistantDescription")}</p>

                    <ul className="space-y-3 text-cyan-100/80 text-[1.1rem]">
                        <li className="flex items-start gap-3">
                            <span className="text-cyan-400 mt-1">✓</span>
                            {t("aiFeature1")}
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-cyan-400 mt-1">✓</span>
                            {t("aiFeature2")}
                        </li>
                        <li className="flex items-start gap-3">
                            <span className="text-cyan-400 mt-1">✓</span>
                            {t("aiFeature3")}
                        </li>
                    </ul>

                    <div className="pt-4">
                        <a
                            href="/chat"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
                        >
                            <MessageSquare className="w-5 h-5" />
                            {t("tryAI")}
                        </a>
                    </div>
                </div>

                {/* RIGHT (robot illustration, same style as AboutAuthor image) */}
                <div className="flex justify-end items-start flex-1">
                    <div className="relative w-64 h-64 flex items-center justify-center">
                        <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />

                        <div className="relative z-10 bg-[#0d1f3a] border-4 border-cyan-500/50 rounded-3xl p-8 hover:scale-105 transition-transform duration-300">
                            <Bot className="w-32 h-32 text-cyan-400" strokeWidth={1.5} />
                            <div className="absolute -top-2 -right-2">
                                <Sparkles className="w-8 h-8 text-cyan-300 animate-pulse" />
                            </div>
                            <div className="absolute -bottom-2 -left-2">
                                <MessageSquare className="w-6 h-6 text-cyan-400 animate-bounce" />
                            </div>
                        </div>

                        <div className="absolute inset-0 animate-spin" style={{ animationDuration: "20s" }}>
                            <div className="absolute top-0 left-1/2 w-3 h-3 bg-cyan-400 rounded-full -translate-x-1/2" />
                        </div>
                        <div className="absolute inset-0 animate-spin" style={{ animationDuration: "15s", animationDirection: "reverse" }}>
                            <div className="absolute bottom-0 left-1/2 w-2 h-2 bg-cyan-300 rounded-full -translate-x-1/2" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
