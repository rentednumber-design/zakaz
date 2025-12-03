"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import KazakhstanMap from "./map";
import { useLanguage } from "../contexts/LanguageContext";

export default function Hero() {
    const { t } = useLanguage();
    const [dots, setDots] = useState<
        { left: number; top: number; delay: number; duration: number }[]
    >([]);

    useEffect(() => {
        const generated = [...Array(30)].map(() => ({
            left: Math.random() * 100,
            top: 70 + Math.random() * 30,
            delay: Math.random() * 5,
            duration: 3 + Math.random() * 4,
        }));
        setDots(generated);
    }, []);

    const bgImageUrl =
        "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b1c8bd29-43a2-426c-9dd1-916b14f8554d_3840w.jpg";

    return (
        <>
            <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
                {/* Background */}
                <div className="absolute inset-0">
                    <Image
                        src={`${bgImageUrl}?width=1200&quality=70`}
                        alt="background"
                        fill
                        className="object-cover blur-[3px]"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/25" />
                </div>

                {/* Content */}
                <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left text */}
                    <div className="text-white space-y-8 text-center lg:text-left">
                        <h1
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight"
                            style={{
                                background:
                                    "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                textShadow: "0 0 40px rgba(0,255,255,0.5)",
                            }}
                        >
                            {t("projectNameLine1")}
                            <br />
                            {t("projectNameLine2")}
                        </h1>

                        <div className="space-y-5 text-base sm:text-lg md:text-xl text-cyan-100 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                            <p>
                                {t("heroDescription1")}
                                <br />
                                {t("heroDescription2")}
                            </p>
                            <p>
                                {t("heroDescription3")}
                                <br />
                                {t("heroDescription4")}
                            </p>
                        </div>
                    </div>

                    {/* Right map */}
                    <div className="flex justify-center w-full items-center">
                        <div className="relative w-full max-w-lg sm:max-w-xl">
                            <KazakhstanMap />
                        </div>
                    </div>
                </div>

                {/* Floating particles */}
                <div className="absolute inset-0 pointer-events-none hidden sm:block">
                    {dots.map((dot, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-60 animate-ping"
                            style={{
                                left: `${dot.left}%`,
                                top: `${dot.top}%`,
                                animationDelay: `${dot.delay}s`,
                                animationDuration: `${dot.duration}s`,
                            }}
                        />
                    ))}
                </div>

                {/* Gradients */}
                <div className="absolute inset-0 pointer-events-none">
                    <div
                        className="absolute inset-0 opacity-40"
                        style={{
                            backgroundImage: `
                              radial-gradient(circle at 20% 80%, #00ffff22 0%, transparent 50%),
                              radial-gradient(circle at 80% 90%, #00ffff1a 0%, transparent 50%),
                              radial-gradient(circle at 50% 100%, #00ffff15 0%, transparent 60%)
                            `,
                            animation: "float 20s ease-in-out infinite",
                        }}
                    />
                </div>
            </section>

            <style jsx>{`
                @keyframes float {
                    0%,
                    100% {
                        transform: translateY(0) scale(1);
                    }
                    50% {
                        transform: translateY(-25px) scale(1.05);
                    }
                }
            `}</style>
        </>
    );
}
