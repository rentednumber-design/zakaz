
import { useEffect, useState } from "react";
import { supabase } from "../../lib/SupabaseClient";
import { Button, Input, Card, CardContent } from "./ui-elements";
import Modal from "../../components/Modal";
import {
    uploadNewsImageAction,
    createNewsItemAction,
    updateNewsItemAction,
    deleteNewsItemAction,
    type NewsItem
} from "../actions";

export default function NewsTab() {
    const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<NewsItem | null>(null);

    // Form state
    const [formData, setFormData] = useState<NewsItem>({
        name: "",
        image_url: "",
        full_data: { description: "" },
    });
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        loadNews();
    }, []);

    async function loadNews() {
        setLoading(true);
        // We can still read from client if RLS allows public read, 
        // otherwise we should move this to a server action too.
        // Assuming public read is allowed for news.
        const { data, error } = await supabase
            .from("newsdata")
            .select("*")
            .order("id", { ascending: false });

        if (error) {
            console.error("Error loading news:", error);
        } else {
            setNewsItems(data || []);
        }
        setLoading(false);
    }

    function handleCreateClick() {
        setEditingItem(null);
        setFormData({
            name: "",
            image_url: "",
            full_data: { description: "" },
        });
        setIsModalOpen(true);
    }

    function handleEditClick(item: NewsItem) {
        setEditingItem(item);
        setFormData({
            name: item.name,
            image_url: item.image_url,
            full_data: item.full_data || { description: "" },
        });
        setIsModalOpen(true);
    }

    async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append("file", file);

            const result = await uploadNewsImageAction(formData);

            if (result.error) {
                throw new Error(result.error);
            }

            if (result.url) {
                setFormData((prev) => ({ ...prev, image_url: result.url! }));
            }
        } catch (error) {
            console.error("Upload error:", error);
            alert("Ошибка загрузки изображения");
        } finally {
            setUploading(false);
        }
    }

    async function handleSave() {
        if (!formData.name || !formData.image_url) {
            alert("Пожалуйста, заполните заголовок и загрузите изображение.");
            return;
        }

        const payload: NewsItem = {
            id: editingItem?.id,
            name: formData.name,
            image_url: formData.image_url,
            full_data: formData.full_data,
        };

        let result;
        if (editingItem?.id) {
            result = await updateNewsItemAction(payload);
        } else {
            result = await createNewsItemAction(payload);
        }

        if (result.error) {
            console.error("Save error:", result.error);
            alert("Ошибка сохранения новости: " + result.error);
        } else {
            setIsModalOpen(false);
            loadNews();
        }
    }

    async function handleDelete(id: number) {
        if (!confirm("Вы уверены, что хотите удалить эту новость?")) return;

        const result = await deleteNewsItemAction(id);
        if (result.error) {
            console.error("Delete error:", result.error);
            alert("Ошибка удаления новости");
        } else {
            loadNews();
        }
    }

    return (
        <section className="mb-8 p-6 bg-slate-800 rounded-lg border border-slate-700">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-cyan-300">Управление новостями</h2>
                <Button onClick={handleCreateClick} className="bg-green-600 hover:bg-green-500">
                    + Добавить новость
                </Button>
            </div>

            {loading ? (
                <div className="text-center text-slate-400 py-8">Loading...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {newsItems.map((item) => (
                        <Card
                            key={item.id}
                            className="cursor-pointer hover:border-cyan-500/50 transition-colors group relative"
                        >
                            <div onClick={() => handleEditClick(item)}>
                                <div className="aspect-video w-full overflow-hidden bg-slate-900">
                                    <img
                                        src={item.image_url}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <CardContent>
                                    <h3 className="font-bold text-lg text-white mb-2 line-clamp-1">
                                        {item.name}
                                    </h3>
                                    <p className="text-slate-400 text-sm line-clamp-2">
                                        {item.full_data?.description}
                                    </p>
                                    <p className="text-slate-400 text-sm line-clamp-2">
                                        {new Date(item.full_data?.created_at || "").toLocaleDateString() === "Invalid Date" ? "" : new Date(item.full_data?.created_at || "").toLocaleDateString()}
                                    </p>
                                </CardContent>
                            </div>
                            {/* Delete button (stop propagation to avoid opening modal) */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (item.id) handleDelete(item.id);
                                }}
                                className="absolute top-2 right-2 p-2 bg-red-500/80 hover:bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Delete"
                            >
                                🗑️
                            </button>
                        </Card>
                    ))}
                </div>
            )}

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingItem ? "Редактировать новость" : "Создать новость"}
            >
                <div className="space-y-6 text-slate-200">
                    {/* Image Upload */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-300">
                            Изображение
                        </label>
                        <div className="flex items-start gap-4">
                            <div className="w-32 h-32 bg-slate-700 rounded-lg overflow-hidden border border-slate-600 flex-shrink-0">
                                {formData.image_url ? (
                                    <img
                                        src={formData.image_url}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs text-center p-2">
                                        Нет изображения
                                    </div>
                                )}
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="block text-sm font-medium text-slate-300">
                                    Загрузить изображение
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
                                        accept="image/*"
                                        onChange={handleUpload}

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
                    </div>

                    {/* Title */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-300">
                            Заголовок
                        </label>
                        <Input
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                            placeholder="Введите заголовок новости"
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-slate-300">
                            Описание
                        </label>
                        <textarea
                            value={formData.full_data.description}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    full_data: { ...formData.full_data, description: e.target.value },
                                })
                            }
                            rows={5}
                            className="w-full px-4 py-2.5 bg-slate-900/50 border border-slate-700 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all resize-y"
                            placeholder="Введите текст новости..."
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-3 pt-4 border-t border-slate-700/50">
                        <Button
                            variant="outline"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Отмена
                        </Button>
                        <Button
                            onClick={handleSave}
                            disabled={uploading}
                            className="bg-cyan-600 hover:bg-cyan-500"
                        >
                            {editingItem ? "Сохранить" : "Создать"}
                        </Button>
                    </div>
                </div>
            </Modal>
        </section>
    );
}

