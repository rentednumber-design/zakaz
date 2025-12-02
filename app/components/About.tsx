"use client";

import React from "react";

export default function About() {
    return (
        <>
            <section className="relative min-h-screen w-full bg-[#0a1628] overflow-x-hidden flex flex-col items-center justify-start py-20">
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
                            ЖОБА ТУРАЛЫ
                        </h1>
                        <p className="mt-6 text-cyan-100 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
                            Бұл жоба Қазақстандағы су ресурстарын цифрландыруды көрсетеді, ғылыми зерттеулерді, интерактивті карталарды, аналитиканы және AI көмекшісінің мүмкіндіктерін біріктіреді.
                        </p>
                    </div>

                    {/* Objectives / Relevance / Directions */}
                    <div className="space-y-12 text-cyan-100">
                        {/* Objectives */}
                        <div>
                            <h2 className="text-3xl font-semibold text-white mb-4">Мақсаты</h2>
                            <ul className="list-disc list-inside font-light leading-relaxed space-y-2">
                                <li>Қазақстандағы су ресурстарын басқарудағы ғылыми зерттеулер мен цифрлық технологияларды көрсету.</li>
                                <li>Аймақтар бойынша деректерді, аналитикалық диаграммаларды және карталарды интерактивті түрде ұсыну.</li>
                                <li>Пайдаланушыларға AI көмекші арқылы сұрақ қою және ақпарат алу мүмкіндігін беру.</li>
                                <li>Деректерге рөлдік қолжетімділікті енгізу: кейбір ақпарат тек авторизацияланған пайдаланушыларға қолжетімді болу керек.</li>
                                <li>Барлық мазмұнды (текстер, деректер, карталар, графиктер, AI база) оңай жаңартуға мүмкіндік беру.</li>
                            </ul>
                        </div>

                        {/* Relevance */}
                        <div>
                            <h2 className="text-3xl font-semibold text-white mb-4">Актуалдығы</h2>
                            <ul className="list-disc list-inside font-light leading-relaxed space-y-2">
                                <li>Су ресурстары Қазақстан үшін стратегиялық маңызды және тиімді басқаруды қажет етеді.</li>
                                <li>Цифрландыру мен ғылыми зерттеулер шешімдерді жылдам және дәл қабылдауға мүмкіндік береді.</li>
                                <li>Пайдаланушылар үшін ақпарат ашық, аналитикалық деректер қолжетімді болуы қажет.</li>
                            </ul>
                        </div>

                        {/* Directions */}
                        <div>
                            <h2 className="text-3xl font-semibold text-white mb-4">Бағыттары</h2>
                            <ul className="list-disc list-inside font-light leading-relaxed space-y-2">
                                <li><strong>Интерактивті карта:</strong> 20 аймақ бойынша статистикалық деректерді көрсету.</li>
                                <li><strong>Аналитика мен графиктер:</strong> уақыт бойынша өзгерістерді салыстыру және трендтерді визуалдау.</li>
                                <li><strong>AI көмекші:</strong> ғылыми материалдарға негізделген сұрақтарға жауап беру.</li>
                                <li><strong>Деректерге рөлдік қолжетімділік:</strong> ақпаратты тек авторизацияланған пайдаланушыларға беру.</li>
                                <li><strong>Құжаттар мен есептер:</strong> жүктеу және көру рұқсаттарын басқару.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="text-center mt-12">
                        <a
                            href="/map"
                            className="inline-block px-8 py-4 text-lg font-semibold rounded-lg bg-cyan-500/30 text-white backdrop-blur-md hover:bg-cyan-500 transition"
                        >
                            Картаны зерттеу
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
