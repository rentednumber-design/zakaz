"use client";

import React from "react";
import KazakhstanMap from "../components/map";

export default function MapPage() {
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

                {/* Page Header */}
                <div className="relative z-10 text-center mb-12 px-8">
                    <h1
                        className="text-5xl md:text-6xl font-black tracking-tighter leading-none text-transparent"
                        style={{
                            background: "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            textShadow: "0 0 40px rgba(0,255,255,0.5)"
                        }}
                    >
                        ҚАЗАҚСТАН КАРТАСЫ
                    </h1>
                    <p className="mt-6 text-cyan-100 text-lg md:text-xl max-w-3xl mx-auto font-light leading-relaxed">
                        Қазақстанның 20 аймағын зерттеп, әр аймаққа арналған статистиканы көріңіз. Курсорды апарғанда ерекшелену және толық ақпарат модаль терезесінде көрсетіледі.
                    </p>
                </div>

                {/* Map Component */}
                <div className="relative z-10 w-full max-w-6xl px-8">
                    <div className="bg-[#0a1628]/50 backdrop-blur-md rounded-xl p-4 shadow-xl">
                        <KazakhstanMap />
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
