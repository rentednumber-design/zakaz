"use client";

import React, { useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import kazGeo from "../../KAZ.geog.json";
import Modal from "./Modal";

interface RegionStats {
    Region: string;
    Value: number;
}

const mockData: RegionStats[] = [
    { Region: "Almaty", Value: 1200 },
    { Region: "Astana", Value: 800 },
    { Region: "Shymkent", Value: 400 },
    { Region: "Aktobe", Value: 600 },
    { Region: "Atyrau", Value: 700 },
    { Region: "East Kazakhstan", Value: 500 },
    { Region: "Karaganda", Value: 900 },
    { Region: "Kostanay", Value: 300 },
    { Region: "Kyzylorda", Value: 200 },
    { Region: "Mangystau", Value: 1000 },
    { Region: "North Kazakhstan", Value: 450 },
    { Region: "Pavlodar", Value: 550 },
    { Region: "Turkistan", Value: 350 },
    { Region: "West Kazakhstan", Value: 650 },
    { Region: "Zhambyl", Value: 750 },
    { Region: "Almaty Region", Value: 1100 },
    { Region: "Akmola", Value: 400 },
    { Region: "Baykonur", Value: 50 },
];

const KazakhstanMap: React.FC = () => {
    const [hovered, setHovered] = useState<string>("");
    const [clicked, setClicked] = useState<string>("");
    const [modalData, setModalData] = useState<RegionStats | null>(null);

    const stats = Object.fromEntries(
        mockData.map((d) => [d.Region.trim().toLowerCase(), d])
    );

    const normalize = (name: string) => name.trim().toLowerCase();

    const getIntensity = (regionName: string) => {
        const value = stats[normalize(regionName)]?.Value || 0;
        if (value > 1000) return 1;
        if (value > 500) return 0.7;
        return 0.4;
    };

    return (
        <div className="w-screen h-screen flex items-center justify-center relative overflow-visible">
            <ComposableMap
                projection="geoMercator"
                projectionConfig={{ scale: 1400, center: [68, 48] }}
                style={{ width: "50%", height: "50%" }} // full viewport
            >
                <Geographies geography={kazGeo as any}>
                    {({ geographies }) => {
                        const seen = new Set<string>();
                        return geographies
                            .filter((geo) => {
                                const name = (geo.properties.NAME_1 || geo.properties.name) as string;
                                if (seen.has(name)) return false;
                                seen.add(name);
                                return true;
                            })
                            .map((geo) => {
                                const name = (geo.properties.NAME_1 || geo.properties.name) as string;
                                const isHovered = hovered === name;
                                const isClicked = clicked === name;
                                const intensity = getIntensity(name);

                                return (
                                    <Geography
                                        key={geo.rsmKey}
                                        geography={geo}
                                        onMouseEnter={() => setHovered(name)}
                                        onMouseLeave={() => setHovered("")}
                                        onClick={() => {
                                            setClicked(name);
                                            setModalData(stats[normalize(name)] || { Region: name, Value: 0 });
                                            setTimeout(() => setClicked(""), 600);
                                        }}
                                        style={{
                                            default: {
                                                fill: `rgba(0, 255, 255, ${intensity * 0.3})`,
                                                stroke: "#00ffff",
                                                strokeWidth: isHovered || isClicked ? 4 : 2,
                                                outline: "none",
                                                filter: isClicked
                                                    ? "url(#inner-glow)"
                                                    : isHovered
                                                        ? "url(#neon-glow)"
                                                        : "none",
                                                transition: "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
                                                cursor: "pointer",
                                            },
                                            hover: {
                                                fill: "rgba(0, 255, 255, 0.6)",
                                                stroke: "#00ffff",
                                                strokeWidth: 5,
                                                filter: "url(#neon-glow)",
                                            },
                                            pressed: {
                                                fill: "rgba(0, 255, 255, 0.9)",
                                                stroke: "#00ffff",
                                                strokeWidth: 6,
                                                filter: "url(#inner-glow)",
                                            },
                                        }}
                                    />
                                );
                            });
                    }}
                </Geographies>
            </ComposableMap>

            {/* Hover tooltip */}
            {hovered && (
                <div
                    className="fixed bg-black/80 border-2 border-cyan-400 text-cyan-300 px-4 py-2 rounded-lg pointer-events-none z-50"
                    style={{
                        textShadow: "0 0 10px #0ff",
                        boxShadow: "0 0 20px rgba(0,255,255,0.6)",
                    }}
                >
                    {hovered}
                </div>
            )}

            {/* Modal */}
            {modalData && (
                <Modal onClose={() => setModalData(null)}>
                    <div className="text-cyan-400" style={{ textShadow: "0 0 10px #0ff" }}>
                        <h2 className="text-3xl font-bold mb-4">{modalData.Region}</h2>
                        <p className="text-5xl font-black">{modalData.Value.toLocaleString()}</p>
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default KazakhstanMap;
