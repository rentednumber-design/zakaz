import { useEffect, useState } from "react";
import { getChartConfigs, saveChartConfig, ChartConfig } from "../../actions/chartActions";
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from "./ui-elements";

export default function ChartConfigsTab() {
    const [chartConfigs, setChartConfigs] = useState<ChartConfig[]>([]);
    const [editingConfig, setEditingConfig] = useState<ChartConfig | null>(null);

    useEffect(() => {
        loadChartConfigs();
    }, []);

    async function loadChartConfigs() {
        try {
            console.log('Loading chart configs...');
            const configs = await getChartConfigs();
            console.log('Fetched chart configs:', configs);
            setChartConfigs(configs);

            // If no configs exist, create default ones
            if (configs.length === 0) {
                console.log('No chart configs found, creating default configs...');
                const defaultConfigs = [
                    {
                        chart_type: 'line',
                        display_name: 'Line Chart',
                        description: 'Default line chart configuration',
                        website_name: 'Admin Dashboard',
                        website_logo_url: '/logo.png'
                    },
                    {
                        chart_type: 'bar',
                        display_name: 'Bar Chart',
                        description: 'Default bar chart configuration',
                        website_name: 'Admin Dashboard',
                        website_logo_url: '/logo.png'
                    }
                ];

                // Save default configs
                for (const config of defaultConfigs) {
                    await saveChartConfig(config);
                }

                // Reload configs after saving
                const updatedConfigs = await getChartConfigs();
                setChartConfigs(updatedConfigs);
            }
        } catch (error) {
            console.error('Error loading chart configs:', error);
            // Set empty array to prevent UI errors
            setChartConfigs([]);
        }
    }

    async function handleSaveConfig() {
        if (!editingConfig) return;
        const saved = await saveChartConfig(editingConfig);
        if (saved) {
            setChartConfigs(prev => prev.some(c => c.chart_type === saved.chart_type) ? prev.map(c => c.chart_type === saved.chart_type ? saved : c) : [...prev, saved]);
            setEditingConfig(null);
        }
    }

    return (
        <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <h2 className="text-xl font-semibold mb-4 text-cyan-300">Настройки графиков</h2>
            <div className="space-y-3">
                {chartConfigs.map(config => (
                    <Card key={config.chart_type}>
                        <CardHeader>
                            <CardTitle>{config.chart_type}</CardTitle>
                            <Button onClick={() => setEditingConfig(config)}>Редактировать</Button>
                        </CardHeader>
                        <CardContent>
                            <pre className="text-sm text-slate-300">{JSON.stringify(config, null, 2)}</pre>
                        </CardContent>
                    </Card>
                ))}
                {editingConfig && (
                    <div className="p-4 mt-4 bg-slate-700 rounded">
                        <h3 className="text-lg font-medium text-white">Редактировать {editingConfig.chart_type}</h3>
                        <div className="space-y-4 mt-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Отображаемое имя</label>
                                <Input
                                    value={editingConfig.display_name}
                                    onChange={e => setEditingConfig({ ...editingConfig, display_name: e.target.value })}
                                    placeholder="Название графика"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Описание</label>
                                <Input
                                    value={editingConfig.description || ""}
                                    onChange={e => setEditingConfig({ ...editingConfig, description: e.target.value })}
                                    placeholder="Описание графика"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">Название сайта</label>
                                <Input
                                    value={editingConfig.website_name || ""}
                                    onChange={e => setEditingConfig({ ...editingConfig, website_name: e.target.value })}
                                    placeholder="Название сайта"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1">URL логотипа сайта</label>
                                <Input
                                    value={editingConfig.website_logo_url || ""}
                                    onChange={e => setEditingConfig({ ...editingConfig, website_logo_url: e.target.value })}
                                    placeholder="/logo.png"
                                />
                            </div>
                        </div>
                        <div className="mt-2 flex space-x-2">
                            <Button onClick={handleSaveConfig}>Сохранить</Button>
                            <Button variant="destructive" onClick={() => setEditingConfig(null)}>Отмена</Button>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
