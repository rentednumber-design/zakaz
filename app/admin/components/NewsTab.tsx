import { useEffect, useState } from "react";
import { newsData as initialNewsData, NewsItem } from "../../data/newsData";
import { Button, Input } from "./ui-elements";

export default function NewsTab() {
    const [newsItems, setNewsItems] = useState<NewsItem[]>([]);

    useEffect(() => {
        loadNews();
    }, []);

    async function loadNews() {
        setNewsItems([...initialNewsData]);
    }

    function handleNewsChange(index: number, field: keyof NewsItem, value: string) {
        const newItems = [...newsItems];
        newItems[index] = { ...newItems[index], [field]: value };
        setNewsItems(newItems);
    }

    function saveNewsToFile() {
        // Generate the TypeScript file content
        const fileContent = `export type NewsItem = {
    id: number;
    title: string;
    description: string;
    image_url: string;
};

// Hardcoded news data - edit these directly to change news content
export const newsData: NewsItem[] = [
${newsItems.map(item => `    {
        id: ${item.id},
        title: "${item.title.replace(/"/g, '\\"')}",
        description: "${item.description.replace(/"/g, '\\"')}",
        image_url: "${item.image_url}"
    }`).join(',\n')}
];

// Helper function to get all news
export function getNewsData(): NewsItem[] {
    return newsData;
}

// Helper function to get latest N news items
export function getLatestNews(limit: number = 3): NewsItem[] {
    return newsData.slice(0, limit);
}
`;

        // Create a blob and download
        const blob = new Blob([fileContent], { type: 'text/typescript' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'newsData.ts';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        alert('Файл newsData.ts скачан! Замените файл app/data/newsData.ts и перезапустите сервер.');
    }

    return (
        <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-cyan-300">Управление новостями</h2>
                <Button onClick={saveNewsToFile} className="px-4 py-2 bg-green-600 hover:bg-green-500">
                    💾 Сохранить изменения
                </Button>
            </div>

            <div className="mb-4 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                <p className="text-sm text-blue-300">
                    ℹ️ <strong>Инструкция:</strong> Отредактируйте новости ниже, затем нажмите "Сохранить изменения".
                    Файл newsData.ts будет скачан. Замените файл <code className="bg-slate-900 px-1 rounded">app/data/newsData.ts</code> и перезапустите сервер.
                </p>
            </div>

            {/* News Editor */}
            <div className="space-y-6">
                {newsItems.map((news, index) => (
                    <div
                        key={news.id}
                        className="bg-slate-900 rounded-lg p-6 border border-slate-700"
                    >
                        <div className="flex items-start gap-4">
                            {/* Preview */}
                            <div className="flex-shrink-0">
                                <div className="w-32 h-32 rounded-lg overflow-hidden border border-slate-700">
                                    <img
                                        src={news.image_url}
                                        alt={news.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <p className="text-xs text-slate-500 mt-2">ID: {news.id}</p>
                            </div>

                            {/* Form Fields */}
                            <div className="flex-1 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Заголовок
                                    </label>
                                    <Input
                                        value={news.title}
                                        onChange={(e) => handleNewsChange(index, 'title', e.target.value)}
                                        className="w-full"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        Описание
                                    </label>
                                    <textarea
                                        value={news.description}
                                        onChange={(e) => handleNewsChange(index, 'description', e.target.value)}
                                        rows={3}
                                        className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-y"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">
                                        URL изображения
                                    </label>
                                    <Input
                                        value={news.image_url}
                                        onChange={(e) => handleNewsChange(index, 'image_url', e.target.value)}
                                        placeholder="/news/news1.jpg"
                                        className="w-full"
                                    />
                                    <p className="text-xs text-slate-500 mt-1">
                                        Поместите изображения в папку <code className="bg-slate-800 px-1 rounded">public/news/</code>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 flex justify-end">
                <Button onClick={saveNewsToFile} className="px-6 py-2 bg-green-600 hover:bg-green-500">
                    💾 Сохранить все изменения
                </Button>
            </div>
        </section>
    );
}
