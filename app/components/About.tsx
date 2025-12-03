"use client";

import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

export default function About() {
    const { t } = useLanguage();
    return (
        <>
            <section id="About" className="relative min-h-screen w-full  overflow-x-hidden flex flex-col items-center justify-start py-20">
                {/* Background gradients */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-cyan-900/20 via-transparent to-transparent" />
                    <div
                        className="absolute inset-0 opacity-40"
                        style={{
                            backgroundImage: `radial-gradient(circle at 20% 20%, #00ffff22 0%, transparent 50%),
                radial-gradient(circle at 80% 30%, #00ffff1a 0%, transparent 50%),
                radial-gradient(circle at 50% 80%, #00ffff15 0%, transparent 60%)`,
                            animation: "float 25s ease-in-out infinite"
                        }}
                    />
                    <div className="absolute bottom-0 w-full h-64 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/80 to-transparent" />
                </div>

                {/* Main Content */}
                <div className="relative z-10 max-w-5xl mx-auto px-8 space-y-16">
                    {/* Page Header */}
                    <div className="text-center">
                        <h1
                            className="text-5xl md:text-6xl font-black tracking-tighter leading-none text-transparent"
                            style={{
                                background: "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                textShadow: "0 0 40px rgba(0,255,255,0.5)"
                            }}
                        >
                            {t('aboutProject')}
                        </h1>
                        <p className="mt-6 text-cyan-100 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
                            {t('aboutDescription')}
                        </p>
                    </div>

                    {/* Objectives / Relevance / Directions */}
                    <div className="space-y-12 text-cyan-100">
                        {/* Objectives */}
                        <div>
                            <h2 className="text-3xl font-semibold text-white mb-4">{t('objectives')}</h2>
                            <ul className="list-disc list-inside font-light leading-relaxed space-y-2">
                                <li>{t('objective1')}</li>
                                <li>{t('objective2')}</li>
                                <li>{t('objective3')}</li>
                                <li>{t('objective4')}</li>
                                <li>{t('objective5')}</li>
                            </ul>
                        </div>

                        {/* Relevance */}
                        <div>
                            <h2 className="text-3xl font-semibold text-white mb-4">{t('relevance')}</h2>
                            <ul className="list-disc list-inside font-light leading-relaxed space-y-2">
                                <li>{t('relevance1')}</li>
                                <li>{t('relevance2')}</li>
                                <li>{t('relevance3')}</li>
                            </ul>
                        </div>

                        {/* Directions */}
                        <div>
                            <h2 className="text-3xl font-semibold text-white mb-4">{t('directions')}</h2>
                            <ul className="list-disc list-inside font-light leading-relaxed space-y-2">
                                <li><strong>{t('interactiveMap')}:</strong> {t('interactiveMapDesc')}</li>
                                <li><strong>{t('analyticsAndCharts')}:</strong> {t('analyticsAndChartsDesc')}</li>
                                <li><strong>{t('aiAssistant')}:</strong> {t('aiAssistantDesc')}</li>
                                <li><strong>{t('roleBasedAccess')}:</strong> {t('roleBasedAccessDesc')}</li>
                                <li><strong>{t('documentsAndReports')}:</strong> {t('documentsAndReportsDesc')}</li>
                            </ul>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="text-center mt-12">
                        <a
                            href="/map"
                            className="inline-block px-8 py-4 text-lg font-semibold rounded-lg bg-cyan-500/30 text-white backdrop-blur-md hover:bg-cyan-500 transition"
                        >
                            {t('exploreMap')}
                        </a>
                    </div>
                </div>
            </section>

            <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-25px) scale(1.03); }
        }
      `}</style>
        </>
    );
}
