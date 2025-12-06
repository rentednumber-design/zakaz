import { useEffect, useState } from "react";
import { getChartData, updateChartData, ChartData } from "../../actions/chartActions";
import { Button, Input } from "./ui-elements";

export default function ChartDataTab() {
    const [chartData, setChartData] = useState<ChartData>({ lineData: [], barData: [] });
    const [savingCharts, setSavingCharts] = useState(false);

    useEffect(() => {
        loadChartData();
    }, []);

    async function loadChartData() {
        const data = await getChartData();
        setChartData(data);
    }

    function handleChartDataChange(type: "line" | "bar", index: number, field: "name" | "value", value: string | number) {
        const key = type === "line" ? "lineData" : "barData";
        const newData = { ...chartData };
        newData[key] = [...newData[key]];
        newData[key][index] = { ...newData[key][index], [field]: field === "value" ? Number(value) : value };
        setChartData(newData);
    }

    function addChartRow(type: "line" | "bar") {
        const key = type === "line" ? "lineData" : "barData";
        const newData = { ...chartData };
        newData[key] = [...newData[key], { name: "", value: 0 }];
        setChartData(newData);
    }

    function removeChartRow(type: "line" | "bar", index: number) {
        const key = type === "line" ? "lineData" : "barData";
        const newData = { ...chartData };
        newData[key] = newData[key].filter((_, i) => i !== index);
        setChartData(newData);
    }

    async function saveChartData() {
        setSavingCharts(true);
        const res = await updateChartData(chartData);
        alert(res.success ? "Chart data saved!" : "Failed to save chart data");
        setSavingCharts(false);
        loadChartData();
    }

    return (
        <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">Редактор данных графиков</h2>

            {["line", "bar"].map(type => {
                const data = type === "line" ? chartData.lineData : chartData.barData;
                return (
                    <div key={type} className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                            <h3 className="text-lg font-medium text-slate-200">Данные {type === "line" ? "линейного" : "столбчатого"} графика</h3>
                            <Button onClick={() => addChartRow(type as "line" | "bar")} className="px-3 py-1 text-sm">+ Добавить строку</Button>
                        </div>
                        <div className="overflow-x-auto border border-slate-700 rounded-lg">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-slate-700/50 text-slate-300 border-b border-slate-600">
                                        <th className="p-3">Метка</th>
                                        <th className="p-3">Значение</th>
                                        <th className="p-3 w-10"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-700">
                                    {data.map((item, index) => (
                                        <tr key={`${type}-${index}`} className="hover:bg-slate-700/30">
                                            <td className="p-2"><Input value={item.name} onChange={e => handleChartDataChange(type as "line" | "bar", index, "name", e.target.value)} /></td>
                                            <td className="p-2"><Input type="number" value={String(item.value)} onChange={e => handleChartDataChange(type as "line" | "bar", index, "value", Number(e.target.value))} /></td>
                                            <td className="p-2 text-center"><Button variant="destructive" onClick={() => removeChartRow(type as "line" | "bar", index)}>✕</Button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            })}
            <Button onClick={saveChartData} disabled={savingCharts}>{savingCharts ? "Сохранение..." : "Сохранить изменения"}</Button>
        </section>
    );
}
