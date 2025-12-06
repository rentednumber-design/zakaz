"use client";

import { useEffect, useState } from "react";
import { getRegionStats, updateRegionStats, RegionStat } from "../../actions/mapActions";
import KazakhstanMap from "../../components/map";
import { Button, Input } from "./ui-elements";

const KAZAKHSTAN_REGIONS: Record<string, string> = {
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
    "KZ62": "Улытауская область",
    "KZ63": "Восточно-Казахстанская область",
    "KZ71": "Астана",
    "KZ75": "Алматы (город)",
    "KZ79": "Шымкент (город)"
};

export default function MapTab() {
    const [mapStats, setMapStats] = useState<RegionStat[]>([]);
    const [savingMap, setSavingMap] = useState(false);
    const [editingRegion, setEditingRegion] = useState<{ index: number; region: RegionStat } | null>(null);
    const [uploading, setUploading] = useState(false);

    const [showRegionsList, setShowRegionsList] = useState(false);
    const [showManualEdit, setShowManualEdit] = useState(false);

    useEffect(() => {
        loadMapData();
    }, []);

    async function loadMapData() {
        const data = await getRegionStats();

        if (!data || data.length === 0) {
            const defaultRegions = Object.keys(KAZAKHSTAN_REGIONS).map(isoCode => ({
                region: isoCode,
                value: 0,
                description: ""
            }));
            setMapStats(defaultRegions);
        } else {
            const existingRegions = new Set(data.map(d => d.region));
            const missingRegions = Object.keys(KAZAKHSTAN_REGIONS)
                .filter(code => !existingRegions.has(code))
                .map(code => ({
                    region: code,
                    value: 0,
                    description: ""
                }));

            setMapStats([...data, ...missingRegions]);
        }
    }

    function handleMapStatChange(index: number, field: keyof RegionStat, value: string | number) {
        const newStats = [...mapStats];
        newStats[index] = { ...newStats[index], [field]: value };
        setMapStats(newStats);
    }

    async function saveMapData() {
        setSavingMap(true);
        const validStats = mapStats.filter(s => s.region.trim() !== "");
        const result = await updateRegionStats(validStats);
        alert(result.success ? "Данные успешно сохранены!" : "Ошибка при сохранении данных.");
        setSavingMap(false);
        loadMapData();
    }

    async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const XLSX = await import("xlsx");
            const reader = new FileReader();

            reader.onload = async evt => {
                const bstr = evt.target?.result;
                if (typeof bstr !== "string") return;
                const wb = XLSX.read(bstr, { type: "binary" });
                const ws = wb.Sheets[wb.SheetNames[0]];
                const data = XLSX.utils.sheet_to_json(ws) as any[];

                const formatted = data
                    .map(row => ({
                        region: row.Region || "",
                        value: Number(row.Value || 0),
                        description: row.Description || ""
                    }))
                    .filter(d => d.region.trim() !== "");

                if (formatted.length) {
                    const res = await updateRegionStats(formatted);
                    alert(res.success ? "Данные обновлены!" : "Не удалось обновить данные.");
                    loadMapData();
                } else {
                    alert("Не найдено ни одной валидной строки. Используйте столбцы: Region, Value, Description");
                }
                setUploading(false);
            };

            reader.readAsBinaryString(file);
        } catch (err) {
            console.error(err);
            alert("Ошибка обработки файла");
            setUploading(false);
        }
    }

    function handleMapClick(regionId: string) {
        const index = mapStats.findIndex(s => s.region === regionId);
        if (index !== -1) {
            setEditingRegion({ index, region: { ...mapStats[index] } });
        }
    }

    return (
        <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">

            <div className="flex items-center justify-between w-full mb-6">
                <h2 className="text-xl font-semibold text-slate-200">
                    Обновление данных карты
                </h2>

                <div className="flex flex-col gap-2">
                    <label className="block text-sm font-medium text-slate-300">
                        Загрузить документ (XLS, XLSX)
                    </label>

                    <label className="inline-flex items-center cursor-pointer">
                        <span
                            className="
                bg-cyan-900/30 text-cyan-300
                px-4 py-2 rounded-full text-sm font-semibold
                hover:bg-cyan-900/50 transition
            "
                        >
                            Выбрать файл
                        </span>

                        <input
                            type="file"
                            accept=".xlsx,.xls,.csv"
                            onChange={handleFileUpload}
                            disabled={uploading}
                            className="hidden"
                        />
                    </label>

                    {uploading && (
                        <p className="text-cyan-400 animate-pulse text-sm">
                            Обработка документа... Пожалуйста, подождите.
                        </p>
                    )}
                </div>

            </div>


            {/* MAP */}
            <div className="mb-6 h-[600px] w-full bg-slate-900/50 rounded-lg border border-slate-700 overflow-hidden">
                <KazakhstanMap
                    externalStats={mapStats}
                    onRegionClick={handleMapClick}
                />
            </div>

            {/* COLLAPSIBLE: СПИСОК РЕГИОНОВ */}
            <div className="mb-4">
                <button
                    onClick={() => setShowRegionsList(s => !s)}
                    className="w-full px-4 py-2 rounded bg-slate-700 text-cyan-300 text-left hover:bg-slate-600"
                >
                    📍 Официальные регионы Казахстана (нажмите чтобы {showRegionsList ? "скрыть" : "показать"})
                </button>

                {showRegionsList && (
                    <div className="p-4 bg-slate-900/50 mt-2 rounded-lg border border-slate-700">
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                            {Object.entries(KAZAKHSTAN_REGIONS).map(([code, name]) => (
                                <div key={code} className="flex items-center gap-2 px-3 py-2 rounded-md text-sm bg-slate-800 text-slate-300 border border-slate-700">
                                    <span className="text-cyan-400 font-mono text-xs">{code}</span>
                                    <span className="truncate">{name}</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-slate-500 mt-3">
                            ❗ Используйте только эти ISO-коды в данных.
                        </p>
                    </div>
                )}
            </div>

            {/* FILE IMPORT */}

            {/* COLLAPSIBLE: РУЧНОЕ РЕДАКТИРОВАНИЕ */}
            <button
                onClick={() => setShowManualEdit(s => !s)}
                className="w-full px-4 py-2 rounded bg-slate-700 text-cyan-300 text-left hover:bg-slate-600 mb-2"
            >
                📝 Ручное редактирование данных (нажмите чтобы {showManualEdit ? "скрыть" : "показать"})
            </button>

            {showManualEdit && (
                <div className="overflow-x-auto border border-slate-700 rounded-lg">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-700/50 text-slate-300 border-b border-slate-600">
                                <th className="p-3">Регион</th>
                                <th className="p-3">Значение</th>
                                <th className="p-3">Описание</th>
                                <th className="p-3 w-32">Действия</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {mapStats.map((stat, index) => (
                                <tr key={index} className="hover:bg-slate-700/30">
                                    <td className="p-2">
                                        <select
                                            value={stat.region}
                                            onChange={e => handleMapStatChange(index, "region", e.target.value)}
                                            className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded text-white"
                                        >
                                            <option value="">Выберите регион…</option>
                                            {Object.entries(KAZAKHSTAN_REGIONS).map(([code, name]) => (
                                                <option key={code} value={code}>{code} — {name}</option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="p-2">
                                        <Input
                                            type="number"
                                            value={String(stat.value)}
                                            onChange={e => handleMapStatChange(index, "value", Number(e.target.value))}
                                        />
                                    </td>
                                    <td className="p-2">
                                        <div className="truncate max-w-xs" title={stat.description || ""}>
                                            {stat.description || "—"}
                                        </div>
                                    </td>
                                    <td className="p-2 text-center space-x-1">
                                        <Button
                                            onClick={() => setEditingRegion({ index, region: { ...stat } })}
                                            className="px-2 py-1 text-xs bg-blue-600 hover:bg-blue-500"
                                        >
                                            ✏ Изменить
                                        </Button>
                                        <Button
                                            variant="destructive"
                                            onClick={() => setMapStats(mapStats.filter((_, i) => i !== index))}
                                            className="px-2 py-1 text-xs"
                                        >
                                            ✕
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="flex flex-row"><Button onClick={() => setMapStats([...mapStats, { region: "", value: 0, description: "" }])} variant="outline">
                        + Добавить строку
                    </Button>

                        <Button
                            variant="outline"
                            onClick={() =>
                                setMapStats(Object.keys(KAZAKHSTAN_REGIONS).map(code => ({
                                    region: code,
                                    value: 0,
                                    description: ""
                                })))
                            }
                        >
                            🔄 Сбросить список
                        </Button></div>
                </div>
            )}

            {/* Buttons */}
            <div className="flex gap-2 mt-3">


                <Button onClick={saveMapData} disabled={savingMap}>
                    {savingMap ? "Сохранение…" : "Сохранить изменения"}
                </Button>
            </div>

            {/* EDIT MODAL */}
            {editingRegion && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="bg-slate-800 rounded-lg border border-slate-700 max-w-2xl w-full">
                        <div className="p-6 border-b border-slate-700">
                            <h3 className="text-xl text-white font-semibold">Редактировать регион</h3>
                        </div>

                        <div className="p-6 space-y-4">
                            <div>
                                <label className="text-sm text-slate-300 mb-2 block">Регион</label>
                                <select
                                    value={editingRegion.region.region}
                                    disabled
                                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-slate-400"
                                >
                                    {Object.entries(KAZAKHSTAN_REGIONS).map(([code, name]) => (
                                        <option key={code}>{code} — {name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-sm text-slate-300 mb-2 block">Значение</label>
                                <Input
                                    type="number"
                                    value={String(editingRegion.region.value)}
                                    onChange={e =>
                                        setEditingRegion({ ...editingRegion, region: { ...editingRegion.region, value: Number(e.target.value) } })
                                    }
                                />
                            </div>

                            <div>
                                <label className="text-sm text-slate-300 mb-2 block">Описание</label>
                                <textarea
                                    value={editingRegion.region.description}
                                    onChange={e =>
                                        setEditingRegion({ ...editingRegion, region: { ...editingRegion.region, description: e.target.value } })
                                    }
                                    rows={5}
                                    className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded text-white resize-y"
                                />
                            </div>
                        </div>

                        <div className="p-6 border-t border-slate-700 flex justify-end gap-2">
                            <Button variant="outline" onClick={() => setEditingRegion(null)}>Отмена</Button>

                            <Button
                                onClick={() => {
                                    const newStats = [...mapStats];
                                    newStats[editingRegion.index] = editingRegion.region;
                                    setMapStats(newStats);
                                    setEditingRegion(null);
                                }}
                            >
                                Сохранить
                            </Button>
                        </div>
                    </div>
                </div>
            )}

        </section>
    );
}
