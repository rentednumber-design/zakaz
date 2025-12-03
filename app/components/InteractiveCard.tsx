"use client";

import React from "react";
import KazakhstanMap from "../components/map";
import { useLanguage } from "../contexts/LanguageContext";

export default function MapPage() {
  const { t } = useLanguage();

  return (
    <section
      id="Map"
      className="relative min-h-screen w-full bg-[#0a1628] overflow-x-hidden flex flex-col items-center py-20"
    >
      {/* Glow background (lightweight) */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        {/* Top soft glow */}
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[70vw] h-[50vh] bg-cyan-500/20 blur-[120px]" />

        {/* Bottom fade */}
        <div className="absolute bottom-0 w-full h-60 bg-gradient-to-t from-[#0a1628] to-transparent" />
      </div>

      {/* Header */}
      <div className="relative text-center mb-14 px-8">
        <h1
          className="text-5xl md:text-6xl font-black tracking-tighter leading-none text-transparent"
          style={{
            background:
              "linear-gradient(90deg, #ffffff 0%, #a0f7ff 60%, #00ffff 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {t("kazakhstanMap")}
        </h1>

        <p className="mt-6 text-cyan-100 text-lg md:text-xl max-w-3xl mx-auto font-light">
          {t("mapDescription")}
        </p>
      </div>

      {/* Map */}
      <div className="relative flex justify-center items-center w-full mt-8">
        <KazakhstanMap />
      </div>
    </section>
  );
}
