"use client";

import React, { useState, useEffect } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import kazGeo from "../../KAZ.geog.json";
import Modal from "./Modal";
import { getRegionStats, RegionStat } from "../actions/mapActions";
import { useLanguage } from "../contexts/LanguageContext";

interface RegionStats {
    Region: string;
    Value: number;
    Description?: string;
}

const KazakhstanMap: React.FC = () => {
    const [hovered, setHovered] = useState<string>("");
    const [clicked, setClicked] = useState<string>("");
    const [modalData, setModalData] = useState<RegionStats | null>(null);
    const [mapData, setMapData] = useState<RegionStats[]>([]);
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
    const { t } = useLanguage();

    useEffect(() => {
        const fetchData = async () => {
            const data = await getRegionStats();
            if (data) {
                const formattedData = data.map((d: RegionStat) => ({
                    Region: d.region,
                    Value: d.value,
                    Description: d.description,
                }));
                setMapData(formattedData);
            }
        };
        fetchData();
    }, []);

    const stats = React.useMemo(() => {
        return Object.fromEntries(mapData.map((d) => [d.Region.trim().toLowerCase(), d]));
    }, [mapData]);

    const normalize = (name: string) => name.trim().toLowerCase();

    const getIntensity = (regionName: string) => {
        const value = stats[normalize(regionName)]?.Value || 0;
        if (value > 1000) return 1;
        if (value > 500) return 0.7;
        return 0.4;
    };

    const handleMouseMove = (e: React.MouseEvent) =>
        setTooltipPos({ x: e.clientX, y: e.clientY });

    return (
        <div
            className="w-full h-full flex items-center justify-center relative overflow-visible"
            onMouseMove={handleMouseMove}
        >
            {/* RESPONSIVE MAP WRAPPER */}
            <div className="w-full max-w-[700px] sm:max-w-[800px] md:max-w-[900px] lg:max-w-[1000px] xl:max-w-[1100px] aspect-[1.3]">
                <ComposableMap
                    projection="geoMercator"
                    projectionConfig={{
                        scale: 1100, // reduced scale to fit small screens
                        center: [68, 48],
                    }}
                    style={{
                        width: "100%",
                        height: "100%",
                    }}
                >
                    <Geographies geography={kazGeo as any}>
                        {({ geographies }) => {
                            const seen = new Set<string>();
                            return geographies
                                .filter((geo) => {
                                    const region = (geo.properties.NAME_1 || geo.properties.name) as string;
                                    if (seen.has(region)) return false;
                                    seen.add(region);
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
                                                setModalData(
                                                    stats[normalize(name)] || {
                                                        Region: name,
                                                        Value: 0,
                                                    }
                                                );
                                                setTimeout(() => setClicked(""), 600);
                                            }}
                                            style={{
                                                default: {
                                                    fill: `rgba(0,255,255,${intensity * 0.3})`,
                                                    stroke: "#00ffff",
                                                    strokeWidth: isHovered || isClicked ? 4 : 2,
                                                    outline: "none",
                                                    filter: isClicked
                                                        ? "url(#inner-glow)"
                                                        : isHovered
                                                        ? "url(#neon-glow)"
                                                        : "none",
                                                    transition:
                                                        "all 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
                                                    cursor: "pointer",
                                                },
                                                hover: {
                                                    fill: "rgba(0,255,255,0.6)",
                                                    stroke: "#00ffff",
                                                    strokeWidth: 5,
                                                    filter: "url(#neon-glow)",
                                                },
                                                pressed: {
                                                    fill: "rgba(0,255,255,0.9)",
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
            </div>

            {/* TOOLTIP (RESPONSIVE OFFSET) */}
            {hovered && (
                <div
                    className="fixed bg-black/80 border-2 border-cyan-400 text-cyan-300 px-3 py-2 rounded-lg pointer-events-none z-50 max-w-[200px]"
                    style={{
                        top: tooltipPos.y + 12,
                        left: tooltipPos.x + 12,
                        textShadow: "0 0 10px #0ff",
                        boxShadow: "0 0 20px rgba(0,255,255,0.6)",
                        transform: "translate(-10%, -10%)",
                    }}
                >
                    <div className="font-bold">{hovered}</div>
                    <div className="text-sm">
                        {t("valueLabel")}:{" "}
                        {stats[normalize(hovered)]?.Value?.toLocaleString() || 0}
                    </div>
                    {stats[normalize(hovered)]?.Description && (
                        <div className="text-xs text-cyan-200 mt-1">
                            {/* {stats[normalize(hovered)]?.Description} we've to get first 10 elements + "..." */}
                            {stats[normalize(hovered)]?.Description?.slice(0, 10) + "..."}
                        </div>
                    )}
                </div>
            )}

            {modalData && (
                <Modal onClose={() => setModalData(null)} isOpen={!!modalData}>
                    <div className="text-cyan-400" style={{ textShadow: "0 0 10px #0ff" }}>
                        <h2 className="text-3xl font-bold mb-4">{modalData.Region}</h2>
                        <p className="text-5xl font-black mb-4">
                            {modalData.Value.toLocaleString()}
                        </p>
                        {modalData.Description && (
                            <p className="text-xl text-cyan-200">{modalData.Description}</p>
                        )}
                    </div>
                </Modal>
            )}
        </div>
    );
};

export default KazakhstanMap;
