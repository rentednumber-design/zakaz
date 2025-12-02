"use client";

import React, { useEffect, useState } from "react";
import KazakhstanMap from "./map";

export default function Hero() {
    const [dots, setDots] = useState<{ left: number; top: number; delay: number; duration: number }[]>([]);

    useEffect(() => {
        const generatedDots = [...Array(30)].map(() => ({
            left: Math.random() * 100,
            top: 70 + Math.random() * 30,
            delay: Math.random() * 5,
            duration: 3 + Math.random() * 4
        }));
        setDots(generatedDots);
    }, []);

    return (
        <>
            <section className="relative min-h-screen w-full bg-[#0a1628] overflow-hidden flex items-center justify-center">
                {/* Animated particle wave background */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-cyan-900/20 via-transparent to-transparent" />
                    <div
                        className="absolute inset-0 opacity-40"
                        style={{
                            backgroundImage: `radial-gradient(circle at 20% 80%, #00ffff22 0%, transparent 50%),
                radial-gradient(circle at 80% 90%, #00ffff1a 0%, transparent 50%),
                radial-gradient(circle at 50% 100%, #00ffff15 0%, transparent 60%)`,
                            animation: "float 20s ease-in-out infinite"
                        }}
                    />
                    <div className="absolute bottom-0 w-full h-64 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/80 to-transparent" />
                </div>

                {/* Main Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-screen py-20">
                    {/* Left: Text */}
                    <div className="text-white space-y-8">
                        <h1
                            className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none"
                            style={{
                                background: "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                textShadow: "0 0 40px rgba(0,255,255,0.5)"
                            }}
                        >
                            ARPENOV
                            <br />
                            PROJECT
                        </h1>
                        <div className="space-y-5 text-lg md:text-xl text-cyan-100 max-w-2xl leading-relaxed font-light">
                            <p>
                                Вахбертен Абсенов. ҚР Президенті жанындағы
                                <br />
                                Мемлекеттік басқару академиясының докторанты
                            </p>
                            <p>
                                Докторлық диссертация тақырыбы. Цифрландыру тұжырымдамасы аясында
                                <br />
                                су ресурстарын басқару құралдарын жетілдіру.
                            </p>
                        </div>
                    </div>

                    {/* Right: Neon Map */}
                    <div className="flex justify-center w-full items-center">
                        <div className="relative">
                            <KazakhstanMap />
                        </div>
                    </div>
                </div>

                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none">
                    {dots.map((dot, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-60 animate-ping"
                            style={{
                                left: `${dot.left}%`,
                                top: `${dot.top}%`,
                                animationDelay: `${dot.delay}s`,
                                animationDuration: `${dot.duration}s`
                            }}
                        />
                    ))}
                </div>
            </section>

            <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-30px) scale(1.05); }
        }
      `}</style>
        </>
    );
}
