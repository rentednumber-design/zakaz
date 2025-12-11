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

// ID to Name mapping
const REGION_ID_TO_NAME: { [key: string]: string } = {
    "KZ10": "Абай",
    "KZ11": "Акмолинская область",
    "KZ15": "Актюбинская область",
    "KZ19": "Алматинская область",
    "KZ23": "Атырауская область",
    "KZ27": "Западно-Казахстанская область",
    "KZ31": "Жамбылская область",
    "KZ33": "Жетысуская область",
    "KZ35": "Карагандинская область",
    "KZ39": "Костанайская область",
    "KZ43": "Кызылординская область",
    "KZ47": "Мангистауская область",
    "KZ55": "Павлодарская область",
    "KZ59": "Северо-Казахстанская область",
    "KZ61": "Туркестанская область",
    "KZ62": "Улытау",
    "KZ63": "Восточно-Казахстанская область",
    "KZ71": "Астана",
    "KZ75": "Алматы",
    "KZ79": "Шымкент"
};

interface MapProps {
    onRegionClick?: (regionId: string) => void;
    externalStats?: RegionStat[];
}

const KazakhstanMap: React.FC<MapProps> = ({ onRegionClick, externalStats }) => {
    const [hovered, setHovered] = useState<string>("");
    const [clicked, setClicked] = useState<string>("");
    const [modalData, setModalData] = useState<RegionStats | null>(null);
    const [mapData, setMapData] = useState<RegionStats[]>([]);
    const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
    const { t } = useLanguage();

    useEffect(() => {
        if (externalStats) {
            const formattedData = externalStats.map((d: RegionStat) => ({
                Region: REGION_ID_TO_NAME[d.region] || d.region,
                Value: d.value,
                Description: d.description,
            }));
            setMapData(formattedData);
        } else {
            const fetchData = async () => {
                const data = await getRegionStats();
                if (data) {
                    const formattedData = data.map((d: RegionStat) => ({
                        Region: REGION_ID_TO_NAME[d.region] || d.region,
                        Value: d.value,
                        Description: d.description,
                    }));
                    setMapData(formattedData);
                }
            };
            fetchData();
        }
    }, [externalStats]);

    const stats = React.useMemo(() => {
        return Object.fromEntries(mapData.map((d) => [d.Region.trim().toLowerCase(), d]));
    }, [mapData]);

    const getRegionName = (id: string) => REGION_ID_TO_NAME[id] || id;
    const normalize = (name: string) => name.trim().toLowerCase();

    const getIntensity = (regionName: string) => {
        const value = stats[normalize(regionName)]?.Value || 0;
        if (value > 1000000) return 1;
        if (value > 500000) return 0.7;
        return 0.4;
    };

    // =========================
    // FIXED TOOLTIP POSITIONING
    // =========================
    const handleMouseMove = (event: React.MouseEvent) => {
        const { clientX, clientY } = event;

        const tooltipWidth = 220;
        const tooltipHeight = 100;
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        //+12 is added to give a spice between cursor and tooltip
        let tooltipX = clientX + 12;
        let tooltipY = clientY + 12;

        // Check if tooltip exceeds the right side of the viewport
        if (tooltipX + tooltipWidth > viewportWidth) {
            tooltipX = clientX - tooltipWidth - 10;
        }

        // Check if tooltip exceeds the bottom of the viewport
        if (tooltipY + tooltipHeight > viewportHeight) {
            tooltipY = viewportHeight - tooltipHeight - 10;
        }

        setTooltipPos({ x: tooltipX, y: tooltipY });
    };

    return (
        <div
            className="w-full h-full flex items-center justify-center relative overflow-visible"
            onMouseMove={handleMouseMove}
        >
            <div className="w-full max-w-[1100px] aspect-[1.3]">
                <ComposableMap
                    projection="geoMercator"
                    projectionConfig={{
                        scale: 1100,
                        center: [67, 48], // карта оңға жылжыды
                    }}
                    style={{ width: "100%", height: "100%" }}
                >
                    <Geographies geography={kazGeo as any}>
                        {({ geographies }) => {
                            const seen = new Set<string>();
                            return geographies
                                .filter((geo) => {
                                    const region = (geo.properties.id || geo.properties.name) as string;
                                    if (seen.has(region)) return false;
                                    seen.add(region);
                                    return true;
                                })
                                .map((geo) => {
                                    const regionId = geo.properties.id as string;
                                    const name = getRegionName(regionId);
                                    const isHovered = hovered === regionId;
                                    const isClicked = clicked === regionId;
                                    const intensity = getIntensity(name);

                                    return (
                                        <Geography
                                            key={geo.rsmKey}
                                            geography={geo}
                                            onMouseEnter={() => setHovered(regionId)}
                                            onMouseLeave={() => setHovered("")}
                                            onClick={() => {
                                                if (onRegionClick) {
                                                    onRegionClick(regionId);
                                                } else {
                                                    setClicked(regionId);
                                                    setModalData(stats[normalize(name)] || { Region: name, Value: 0 });
                                                    setTimeout(() => setClicked(""), 600);
                                                }
                                            }}
                                            style={{
                                                default: {
                                                    fill: `rgba(0,255,255,${intensity * 0.3})`,
                                                    stroke: "#00ffff",
                                                    strokeWidth: isHovered || isClicked ? 2 : 1,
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
                                                    fill: "rgba(0,255,255,0.6)",
                                                    stroke: "#00ffff",
                                                    strokeWidth: 2,
                                                    filter: "url(#neon-glow)",
                                                },
                                                pressed: {
                                                    fill: "rgba(0,255,255,0.9)",
                                                    stroke: "#00ffff",
                                                    strokeWidth: 2,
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

            {/* TOOLTIP */}
            {hovered && (
                <div
                    className="fixed bg-black/80 border-2 border-cyan-400 text-cyan-300 px-3 py-2 rounded-lg pointer-events-none z-50 max-w-[200px]"
                    style={{
                        top: tooltipPos.y,
                        left: tooltipPos.x,
                        textShadow: "0 0 10px #0ff",
                        boxShadow: "0 0 20px rgba(0,255,255,0.6)",
                    }}
                >
                    <div className="font-bold">{getRegionName(hovered)}</div>
                    <div className="text-sm">
                        {t("значение")}: {stats[normalize(getRegionName(hovered))]?.Value?.toLocaleString() || 0}
                    </div>
                    {stats[normalize(getRegionName(hovered))]?.Description && (
                        <div className="text-xs text-cyan-200 mt-1">
                            {stats[normalize(getRegionName(hovered))]?.Description?.slice(0, 10) + "..."}
                        </div>
                    )}
                </div>
            )}

            {/* MODAL */}
            {modalData && (
                <Modal onClose={() => setModalData(null)} isOpen={!!modalData}>
                    <div className="text-cyan-400" style={{ textShadow: "0 0 10px #0ff" }}>
                        <h2 className="text-3xl font-bold mb-4">{modalData.Region}</h2>
                        <p className="text-5xl font-black mb-4">{modalData.Value.toLocaleString()}</p>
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
